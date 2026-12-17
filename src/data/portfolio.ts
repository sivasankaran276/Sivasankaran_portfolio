export interface NavLink {
  label: string;
  href: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'hardware' | 'software' | 'hybrid';
  featured: boolean;
  year: string;
  summary: string;
  diagramType: 'pump' | 'trisync' | 'eyantra' | 'pid';
  tags: string[];
  caseStudy: {
    overview: string;
    challenge: string;
    architecture: string[];
    specs: ProjectSpec[];
    hardwareStack: string[];
    softwareStack: string[];
    outcomes: string[];
  };
}

export interface InstitutionalProofItem {
  id: string;
  label: string;
  targetId: string;
  section: 'experience' | 'certificates';
  fullName: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  side: 'hardware' | 'software';
  proficiency: number;
  skills: string[];
}

export type WorkbenchTabId = 'physical' | 'simulation';

export interface WorkbenchTraceLink {
  label: string;
  kind: 'project' | 'experience' | 'certificate';
  targetId: string;
}

export interface WorkbenchToolItem {
  id: string;
  name: string;
  tab: WorkbenchTabId;
  role: string;
  traces: WorkbenchTraceLink[];
}

export interface GitHubFallbackRepo {
  name: string;
  html_url: string;
  description: string;
  language: string | null;
  pushed_at: string;
  stargazers_count: number;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  location: string;
  role: string;
  period: string;
  sortDate: string;
  mentor?: string;
  credentialId?: string;
  certificateUrl: string;
  certificateTitle: string;
  focus: 'hardware' | 'software' | 'hybrid';
  summary: string;
  highlights: string[];
}

export type CredentialCategory = 'Internships' | 'Awards & Programs' | 'Community';

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  sortDate: string;
  credentialId?: string;
  category: CredentialCategory;
  description: string;
  certificateUrl?: string;
  badge?: string;
}

export const SITE_META = {
  name: 'Sivasankaran G',
  monogram: 'SG',
  role: 'Electronics, Instrumentation & Robotics Engineer',
  email: 'sivasankaran.eie1@gmail.com',
  phone: '+91 9894757816',
  location: 'Puducherry, India',
  linkedin: 'https://www.linkedin.com/in/sivasankaran-g-/',
  github: 'https://github.com/sivasankaran276',
  resumeUrl: '/docs/Sivasankaran_Resume.pdf',
  copyrightYear: 2026,
};

export const NAV_LINKS: NavLink[] = [
  { label: 'about', href: '#about' },
  { label: 'projects', href: '#projects' },
  { label: 'experience', href: '#experience' },
  { label: 'certificates', href: '#certificates' },
  { label: 'contact', href: '#contact' },
];

export const HERO_CONTENT = {
  hardwareImage: '/images/hero-hardware.png',
  hardwareImageWebp: '/images/hero-hardware.webp',
  softwareImage: '/images/hero-software.png',
  softwareImageWebp: '/images/hero-software.webp',
  hardware: {
    heading: 'hardware',
    subtitle:
      'Electronics & Instrumentation engineer designing embedded systems, sensor interfaces, PCBs, and RF antennas.',
  },
  software: {
    heading: '<software>',
    subtitle:
      'Engineer building digital twins, ROS 2 robotics simulations, LabVIEW instrumentation, and Python analytics.',
  },
};

export const AVAILABILITY_STATUS =
  "Open to Embedded, Instrumentation & Robotics Roles · Class of '27";

export const INSTITUTIONAL_PROOF: InstitutionalProofItem[] = [
  {
    id: 'proof-drdo',
    label: 'DIAT · DRDO',
    targetId: 'exp-drdo-diat-2025',
    section: 'experience',
    fullName: 'Defence Institute of Advanced Technology (DIAT), DRDO',
  },
  {
    id: 'proof-nitttr',
    label: 'NITTTR Chennai',
    targetId: 'exp-nitttr-2025',
    section: 'experience',
    fullName: 'NITTTR Chennai (Ministry of Education, Govt. of India)',
  },
  {
    id: 'proof-eaton',
    label: 'Eaton',
    targetId: 'exp-eaton-2025',
    section: 'experience',
    fullName: 'Eaton Power Quality Pvt. Ltd.',
  },
  {
    id: 'proof-iisc',
    label: 'IISc Bengaluru',
    targetId: 'cert-iisc-perovskite',
    section: 'certificates',
    fullName: 'Centre for Nano Science and Engineering (CeNSE), IISc Bengaluru',
  },
  {
    id: 'proof-vit',
    label: 'VIT Vellore',
    targetId: 'cert-vit-esp32-workshop',
    section: 'certificates',
    fullName: 'School of Electronics Engineering (SENSE), VIT Vellore',
  },
  {
    id: 'proof-cii',
    label: 'CII',
    targetId: 'cert-cii-eaton',
    section: 'certificates',
    fullName: 'Confederation of Indian Industry (CII) & Eaton Program',
  },
  {
    id: 'proof-cses',
    label: 'CSES',
    targetId: 'exp-cses-2026',
    section: 'experience',
    fullName: 'Cornerstone Engineering Solutions (CSES)',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'intellipump-twin',
    title: 'IntelliPump Twin',
    subtitle: 'Final Year Project · Digital Twin & IoT',
    category: 'hybrid',
    featured: true,
    year: '2026',
    summary:
      '230 V AC 1/2 HP pump instrumented with ESP32, MPU6050 vibration, DS18B20 temperature, ZMPT101B voltage, and WCS1700 current sensors feeding a real-time Python analytics and digital-twin health dashboard.',
    diagramType: 'pump',
    tags: ['ESP32', 'MPU6050', 'DS18B20', 'ZMPT101B', 'WCS1700', 'Python'],
    caseStudy: {
      overview:
        'An end-to-end industrial condition monitoring and digital twin platform built for a 230 V AC, 1/2 HP induction motor water pump, bridging low-level sensor acquisition with live predictive diagnostics.',
      challenge:
        'Conventional small-scale agricultural and domestic pumps run without telemetry, leading to undetected dry-run overheating, bearing wear, and electrical overcurrent faults until catastrophic failure.',
      architecture: [
        'Multi-sensor edge acquisition node anchored on an ESP32 sampling vibration (MPU6050 via I2C), casing thermal state (DS18B20 via 1-Wire), AC mains voltage (ZMPT101B), and line current (WCS1700 Hall-effect sensor).',
        'Signal conditioning, RMS calculation, and real-time packet streaming over Wi-Fi to a Python analytics pipeline.',
        'Digital-twin health dashboard synchronizing live pump state, anomaly flags, vibration spectra, and thermal/electrical thresholds.',
      ],
      specs: [
        { label: 'Target Asset', value: '230 V AC, 1/2 HP Induction Water Pump' },
        { label: 'Edge MCU', value: 'ESP32 (Wi-Fi Telemetry Stream)' },
        { label: 'Vibration & Thermal', value: 'MPU6050 (I2C) · DS18B20 (1-Wire)' },
        { label: 'Electrical Sensing', value: 'ZMPT101B (V AC) · WCS1700 (Hall Current)' },
        { label: 'Analytics Layer', value: 'Python Signal Processing & Health Index' },
        { label: 'Fault Diagnostics', value: 'Bearing Wear, Dry Run, Overcurrent' },
      ],
      hardwareStack: ['230 V AC 1/2 HP Pump', 'ESP32', 'MPU6050', 'DS18B20', 'ZMPT101B', 'WCS1700'],
      softwareStack: ['C/C++ Firmware', 'Python Analytics', 'Digital Twin Dashboard', 'Real-Time Telemetry'],
      outcomes: [
        'Unified four heterogeneous physical modalities (vibration, temperature, voltage, current) into a synchronized condition-health score.',
        'Enabled early visibility into dry-run, imbalance, and voltage-fluctuation anomalies before hardware damage.',
      ],
    },
  },
  {
    id: 'trisync',
    title: 'TriSync',
    subtitle: 'Real-Time Condition Monitoring',
    category: 'software',
    featured: true,
    year: '2025',
    summary:
      'Virtual instrumentation system built in LabVIEW for synchronized multi-sensor monitoring, real-time waveform visualization, and automated anomaly detection.',
    diagramType: 'trisync',
    tags: ['LabVIEW', 'Virtual Instrumentation', 'DAQ', 'Anomaly Detection'],
    caseStudy: {
      overview:
        'TriSync is a LabVIEW-based virtual instrumentation workbench designed to acquire, synchronize, and visualize multi-channel sensor streams while flagging out-of-spec operating states in real time.',
      challenge:
        'Monitoring multiple physical channels simultaneously often suffers from phase drift, cluttered operator views, and delayed manual fault identification.',
      architecture: [
        'Modular LabVIEW VI architecture separating data acquisition loops, signal filtering, and front-panel rendering.',
        'Real-time multi-plot trend charts paired with configurable warning/alarm threshold comparators.',
        'Automated event logging for post-run inspection and anomaly traceability.',
      ],
      specs: [
        { label: 'Environment', value: 'NI LabVIEW Virtual Instrumentation' },
        { label: 'Acquisition', value: 'Synchronized Multi-Channel DAQ' },
        { label: 'VI Architecture', value: 'Decoupled DAQ, Filtering & UI Loops' },
        { label: 'Fault Detection', value: 'Configurable Warning / Alarm Comparators' },
        { label: 'Visualization', value: 'Real-Time Multi-Plot Trend Charts' },
        { label: 'Data Persistence', value: 'Automated Timestamped Event Logging' },
      ],
      hardwareStack: ['Multi-Sensor Conditioning Front-End', 'DAQ Interface'],
      softwareStack: ['NI LabVIEW', 'Real-Time Visualization', 'Threshold Anomaly Logic', 'Data Logging'],
      outcomes: [
        'Delivered deterministic, low-latency operator visualization across simultaneous sensor channels.',
        'Reduced fault-identification time through automated visual indicators and logged anomaly markers.',
      ],
    },
  },
  {
    id: 'eyantra-niti-vahan',
    title: 'e-Yantra Niti Vahan',
    subtitle: 'Autonomous Robotics Simulation',
    category: 'software',
    featured: true,
    year: '2025',
    summary:
      'ROS 2-based robot development, autonomous navigation exploration, and physics-accurate simulation and visualization in Gazebo and RViz.',
    diagramType: 'eyantra',
    tags: ['ROS 2', 'Gazebo', 'RViz', 'Autonomous Navigation', 'Python'],
    caseStudy: {
      overview:
        'Developed as part of the IIT Bombay e-Yantra Robotics Competition, focusing on autonomous ground vehicle modeling, sensor fusion, and path-planning workflows inside ROS 2.',
      challenge:
        'Validating navigation stacks and control policies requires repeatable environments where kinematics, sensor noise, and obstacle interactions closely reflect physical behavior.',
      architecture: [
        'URDF/Xacro robot description configured with simulated wheel odometry and range/vision sensors in Gazebo.',
        'Modular ROS 2 nodes coordinating telemetry topics, TF transforms, and autonomous navigation behaviors.',
        'Live introspection of costmaps, trajectories, and sensor frames inside RViz.',
      ],
      specs: [
        { label: 'Middleware', value: 'ROS 2 (Pub/Sub Nodes & TF2)' },
        { label: 'Physics Engine', value: 'Gazebo + URDF / Xacro Modeling' },
        { label: 'Visualization', value: 'RViz Costmaps, Frames & Trajectories' },
        { label: 'Virtual Sensors', value: 'LiDAR Scan & Differential Odometry' },
        { label: 'Control Language', value: 'Python Autonomous Navigation Stack' },
        { label: 'Competition', value: 'IIT Bombay e-Yantra (Niti Vahan Track)' },
      ],
      hardwareStack: ['Simulated Differential-Drive Platform', 'Virtual Lidar & Odometry'],
      softwareStack: ['ROS 2', 'Gazebo', 'RViz', 'Python', 'URDF / TF2'],
      outcomes: [
        'Validated autonomous navigation pipelines end-to-end in simulation prior to hardware transfer.',
        'Strengthened practical fluency in distributed ROS 2 pub/sub messaging and robot visualization tooling.',
      ],
    },
  },
  {
    id: 'pid-line-follower',
    title: 'Line Following Robot with PID Control',
    subtitle: 'Closed-Loop Embedded Motor Control',
    category: 'hardware',
    featured: false,
    year: '2024',
    summary:
      'High-responsiveness autonomous mobile robot using an IR sensor array and tuned PID feedback loop for smooth, low-oscillation track following.',
    diagramType: 'pid',
    tags: ['PID Control', 'Embedded C', 'IR Array', 'PWM Motor Control'],
    caseStudy: {
      overview:
        'A closed-loop embedded robotics build replacing binary bang-bang steering with proportional-integral-derivative (PID) error correction for fast, stable cornering.',
      challenge:
        'Simple threshold line followers oscillate severely at moderate speeds and lose track on sharp bends.',
      architecture: [
        'Weighted multi-sensor IR reflectance array computing continuous lateral tracking error.',
        'Discrete PID controller calculating differential PWM motor commands at fixed loop timing.',
      ],
      specs: [
        { label: 'Control Strategy', value: 'Discrete Closed-Loop PID (Kp · Ki · Kd)' },
        { label: 'Sensor Front-End', value: 'Weighted Multi-Sensor IR Reflectance Array' },
        { label: 'Motor Drive', value: 'H-Bridge Driver · Differential PWM' },
        { label: 'Actuators', value: 'Dual DC Geared Motors' },
        { label: 'Firmware', value: 'Embedded C/C++ (Fixed Loop Timing)' },
        { label: 'Performance', value: 'Damped Oscillation & Sharp-Bend Stability' },
      ],
      hardwareStack: ['Microcontroller', 'IR Sensor Array', 'H-Bridge Motor Driver', 'DC Geared Motors'],
      softwareStack: ['Embedded C/C++', 'Discrete PID Loop', 'PWM Speed Modulation'],
      outcomes: [
        'Significantly damped lateral oscillation and improved cornering stability across high-curvature tracks.',
      ],
    },
  },
];

export const SKILL_DONUT = {
  hardwarePercent: 50,
  softwarePercent: 50,
  hardwareLabel: 'Hardware & Instrumentation',
  softwareLabel: 'Software & Robotics',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'embedded',
    category: 'Embedded & Microprocessors',
    side: 'hardware',
    proficiency: 92,
    skills: ['ESP32', 'Arduino', '8085', '8086', 'UART', 'SPI', 'I2C'],
  },
  {
    id: 'instrumentation',
    category: 'Instrumentation & PCB',
    side: 'hardware',
    proficiency: 90,
    skills: ['Sensors', 'LabVIEW', 'Relay Logic', 'Schematic Capture', 'PCB Layout'],
  },
  {
    id: 'robotics',
    category: 'Robotics & Simulation',
    side: 'software',
    proficiency: 86,
    skills: ['ROS 2', 'Gazebo', 'RViz', 'CST Studio Suite', 'Proteus'],
  },
  {
    id: 'programming',
    category: 'Programming',
    side: 'software',
    proficiency: 88,
    skills: ['C/C++', 'Python'],
  },
];

export const WORKBENCH_TOOLS: WorkbenchToolItem[] = [
  // Physical Bench
  {
    id: 'esp32',
    name: 'ESP32-WROOM-32',
    tab: 'physical',
    role: 'Edge Wi-Fi MCU for multi-sensor telemetry & IoT acquisition',
    traces: [
      { label: 'IntelliPump Twin', kind: 'project', targetId: 'intellipump-twin' },
      { label: 'VIT Vellore · ESP32 IoT Workshop', kind: 'certificate', targetId: 'cert-vit-esp32-workshop' },
    ],
  },
  {
    id: 'stm32',
    name: 'STM32 Nucleo-F446RE',
    tab: 'physical',
    role: 'ARM Cortex-M4 peripheral interfacing, timers & UAV avionics prototyping',
    traces: [
      { label: 'NITTTR Chennai · UAV Electronics', kind: 'experience', targetId: 'exp-nitttr-2025' },
    ],
  },
  {
    id: 'arduino',
    name: 'Arduino Uno R3',
    tab: 'physical',
    role: 'Deterministic closed-loop PWM motor control & rapid sensor bring-up',
    traces: [
      { label: 'Line Following Robot with PID Control', kind: 'project', targetId: 'pid-line-follower' },
    ],
  },
  {
    id: 'mpu-ds18',
    name: 'MPU6050 / DS18B20',
    tab: 'physical',
    role: '6-axis I2C vibration/IMU sensing & 1-Wire thermal state monitoring',
    traces: [
      { label: 'IntelliPump Twin', kind: 'project', targetId: 'intellipump-twin' },
      { label: 'NITTTR Chennai · UAV Sensor Suite', kind: 'experience', targetId: 'exp-nitttr-2025' },
    ],
  },
  {
    id: 'wcs-zmpt',
    name: 'WCS1700 / ZMPT101B',
    tab: 'physical',
    role: 'Galvanically isolated Hall-effect line current & AC mains voltage sensing',
    traces: [
      { label: 'IntelliPump Twin', kind: 'project', targetId: 'intellipump-twin' },
      { label: 'Eaton Power Quality Internship', kind: 'experience', targetId: 'exp-eaton-2025' },
    ],
  },
  {
    id: 'pcb-relay',
    name: 'PCB & Relay Logic',
    tab: 'physical',
    role: 'Industrial master relay switching, schematic capture, PCB layout & QA',
    traces: [
      { label: 'CSES · Master Relay Logic Design', kind: 'experience', targetId: 'exp-cses-2026' },
      { label: 'Welcord Components · PCB Assembly', kind: 'experience', targetId: 'exp-welcord-2024' },
    ],
  },

  // Simulation & Software
  {
    id: 'cst-studio',
    name: 'CST Studio Suite',
    tab: 'simulation',
    role: '3D EM modeling of microstrip patch antennas, arrays, S11, VSWR & gain',
    traces: [
      { label: 'DIAT · DRDO Antenna Internship', kind: 'experience', targetId: 'exp-drdo-diat-2025' },
    ],
  },
  {
    id: 'ros2',
    name: 'ROS 2 (Humble / Jazzy)',
    tab: 'simulation',
    role: 'Distributed pub/sub robotics nodes, TF2 transforms & autonomous navigation',
    traces: [
      { label: 'e-Yantra Niti Vahan', kind: 'project', targetId: 'eyantra-niti-vahan' },
    ],
  },
  {
    id: 'gazebo-rviz',
    name: 'Gazebo & RViz',
    tab: 'simulation',
    role: 'Physics-accurate URDF/Xacro simulation, virtual LiDAR & Nav2 costmaps',
    traces: [
      { label: 'e-Yantra Niti Vahan', kind: 'project', targetId: 'eyantra-niti-vahan' },
    ],
  },
  {
    id: 'coppeliasim',
    name: 'CoppeliaSim',
    tab: 'simulation',
    role: 'Kinematic robotics prototyping, sensor placement & motion validation',
    traces: [
      { label: 'e-Yantra Niti Vahan', kind: 'project', targetId: 'eyantra-niti-vahan' },
      { label: 'NITTTR Chennai · UAV Systems', kind: 'experience', targetId: 'exp-nitttr-2025' },
    ],
  },
  {
    id: 'labview',
    name: 'LabVIEW',
    tab: 'simulation',
    role: 'Virtual instrumentation VIs, synchronized DAQ & threshold anomaly alerts',
    traces: [
      { label: 'TriSync', kind: 'project', targetId: 'trisync' },
    ],
  },
  {
    id: 'verilog-vhdl',
    name: 'Verilog / VHDL',
    tab: 'simulation',
    role: 'RTL digital logic design, testbench simulation & hardware control states',
    traces: [
      { label: 'CSES · Control & Switching Logic', kind: 'experience', targetId: 'exp-cses-2026' },
      { label: 'Welcord · Hardware Verification', kind: 'experience', targetId: 'exp-welcord-2024' },
    ],
  },
  {
    id: 'c-cpp',
    name: 'C / C++',
    tab: 'simulation',
    role: 'Low-latency embedded firmware, discrete PID loops & register-level drivers',
    traces: [
      { label: 'IntelliPump Twin', kind: 'project', targetId: 'intellipump-twin' },
      { label: 'Line Following Robot with PID Control', kind: 'project', targetId: 'pid-line-follower' },
    ],
  },
  {
    id: 'python-fastapi',
    name: 'Python & FastAPI',
    tab: 'simulation',
    role: 'Real-time telemetry ingestion APIs, signal analytics & ROS 2 control nodes',
    traces: [
      { label: 'IntelliPump Twin', kind: 'project', targetId: 'intellipump-twin' },
      { label: 'e-Yantra Niti Vahan', kind: 'project', targetId: 'eyantra-niti-vahan' },
    ],
  },
];

export const GITHUB_PULSE_FALLBACK: {
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  topLanguages: string[];
  repos: GitHubFallbackRepo[];
} = {
  username: 'sivasankaran276',
  profileUrl: 'https://github.com/sivasankaran276',
  publicRepos: 8,
  followers: 6,
  topLanguages: ['Python', 'C++', 'TypeScript'],
  repos: [
    {
      name: 'intellipump-twin',
      html_url: 'https://github.com/sivasankaran276',
      description: 'ESP32 multi-sensor acquisition & Python digital-twin diagnostics for a 230 V AC pump.',
      language: 'Python',
      pushed_at: '2026-04-12T10:00:00Z',
      stargazers_count: 2,
    },
    {
      name: 'eyantra-niti-vahan-ros2',
      html_url: 'https://github.com/sivasankaran276',
      description: 'ROS 2 autonomous navigation nodes, URDF modeling, Gazebo & RViz simulation stack.',
      language: 'C++',
      pushed_at: '2025-11-18T10:00:00Z',
      stargazers_count: 1,
    },
    {
      name: 'pid-line-follower-firmware',
      html_url: 'https://github.com/sivasankaran276',
      description: 'Closed-loop IR array tracking and differential PWM motor control in embedded C.',
      language: 'C',
      pushed_at: '2025-05-04T10:00:00Z',
      stargazers_count: 1,
    },
  ],
};

export const ABOUT_CONTENT = {
  candidImage: '/images/about-candid.jpeg',
  headline: 'Engineering across circuits, sensors, and intelligent software.',
  bio: [
    'I am an Electronics & Instrumentation Engineering undergraduate at Puducherry Technological University, equally comfortable probing a PCB with a multimeter and simulating autonomous robots in ROS 2.',
    'From microstrip patch antenna design at DIAT (DRDO) and UAV electronics at NITTTR Chennai to power-quality benches at Eaton and relay-logic PCBs at CSES, I build systems where physical measurement meets software intelligence.',
    'Today I focus on embedded instrumentation, industrial digital twins, and closed-loop robotics that bridge lab prototypes to reliable field deployment.',
  ],
  education: {
    degree: 'B.Tech in Electronics & Instrumentation Engineering',
    shortProgram: "B.Tech EIE ('23–'27)",
    institution: 'Puducherry Technological University',
    period: 'Nov 2023 – May 2027',
    cgpa: '8.04 / 10',
    backlogs: '0 Backlogs',
  },
  researchInterests: ['Embedded Systems', 'Instrumentation', 'Robotics'],
  beyondEngineering: [
    {
      title: "JIGYASA '26 Design Team",
      detail: 'Visual and event design for the Dept. of EIE technical symposium at PTU.',
    },
    {
      title: 'Voluntary Blood Donor — JIPMER',
      detail: 'Active voluntary donor supporting the JIPMER Blood Centre, Puducherry.',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cses-2026',
    organization: 'Cornerstone Engineering Solutions (CSES)',
    location: 'Puducherry',
    role: 'Intern · Master Relay Logic Design',
    period: '29 Jun 2026 – 05 Jul 2026',
    sortDate: '2026-06-29',
    credentialId: 'CSES-2026-MRP-11',
    certificateUrl: '/docs/CSES_Intern_Certificate.pdf',
    certificateTitle: 'CSES Internship Certificate — Master Relay Logic Design',
    focus: 'hardware',
    summary:
      'Practical training in relay logic circuits, schematic capture, and PCB layout development.',
    highlights: [
      'Designed and verified industrial relay logic control topologies for reliable switching.',
      'Translated functional control requirements into clean schematic captures and manufacturable PCB layouts.',
    ],
  },
  {
    id: 'nitttr-2025',
    organization: 'NITTTR Chennai (Ministry of Education, Govt. of India)',
    location: 'Chennai',
    role: 'Research Intern · UAV Systems & Electronics',
    period: '29 Dec 2025 – 09 Jan 2026',
    sortDate: '2025-12-29',
    mentor: 'Dr. E. Balasubramanian',
    credentialId: 'IT/2025-26/133',
    certificateUrl: '/docs/NITTTR_Certificate.pdf',
    certificateTitle: 'NITTTR Chennai Research Internship Certificate',
    focus: 'hybrid',
    summary:
      'Mentored by Dr. E. Balasubramanian. Studied UAV architecture, flight controllers, embedded electronics, and IMU/GPS/ultrasonic sensor integration.',
    highlights: [
      'Analyzed multirotor UAV avionics architecture, power distribution, and flight controller interfaces.',
      'Integrated and evaluated IMU, GPS, and ultrasonic sensing modules for aerial stabilization and obstacle awareness.',
    ],
  },
  {
    id: 'eaton-2025',
    organization: 'Eaton Power Quality Pvt. Ltd.',
    location: 'Sedarapet, Puducherry',
    role: 'Industrial Intern',
    period: '22 Dec 2025 – 27 Dec 2025',
    sortDate: '2025-12-22',
    certificateUrl: '/docs/Eaton_Certificate.pdf',
    certificateTitle: 'Eaton Power Quality Industrial Internship Certificate',
    focus: 'hardware',
    summary: 'Industrial training in power quality systems and plant operations.',
    highlights: [
      'Observed commercial UPS and power-quality equipment assembly, testing benches, and quality assurance standards.',
      'Studied industrial plant workflows, electrical safety practices, and production diagnostics.',
    ],
  },
  {
    id: 'drdo-diat-2025',
    organization: 'Defence Institute of Advanced Technology (DIAT), DRDO',
    location: 'Pune',
    role: 'Research Intern · Microstrip Patch Antenna & Array Design',
    period: '04 Jun 2025 – 04 Aug 2025',
    sortDate: '2025-06-04',
    mentor: 'Dr. Rajesh K. Singh',
    credentialId: 'DIAT/F/EE/Internship/24-25/PTU/01',
    certificateUrl: '/docs/DRDO_DIAT_Certificate.pdf',
    certificateTitle: 'DIAT (DRDO) Research Internship Certificate',
    focus: 'hybrid',
    summary:
      'Mentored by Dr. Rajesh K. Singh. Designed and simulated Microstrip Patch Antennas & arrays in CST Studio Suite; analyzed Return Loss, VSWR, Gain, and Radiation Pattern.',
    highlights: [
      'Modeled single-element and multi-element microstrip patch antenna arrays in CST Studio Suite.',
      'Optimized impedance matching and evaluated Return Loss (S11), VSWR, realized gain, and 2D/3D radiation patterns.',
    ],
  },
  {
    id: 'welcord-2024',
    organization: 'Welcord Components Pvt. Ltd.',
    location: 'PIPDIC Mettupalayam, Puducherry',
    role: 'In-Plant Intern',
    period: '16 Aug 2024 – 30 Aug 2024',
    sortDate: '2024-08-16',
    certificateUrl: '/docs/Welcord_Intern_Certificate.pdf',
    certificateTitle: 'Welcord Components In-Plant Training Certificate',
    focus: 'hardware',
    summary:
      'Hands-on exposure to PCB assembly, circuit testing, and electronics manufacturing workflows.',
    highlights: [
      'Worked alongside production engineers on PCB assembly lines, component inspection, and functional circuit testing.',
      'Gained practical grounding in industrial electronics manufacturing tolerances and QA checks.',
    ],
  },
];

const UNSORTED_CREDENTIALS: CredentialItem[] = [
  // Awards & Programs
  {
    id: 'vit-esp32-workshop',
    title: 'Hands-on Workshop — IoT Made Easy with ESP32',
    issuer: 'School of Electronics Engineering (SENSE), VIT Vellore',
    date: '07 Mar 2026',
    sortDate: '2026-03-07',
    category: 'Awards & Programs',
    badge: 'Workshop',
    description:
      'Completed a one-day hands-on workshop on ESP32-based IoT systems organized by the Department of Communication Engineering, VIT Vellore.',
    certificateUrl: '/docs/VIT_ESP32_Workshop.pdf',
  },
  {
    id: 'iisc-perovskite',
    title: '1st International Workshop — Perovskite Solar Cell Fabrication and Scaleup',
    issuer: 'Centre for Nano Science and Engineering (CeNSE), IISc Bengaluru',
    date: '06 Mar 2026',
    sortDate: '2026-03-06',
    category: 'Awards & Programs',
    badge: 'Workshop',
    description:
      'Participated in the international workshop on best practices in perovskite solar cell fabrication and scaleup at CeNSE, IISc Bengaluru.',
    certificateUrl: '/docs/IISc_Perovskite_Workshop.jpg',
  },
  {
    id: 'eyantra-participant',
    title: 'Participant — e-Yantra Robotics Competition',
    issuer: 'IIT Bombay',
    date: '2025',
    sortDate: '2025-10-01',
    category: 'Awards & Programs',
    badge: 'National Competition',
    description:
      'Competed in the Niti Vahan autonomous robotics track using ROS 2, Gazebo physics simulation, and RViz.',
  },
  {
    id: 'cii-eaton',
    title: 'CII & Eaton "Garnishing Talent Program"',
    issuer: 'Confederation of Indian Industry & Eaton',
    date: 'Aug – Sep 2025',
    sortDate: '2025-09-01',
    category: 'Awards & Programs',
    badge: 'Certified Program',
    description:
      'Industry-readiness engineering program bridging academic fundamentals with corporate manufacturing and leadership standards.',
    certificateUrl: '/docs/CII_Eaton_Certificate.pdf',
  },
  {
    id: 'tekcluster-winner',
    title: "1st Place — Paper Presentation (TEK CLUSTER'24)",
    issuer: 'Kongunadu College of Engineering & Technology (Autonomous), Dept. of ECE',
    date: '21 Sep 2024',
    sortDate: '2024-09-21',
    credentialId: "2024-2025/TEKCLUSTER'24/ECE-01",
    category: 'Awards & Programs',
    badge: '1st Place',
    description:
      'Won First Place at the National Level Technical Symposium for the paper "Real Time GPS Based Vehicle Speed Regulation System Using AIML".',
    certificateUrl: '/docs/TekCluster24_First_Place.jpg',
  },
  // Community
  {
    id: 'jigyasa-design',
    title: "Design Team — JIGYASA '26",
    issuer: 'Dept. of EIE, Puducherry Technological University',
    date: '16 – 17 Apr 2026',
    sortDate: '2026-04-16',
    credentialId: 'EIE26SD01',
    category: 'Community',
    badge: 'Leadership',
    description:
      'Designed visual assets and event collateral for the annual Department of Electronics & Instrumentation technical symposium.',
    certificateUrl: '/docs/JIGYASA_Volunteer_Certificate.pdf',
  },
  {
    id: 'jipmer-blood',
    title: 'Voluntary Blood Donor',
    issuer: 'JIPMER Blood Centre, Puducherry',
    date: '18 Mar 2025',
    sortDate: '2025-03-18',
    category: 'Community',
    badge: 'Community Service',
    description:
      'Recognized for voluntary blood donation supporting patient care at JIPMER Blood Centre, Puducherry.',
    certificateUrl: '/docs/JIPMER_Blood_Donation_Certificate.pdf',
  },
  // Verified Internship Certificates (also accessible under Internships filter)
  ...EXPERIENCES.map((exp) => ({
    id: `cred-${exp.id}`,
    title: `${exp.role}`,
    issuer: `${exp.organization}, ${exp.location}`,
    date: exp.period,
    sortDate: exp.sortDate,
    credentialId: exp.credentialId,
    category: 'Internships' as CredentialCategory,
    badge: 'Verified Internship',
    description: exp.summary,
    certificateUrl: exp.certificateUrl,
  })),
];

export const CREDENTIALS: CredentialItem[] = [...UNSORTED_CREDENTIALS].sort((a, b) =>
  b.sortDate.localeCompare(a.sortDate)
);
