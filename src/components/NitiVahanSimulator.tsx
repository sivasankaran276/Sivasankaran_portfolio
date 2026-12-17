import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Compass, Flag, Navigation, RotateCcw, Route } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface Pose {
  x: number;
  y: number;
  theta: number; // radians
}

interface Obstacle {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface LidarRay {
  angle: number;
  hitX: number;
  hitY: number;
  dist: number;
  hitObstacle: boolean;
}

type PlannerStatus = 'Idle' | 'Navigating' | 'Goal Reached';

// 16:9 world space (16m x 9m) -> SVG viewBox 640 x 360 (40px per meter)
const WORLD_W = 16;
const WORLD_H = 9;
const SCALE = 40;
const SVG_W = WORLD_W * SCALE; // 640
const SVG_H = WORLD_H * SCALE; // 360

// A* occupancy grid (0.5m cells -> 32 x 18 = 576 cells)
const CELL_SIZE = 0.5;
const GRID_COLS = Math.round(WORLD_W / CELL_SIZE); // 32
const GRID_ROWS = Math.round(WORLD_H / CELL_SIZE); // 18
const INFLATION_MARGIN = 0.42; // robot clearance radius in meters

const HOME_POSE: Pose = { x: 1.5, y: 4.5, theta: 0 };

const OBSTACLES: Obstacle[] = [
  { id: 'OBS_01', x: 3.6, y: 1.4, w: 1.8, h: 2.9 },
  { id: 'OBS_02', x: 3.6, y: 6.1, w: 2.1, h: 1.6 },
  { id: 'OBS_03', x: 7.4, y: 2.9, w: 1.7, h: 3.5 },
  { id: 'OBS_04', x: 11.1, y: 1.2, w: 2.0, h: 2.3 },
  { id: 'OBS_05', x: 11.2, y: 5.6, w: 2.3, h: 1.9 },
];

const LIDAR_NUM_RAYS = 17;
const LIDAR_FOV = (144 * Math.PI) / 180; // ±72 deg forward fan
const LIDAR_MAX_RANGE = 5.4; // meters

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function normalizeAngle(rad: number): number {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function cellCenter(col: number, row: number): Point {
  return {
    x: (col + 0.5) * CELL_SIZE,
    y: (row + 0.5) * CELL_SIZE,
  };
}

function worldToCell(x: number, y: number): { col: number; row: number } {
  return {
    col: clamp(Math.floor(x / CELL_SIZE), 0, GRID_COLS - 1),
    row: clamp(Math.floor(y / CELL_SIZE), 0, GRID_ROWS - 1),
  };
}

function isPointBlocked(x: number, y: number, margin: number): boolean {
  if (x < margin || x > WORLD_W - margin || y < margin || y > WORLD_H - margin) {
    return true;
  }
  for (const obs of OBSTACLES) {
    if (
      x >= obs.x - margin &&
      x <= obs.x + obs.w + margin &&
      y >= obs.y - margin &&
      y <= obs.y + obs.h + margin
    ) {
      return true;
    }
  }
  return false;
}

// Precompute occupancy grid once
const BLOCKED_GRID: boolean[][] = Array.from({ length: GRID_ROWS }, (_, row) =>
  Array.from({ length: GRID_COLS }, (_, col) => {
    const pt = cellCenter(col, row);
    return isPointBlocked(pt.x, pt.y, INFLATION_MARGIN);
  })
);

function findNearestFreeCell(col: number, row: number): { col: number; row: number } {
  if (!BLOCKED_GRID[row][col]) return { col, row };

  let best = { col: 3, row: 9 };
  let bestDistSq = Infinity;

  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      if (BLOCKED_GRID[r][c]) continue;
      const dx = c - col;
      const dy = r - row;
      const distSq = dx * dx + dy * dy;
      if (distSq < bestDistSq) {
        bestDistSq = distSq;
        best = { col: c, row: r };
      }
    }
  }
  return best;
}

function hasLineOfSight(a: Point, b: Point): boolean {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy);
  const steps = Math.max(4, Math.ceil(dist / 0.12));
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (isPointBlocked(a.x + dx * t, a.y + dy * t, INFLATION_MARGIN * 0.92)) {
      return false;
    }
  }
  return true;
}

function smoothPath(raw: Point[]): Point[] {
  if (raw.length <= 2) return raw;

  // 1. Line-of-sight string pulling to remove stair-stepping
  const pruned: Point[] = [raw[0]];
  let anchorIdx = 0;
  while (anchorIdx < raw.length - 1) {
    let farthest = anchorIdx + 1;
    for (let j = raw.length - 1; j > anchorIdx + 1; j--) {
      if (hasLineOfSight(raw[anchorIdx], raw[j])) {
        farthest = j;
        break;
      }
    }
    pruned.push(raw[farthest]);
    anchorIdx = farthest;
  }

  if (pruned.length <= 2) return pruned;

  // 2. Gentle Chaikin corner rounding (collision-checked)
  const rounded: Point[] = [pruned[0]];
  for (let i = 0; i < pruned.length - 1; i++) {
    const p0 = pruned[i];
    const p1 = pruned[i + 1];
    const q: Point = { x: 0.78 * p0.x + 0.22 * p1.x, y: 0.78 * p0.y + 0.22 * p1.y };
    const r: Point = { x: 0.22 * p0.x + 0.78 * p1.x, y: 0.22 * p0.y + 0.78 * p1.y };

    if (i > 0 && !isPointBlocked(q.x, q.y, INFLATION_MARGIN * 0.85)) {
      rounded.push(q);
    }
    if (i < pruned.length - 2 && !isPointBlocked(r.x, r.y, INFLATION_MARGIN * 0.85)) {
      rounded.push(r);
    }
  }
  rounded.push(pruned[pruned.length - 1]);
  return rounded;
}

function runAStar(startPt: Point, goalPt: Point): Point[] {
  const startCellRaw = worldToCell(startPt.x, startPt.y);
  const startCell = findNearestFreeCell(startCellRaw.col, startCellRaw.row);

  const goalCellRaw = worldToCell(goalPt.x, goalPt.y);
  const goalCell = findNearestFreeCell(goalCellRaw.col, goalCellRaw.row);

  if (startCell.col === goalCell.col && startCell.row === goalCell.row) {
    const snappedGoal = isPointBlocked(goalPt.x, goalPt.y, INFLATION_MARGIN)
      ? cellCenter(goalCell.col, goalCell.row)
      : goalPt;
    return [startPt, snappedGoal];
  }

  const keyOf = (c: number, r: number) => r * GRID_COLS + c;
  const totalCells = GRID_COLS * GRID_ROWS;

  const gScore = new Float64Array(totalCells).fill(Infinity);
  const fScore = new Float64Array(totalCells).fill(Infinity);
  const cameFrom = new Int32Array(totalCells).fill(-1);
  const closed = new Uint8Array(totalCells);
  const inOpen = new Uint8Array(totalCells);

  const startKey = keyOf(startCell.col, startCell.row);
  const goalKey = keyOf(goalCell.col, goalCell.row);

  gScore[startKey] = 0;
  fScore[startKey] = Math.hypot(goalCell.col - startCell.col, goalCell.row - startCell.row);

  const openList: number[] = [startKey];
  inOpen[startKey] = 1;

  const dirs = [
    [1, 0, 1],
    [-1, 0, 1],
    [0, 1, 1],
    [0, -1, 1],
    [1, 1, Math.SQRT2],
    [1, -1, Math.SQRT2],
    [-1, 1, Math.SQRT2],
    [-1, -1, Math.SQRT2],
  ];

  while (openList.length > 0) {
    let bestIdx = 0;
    let bestF = fScore[openList[0]];
    for (let i = 1; i < openList.length; i++) {
      const f = fScore[openList[i]];
      if (f < bestF) {
        bestF = f;
        bestIdx = i;
      }
    }

    const current = openList[bestIdx];
    openList.splice(bestIdx, 1);
    inOpen[current] = 0;

    if (current === goalKey) {
      const pathCells: Point[] = [];
      let cursor = current;
      while (cursor !== -1) {
        const c = cursor % GRID_COLS;
        const r = Math.floor(cursor / GRID_COLS);
        pathCells.push(cellCenter(c, r));
        cursor = cameFrom[cursor];
      }
      pathCells.reverse();

      const snappedGoal = isPointBlocked(goalPt.x, goalPt.y, INFLATION_MARGIN)
        ? cellCenter(goalCell.col, goalCell.row)
        : goalPt;

      const fullRaw: Point[] = [startPt, ...pathCells.slice(1, -1), snappedGoal];
      return smoothPath(fullRaw);
    }

    closed[current] = 1;
    const cc = current % GRID_COLS;
    const cr = Math.floor(current / GRID_COLS);

    for (const [dc, dr, cost] of dirs) {
      const nc = cc + dc;
      const nr = cr + dr;
      if (nc < 0 || nc >= GRID_COLS || nr < 0 || nr >= GRID_ROWS) continue;
      if (BLOCKED_GRID[nr][nc]) continue;

      // Prevent diagonal corner cutting around obstacles
      if (dc !== 0 && dr !== 0) {
        if (BLOCKED_GRID[cr][nc] || BLOCKED_GRID[nr][cc]) continue;
      }

      const nKey = keyOf(nc, nr);
      if (closed[nKey]) continue;

      const tentativeG = gScore[current] + cost;
      if (tentativeG < gScore[nKey]) {
        cameFrom[nKey] = current;
        gScore[nKey] = tentativeG;
        fScore[nKey] = tentativeG + Math.hypot(goalCell.col - nc, goalCell.row - nr);
        if (!inOpen[nKey]) {
          openList.push(nKey);
          inOpen[nKey] = 1;
        }
      }
    }
  }

  return [startPt];
}

function raycastAABB(
  ox: number,
  oy: number,
  dx: number,
  dy: number,
  minX: number,
  minY: number,
  maxX: number,
  maxY: number
): number | null {
  let tmin = -Infinity;
  let tmax = Infinity;

  if (Math.abs(dx) > 1e-8) {
    const tx1 = (minX - ox) / dx;
    const tx2 = (maxX - ox) / dx;
    tmin = Math.max(tmin, Math.min(tx1, tx2));
    tmax = Math.min(tmax, Math.max(tx1, tx2));
  } else if (ox < minX || ox > maxX) {
    return null;
  }

  if (Math.abs(dy) > 1e-8) {
    const ty1 = (minY - oy) / dy;
    const ty2 = (maxY - oy) / dy;
    tmin = Math.max(tmin, Math.min(ty1, ty2));
    tmax = Math.min(tmax, Math.max(ty1, ty2));
  } else if (oy < minY || oy > maxY) {
    return null;
  }

  if (tmax >= Math.max(0, tmin) && tmin >= 0) {
    return tmin;
  }
  return null;
}

function castLidarScan(pose: Pose): { rays: LidarRay[]; minDist: number } {
  const rays: LidarRay[] = [];
  let minDist = LIDAR_MAX_RANGE;

  for (let i = 0; i < LIDAR_NUM_RAYS; i++) {
    const rel = -LIDAR_FOV / 2 + (i / (LIDAR_NUM_RAYS - 1)) * LIDAR_FOV;
    const angle = pose.theta + rel;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);

    let closest = LIDAR_MAX_RANGE;
    let hitObstacle = false;

    // Intersect arena walls
    if (dx > 1e-8) {
      const t = (WORLD_W - pose.x) / dx;
      if (t > 0 && t < closest) {
        closest = t;
        hitObstacle = true;
      }
    } else if (dx < -1e-8) {
      const t = (0 - pose.x) / dx;
      if (t > 0 && t < closest) {
        closest = t;
        hitObstacle = true;
      }
    }

    if (dy > 1e-8) {
      const t = (WORLD_H - pose.y) / dy;
      if (t > 0 && t < closest) {
        closest = t;
        hitObstacle = true;
      }
    } else if (dy < -1e-8) {
      const t = (0 - pose.y) / dy;
      if (t > 0 && t < closest) {
        closest = t;
        hitObstacle = true;
      }
    }

    // Intersect obstacles
    for (const obs of OBSTACLES) {
      const hitT = raycastAABB(
        pose.x,
        pose.y,
        dx,
        dy,
        obs.x,
        obs.y,
        obs.x + obs.w,
        obs.y + obs.h
      );
      if (hitT !== null && hitT < closest) {
        closest = hitT;
        hitObstacle = true;
      }
    }

    if (closest < minDist) {
      minDist = closest;
    }

    rays.push({
      angle,
      hitX: pose.x + dx * closest,
      hitY: pose.y + dy * closest,
      dist: closest,
      hitObstacle,
    });
  }

  return { rays, minDist };
}

function buildSvgPath(points: Point[]): string {
  if (points.length < 2) return '';
  const cmds = [`M ${(points[0].x * SCALE).toFixed(1)} ${(points[0].y * SCALE).toFixed(1)}`];
  for (let i = 1; i < points.length; i++) {
    cmds.push(`L ${(points[i].x * SCALE).toFixed(1)} ${(points[i].y * SCALE).toFixed(1)}`);
  }
  return cmds.join(' ');
}

export function NitiVahanSimulator() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const poseRef = useRef<Pose>({ ...HOME_POSE });
  const pathRef = useRef<Point[]>([]);
  const segIndexRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const [pose, setPose] = useState<Pose>(HOME_POSE);
  const [goal, setGoal] = useState<Point | null>(null);
  const [plannedPath, setPlannedPath] = useState<Point[]>([]);
  const [linearVel, setLinearVel] = useState<number>(0);
  const [status, setStatus] = useState<PlannerStatus>('Idle');
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startNavigationAlongPath = useCallback(
    (path: Point[], finalGoal: Point) => {
      stopAnimation();
      if (path.length < 2) {
        setGoal(finalGoal);
        setPlannedPath(path);
        setLinearVel(0);
        setStatus('Goal Reached');
        return;
      }

      pathRef.current = path;
      segIndexRef.current = 1;
      lastTimeRef.current = performance.now();

      setGoal(finalGoal);
      setPlannedPath(path);
      setStatus('Navigating');

      const step = (now: number) => {
        const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
        lastTimeRef.current = now;

        const pts = pathRef.current;
        let idx = segIndexRef.current;
        const cur = { ...poseRef.current };

        if (idx >= pts.length) {
          setLinearVel(0);
          setStatus('Goal Reached');
          rafRef.current = null;
          return;
        }

        // Remaining distance to final goal for smooth deceleration
        const endPt = pts[pts.length - 1];
        const distToGoal = Math.hypot(endPt.x - cur.x, endPt.y - cur.y);
        const targetSpeed = clamp(distToGoal * 1.45, 0.35, 1.85); // m/s
        let travelBudget = targetSpeed * dt;

        while (travelBudget > 0 && idx < pts.length) {
          const nextPt = pts[idx];
          const dx = nextPt.x - cur.x;
          const dy = nextPt.y - cur.y;
          const segDist = Math.hypot(dx, dy);

          if (segDist <= 1e-5) {
            idx += 1;
            continue;
          }

          const desiredHeading = Math.atan2(dy, dx);
          const angleDiff = normalizeAngle(desiredHeading - cur.theta);
          cur.theta = normalizeAngle(cur.theta + angleDiff * Math.min(1, dt * 11.5));

          if (travelBudget >= segDist) {
            cur.x = nextPt.x;
            cur.y = nextPt.y;
            travelBudget -= segDist;
            idx += 1;
          } else {
            const ratio = travelBudget / segDist;
            cur.x += dx * ratio;
            cur.y += dy * ratio;
            travelBudget = 0;
          }
        }

        poseRef.current = cur;
        segIndexRef.current = idx;
        setPose(cur);

        if (idx >= pts.length) {
          setLinearVel(0);
          setStatus('Goal Reached');
          rafRef.current = null;
          return;
        }

        setLinearVel(targetSpeed);
        rafRef.current = window.requestAnimationFrame(step);
      };

      rafRef.current = window.requestAnimationFrame(step);
    },
    [stopAnimation]
  );

  useEffect(() => {
    return stopAnimation;
  }, [stopAnimation]);

  const navigateToWaypoints = useCallback(
    (waypoints: Point[], presetName: string | null) => {
      setActivePreset(presetName);
      let cursor: Point = { x: poseRef.current.x, y: poseRef.current.y };
      const combinedPath: Point[] = [cursor];
      let finalTarget = cursor;

      for (const wp of waypoints) {
        const cellRaw = worldToCell(wp.x, wp.y);
        const safeCell = findNearestFreeCell(cellRaw.col, cellRaw.row);
        const snappedWp = isPointBlocked(wp.x, wp.y, INFLATION_MARGIN)
          ? cellCenter(safeCell.col, safeCell.row)
          : wp;

        const leg = runAStar(cursor, snappedWp);
        if (leg.length > 1) {
          combinedPath.push(...leg.slice(1));
          cursor = leg[leg.length - 1];
          finalTarget = cursor;
        }
      }

      startNavigationAlongPath(combinedPath, finalTarget);
    },
    [startNavigationAlongPath]
  );

  const handleReset = useCallback(() => {
    stopAnimation();
    poseRef.current = { ...HOME_POSE };
    pathRef.current = [];
    segIndexRef.current = 0;
    setPose({ ...HOME_POSE });
    setGoal(null);
    setPlannedPath([]);
    setLinearVel(0);
    setStatus('Idle');
    setActivePreset(null);
  }, [stopAnimation]);

  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const wx = ((e.clientX - rect.left) / rect.width) * WORLD_W;
    const wy = ((e.clientY - rect.top) / rect.height) * WORLD_H;

    navigateToWaypoints([{ x: clamp(wx, 0.2, WORLD_W - 0.2), y: clamp(wy, 0.2, WORLD_H - 0.2) }], null);
  };

  const lidar = useMemo(() => castLidarScan(pose), [pose]);

  const scanPolygonPoints = useMemo(() => {
    const rx = (pose.x * SCALE).toFixed(1);
    const ry = (pose.y * SCALE).toFixed(1);
    const pts = lidar.rays.map((r) => `${(r.hitX * SCALE).toFixed(1)},${(r.hitY * SCALE).toFixed(1)}`);
    return `${rx},${ry} ${pts.join(' ')}`;
  }, [lidar.rays, pose.x, pose.y]);

  const pathD = useMemo(() => buildSvgPath(plannedPath), [plannedPath]);

  const headingDeg = Math.round((pose.theta * 180) / Math.PI);

  const statusTone =
    status === 'Navigating'
      ? 'border-[#0F766E]/35 bg-[#0F766E]/10 text-[#0F766E]'
      : status === 'Goal Reached'
        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
        : 'border-[#E5E7EB] bg-white text-[#4B5563]';

  const statusDot =
    status === 'Navigating'
      ? 'bg-[#0F766E]'
      : status === 'Goal Reached'
        ? 'bg-emerald-500'
        : 'bg-[#9CA3AF]';

  return (
    <div className="border-b border-[#E5E7EB] bg-[#F7F7F7] px-5 py-4 sm:px-6 sm:py-5">
      {/* Top Row: Simulator Label + Status Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F766E] opacity-65" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0F766E]" />
          </span>
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#4B5563] uppercase">
            Interactive RViz / Nav2 Path-Planner
          </span>
        </div>

        <div
          role="status"
          aria-live="polite"
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors duration-200 ${statusTone}`}
        >
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusDot}`} />
          <span>{status}</span>
          <span className="opacity-35">|</span>
          <span className="font-sans text-[11px]">Click grid to set Nav2 goal</span>
        </div>
      </div>

      {/* Quick Preset Controls + Reset */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            {
              id: 'waypoint-a',
              label: 'Waypoint A',
              icon: Flag,
              waypoints: [{ x: 14.5, y: 2.1 }],
            },
            {
              id: 'slalom',
              label: 'Obstacle Slalom',
              icon: Route,
              waypoints: [
                { x: 6.1, y: 2.0 },
                { x: 10.1, y: 7.4 },
                { x: 14.6, y: 4.3 },
              ],
            },
            {
              id: 'home',
              label: 'Return Home',
              icon: Compass,
              waypoints: [{ x: HOME_POSE.x, y: HOME_POSE.y }],
            },
          ].map((preset) => {
            const Icon = preset.icon;
            const isSelected = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => navigateToWaypoints(preset.waypoints, preset.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all duration-150 ${
                  isSelected
                    ? 'border-[#111111] bg-[#111111] text-white shadow-2xs'
                    : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{preset.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#4B5563] transition-colors hover:border-[#111111] hover:text-[#111111]"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* 16:9 Interactive Occupancy Grid SVG Canvas */}
      <div className="mt-3 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          onClick={handleCanvasClick}
          role="application"
          aria-label="Interactive 2D RViz occupancy grid map. Click anywhere to set a navigation goal."
          className="block aspect-video w-full cursor-crosshair select-none"
        >
          <defs>
            {/* 1m major engineering grid */}
            <pattern id="nv-major-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse">
              <path
                d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`}
                fill="none"
                stroke="#EAECEF"
                strokeWidth="1"
              />
            </pattern>
            {/* Subtle diagonal hatching for obstacle inflation borders */}
            <pattern
              id="nv-obs-hatch"
              width="6"
              height="6"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke="#18181B" strokeOpacity="0.16" strokeWidth="1.2" />
            </pattern>
          </defs>

          {/* Background Canvas + Coordinate Grid */}
          <rect width={SVG_W} height={SVG_H} fill="#FAFAFA" />
          <rect width={SVG_W} height={SVG_H} fill="url(#nv-major-grid)" />

          {/* Subtle Frame & Axis Markers */}
          <text x="12" y="18" fill="#9CA3AF" fontSize="8.5" fontFamily="JetBrains Mono">
            MAP FRAME · /map (16m × 9m)
          </text>
          <text
            x={SVG_W - 12}
            y="18"
            textAnchor="end"
            fill="#9CA3AF"
            fontSize="8.5"
            fontFamily="JetBrains Mono"
          >
            /scan (17 rays) · /plan (A*)
          </text>

          {/* Static Obstacles with Subtle Hatched Inflation Border */}
          {OBSTACLES.map((obs) => {
            const x = obs.x * SCALE;
            const y = obs.y * SCALE;
            const w = obs.w * SCALE;
            const h = obs.h * SCALE;
            const pad = 7;
            return (
              <g key={obs.id}>
                {/* Costmap inflation halo with hatched fill */}
                <rect
                  x={x - pad}
                  y={y - pad}
                  width={w + pad * 2}
                  height={h + pad * 2}
                  rx="7"
                  fill="url(#nv-obs-hatch)"
                  stroke="#9CA3AF"
                  strokeOpacity="0.4"
                  strokeDasharray="3 3"
                  strokeWidth="0.9"
                />
                {/* Dark slate obstacle body */}
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="4"
                  fill="#18181B"
                  stroke="#111111"
                  strokeWidth="1.2"
                />
                <text
                  x={x + w / 2}
                  y={y + h / 2 + 3}
                  textAnchor="middle"
                  fill="#D4D4D8"
                  fontSize="8.5"
                  fontWeight="600"
                  fontFamily="JetBrains Mono"
                >
                  {obs.id}
                </text>
              </g>
            );
          })}

          {/* Live LiDAR Scan Fan (Translucent Sector + Faint Copper Rays + Hit Dots) */}
          <polygon points={scanPolygonPoints} fill="#C26D3A" fillOpacity="0.055" />
          {lidar.rays.map((ray, idx) => (
            <g key={idx}>
              <line
                x1={pose.x * SCALE}
                y1={pose.y * SCALE}
                x2={ray.hitX * SCALE}
                y2={ray.hitY * SCALE}
                stroke="#C26D3A"
                strokeOpacity="0.24"
                strokeWidth="1"
              />
              {ray.hitObstacle && (
                <circle
                  cx={ray.hitX * SCALE}
                  cy={ray.hitY * SCALE}
                  r="2.2"
                  fill="#C26D3A"
                  fillOpacity="0.88"
                />
              )}
            </g>
          ))}

          {/* Computed Collision-Free A* Path */}
          {pathD && (
            <path
              d={pathD}
              fill="none"
              stroke="#0F766E"
              strokeWidth="2.4"
              strokeDasharray="6 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Pulsing Teal Goal Marker */}
          {goal && (
            <g transform={`translate(${goal.x * SCALE}, ${goal.y * SCALE})`}>
              <circle r="11" fill="#0F766E" fillOpacity="0.12" stroke="#0F766E" strokeWidth="1.2">
                <animate
                  attributeName="r"
                  values="8;14;8"
                  dur="1.8s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="stroke-opacity"
                  values="0.8;0.15;0.8"
                  dur="1.8s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle r="3.5" fill="#0F766E" />
              <line x1="-7" y1="0" x2="7" y2="0" stroke="#0F766E" strokeWidth="1" strokeOpacity="0.5" />
              <line x1="0" y1="-7" x2="0" y2="7" stroke="#0F766E" strokeWidth="1" strokeOpacity="0.5" />
              <text
                x="11"
                y="-8"
                fill="#0F766E"
                fontSize="8"
                fontWeight="600"
                fontFamily="JetBrains Mono"
              >
                GOAL ({goal.x.toFixed(1)}, {goal.y.toFixed(1)})
              </text>
            </g>
          )}

          {/* Home Origin Crosshair */}
          <g transform={`translate(${HOME_POSE.x * SCALE}, ${HOME_POSE.y * SCALE})`} opacity="0.45">
            <circle r="3" fill="none" stroke="#6B7280" strokeWidth="1" />
            <text x="6" y="13" fill="#6B7280" fontSize="7.5" fontFamily="JetBrains Mono">
              HOME
            </text>
          </g>

          {/* Copper-Bordered Robot Footprint + Forward Heading Arrow */}
          <g
            transform={`translate(${pose.x * SCALE}, ${pose.y * SCALE}) rotate(${(pose.theta * 180) / Math.PI})`}
          >
            {/* Subtle clearance shadow */}
            <rect
              x="-16"
              y="-12"
              width="32"
              height="24"
              rx="6"
              fill="#FFFFFF"
              stroke="#C26D3A"
              strokeWidth="2"
            />
            {/* Differential drive wheel indicators */}
            <rect x="-11" y="-14.5" width="10" height="3" rx="1.2" fill="#18181B" />
            <rect x="-11" y="11.5" width="10" height="3" rx="1.2" fill="#18181B" />
            {/* LiDAR puck */}
            <circle cx="0" cy="0" r="4.2" fill="#FAFAFA" stroke="#111111" strokeWidth="1.4" />
            {/* Forward heading arrow (+X) */}
            <line
              x1="4.5"
              y1="0"
              x2="19"
              y2="0"
              stroke="#C26D3A"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <polygon points="22,0 15.5,-3.6 15.5,3.6" fill="#C26D3A" />
          </g>
        </svg>
      </div>

      {/* Compact 4-Cell Monospace Telemetry Strip */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-2">
          <p className="font-mono text-[9.5px] font-medium tracking-wider text-[#9CA3AF] uppercase">
            Pose (x, y, θ)
          </p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-[#111111] tabular-nums">
            {pose.x.toFixed(2)}, {pose.y.toFixed(2)}, {headingDeg}°
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-2">
          <p className="font-mono text-[9.5px] font-medium tracking-wider text-[#9CA3AF] uppercase">
            Linear Vel
          </p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
            {linearVel.toFixed(2)} m/s
          </p>
        </div>

        <div
          className={`rounded-xl border bg-white px-3 py-2 transition-colors ${
            lidar.minDist < 0.85 ? 'border-[#C26D3A]/50' : 'border-[#E5E7EB]'
          }`}
        >
          <p className="font-mono text-[9.5px] font-medium tracking-wider text-[#9CA3AF] uppercase">
            Min Obstacle Dist
          </p>
          <p
            className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
              lidar.minDist < 0.85 ? 'text-[#C26D3A]' : 'text-[#111111]'
            }`}
          >
            {lidar.minDist.toFixed(2)} m
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-2">
          <p className="flex items-center gap-1 font-mono text-[9.5px] font-medium tracking-wider text-[#9CA3AF] uppercase">
            <Navigation className="h-2.5 w-2.5 text-[#0F766E]" />
            <span>Planner Status</span>
          </p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-[#111111]">{status}</p>
        </div>
      </div>
    </div>
  );
}
