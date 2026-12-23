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
  verificationStage?: string;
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

export interface ToolCategory {
  code: string;
  title: string;
  items: string[];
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
  role: 'Electronics, Instrumentation & Robotics',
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

export const PROJECTS: ProjectItem[] = [
  {
    id: 'intellipump-twin',
    title: 'IntelliPump Twin',
    subtitle: 'Final Year Project · Instrumentation & Digital Twin',
    category: 'hybrid',
    featured: true,
    year: '2026',
    verificationStage: 'Hardware Prototype',
    summary:
      'Small AC pumps typically run without telemetry until dry-run or bearing faults occur. Instrumented a 230 V AC 1/2 HP pump using an ESP32, MPU6050, DS18B20, ZMPT101B, and WCS1700 wired to a Python dashboard to surface vibration, thermal, and current anomalies early.',
    diagramType: 'pump',
    tags: ['ESP32', 'MPU6050', 'DS18B20', 'ZMPT101B', 'WCS1700', 'Python'],
    caseStudy: {
      overview:
        'A condition monitoring and digital twin setup for a 230 V AC, 1/2 HP induction motor water pump that combines multi-sensor edge acquisition with live fault diagnostics.',
      challenge:
        'Small agricultural and domestic pumps generally lack telemetry, so dry-run overheating, bearing wear, and overcurrent conditions go unnoticed until failure.',
      architecture: [
        'ESP32 acquisition node reading vibration (MPU6050 over I2C), casing temperature (DS18B20 over 1-Wire), AC mains voltage (ZMPT101B), and line current (WCS1700 Hall-effect sensor).',
        'On-device RMS calculation and Wi-Fi packet streaming to a Python processing pipeline.',
        'Dashboard displaying live pump state, vibration and current trends, and threshold fault flags.',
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
      softwareStack: ['C/C++ Firmware', 'Python Analytics', 'Digital Twin Dashboard'],
      outcomes: [
        'Combined vibration, temperature, voltage, and current streams into a single condition-health view.',
        'Flagged dry-run, imbalance, and overcurrent states before hardware damage occurred.',
      ],
    },
  },
  {
    id: 'trisync',
    title: 'TriSync',
    subtitle: 'Virtual Instrumentation · Condition Monitoring',
    category: 'software',
    featured: true,
    year: '2025',
    verificationStage: 'LabVIEW DAQ',
    summary:
      'Multi-channel lab measurements often suffer from channel drift and manual fault checking. Built a LabVIEW virtual instrument with decoupled DAQ, filtering, and threshold loops to plot synchronized waveforms and log out-of-range events automatically.',
    diagramType: 'trisync',
    tags: ['LabVIEW', 'Virtual Instrumentation', 'DAQ'],
    caseStudy: {
      overview:
        'A LabVIEW virtual instrumentation setup built to acquire, synchronize, and plot multi-channel sensor streams while flagging out-of-spec states automatically.',
      challenge:
        'Monitoring several physical channels at once often leads to phase drift, cluttered panels, and delayed manual fault checks.',
      architecture: [
        'Modular LabVIEW VI separating data acquisition loops, signal filtering, and front-panel display.',
        'Real-time multi-plot trend charts paired with configurable warning and alarm comparators.',
        'Timestamped event logging for post-run inspection.',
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
      softwareStack: ['NI LabVIEW', 'Threshold Anomaly Logic', 'Data Logging'],
      outcomes: [
        'Provided deterministic, low-latency visualization across simultaneous sensor channels.',
        'Shortened fault inspection time through visual indicators and logged anomaly timestamps.',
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
    verificationStage: 'ROS 2 Simulation',
    summary:
      'Navigation stacks need repeatable testing before hardware transfer. Modeled a differential-drive robot in URDF/Xacro and built ROS 2 Python nodes in Gazebo and RViz to validate LiDAR obstacle avoidance and path planning in simulation.',
    diagramType: 'eyantra',
    tags: ['ROS 2', 'Gazebo', 'RViz', 'Python'],
    caseStudy: {
      overview:
        'Built for the IIT Bombay e-Yantra Robotics Competition, covering autonomous ground vehicle modeling, sensor topics, and path-planning workflows in ROS 2.',
      challenge:
        'Testing navigation and control logic requires repeatable simulation where kinematics, sensor noise, and obstacle interactions behave consistently.',
      architecture: [
        'URDF/Xacro robot description with simulated wheel odometry and LiDAR/vision sensors in Gazebo.',
        'ROS 2 Python nodes coordinating telemetry topics, TF2 transforms, and autonomous navigation.',
        'Live inspection of costmaps, trajectories, and sensor frames in RViz.',
      ],
      specs: [
        { label: 'Middleware', value: 'ROS 2 (Pub/Sub Nodes & TF2)' },
        { label: 'Physics Engine', value: 'Gazebo + URDF / Xacro Modeling' },
        { label: 'Visualization', value: 'RViz Costmaps, Frames & Trajectories' },
        { label: 'Virtual Sensors', value: 'LiDAR Scan & Differential Odometry' },
        { label: 'Control Language', value: 'Python Navigation Nodes' },
        { label: 'Competition', value: 'IIT Bombay e-Yantra (Niti Vahan Track)' },
      ],
      hardwareStack: ['Simulated Differential-Drive Platform', 'Virtual LiDAR & Odometry'],
      softwareStack: ['ROS 2', 'Gazebo', 'RViz', 'Python', 'URDF / TF2'],
      outcomes: [
        'Validated autonomous navigation pipelines end-to-end in Gazebo prior to hardware testing.',
        'Built working familiarity with ROS 2 pub/sub messaging, TF2 frames, and RViz debugging.',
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
    verificationStage: 'Embedded Prototype',
    summary:
      'Threshold-based line followers oscillate and lose grip on tight bends. Implemented a discrete PID loop in embedded C reading a weighted IR reflectance array to drive differential PWM motors cleanly through sharp curves.',
    diagramType: 'pid',
    tags: ['PID Control', 'Embedded C', 'IR Array', 'PWM'],
    caseStudy: {
      overview:
        'An embedded mobile robot replacing threshold bang-bang steering with proportional-integral-derivative (PID) correction for steady cornering.',
      challenge:
        'Simple threshold line followers oscillate at moderate speeds and drift off sharp bends.',
      architecture: [
        'Weighted multi-sensor IR reflectance array computing continuous lateral tracking error.',
        'Discrete PID controller updating differential PWM motor commands at a fixed loop period.',
      ],
      specs: [
        { label: 'Control Strategy', value: 'Discrete Closed-Loop PID (Kp · Ki · Kd)' },
        { label: 'Sensor Front-End', value: 'Weighted Multi-Sensor IR Reflectance Array' },
        { label: 'Motor Drive', value: 'H-Bridge Driver · Differential PWM' },
        { label: 'Actuators', value: 'Dual DC Geared Motors' },
        { label: 'Firmware', value: 'Embedded C/C++ (Fixed Loop Timing)' },
        { label: 'Result', value: 'Damped Oscillation & Stable Sharp-Bend Tracking' },
      ],
      hardwareStack: ['Arduino Uno', 'IR Sensor Array', 'H-Bridge Motor Driver', 'DC Geared Motors'],
      softwareStack: ['Embedded C/C++', 'Discrete PID Loop', 'PWM Speed Modulation'],
      outcomes: [
        'Reduced lateral oscillation and improved cornering consistency on high-curvature tracks.',
      ],
    },
  },
];

export const TOOLS_USED: ToolCategory[] = [
  {
    code: '01',
    title: 'Embedded & Hardware',
    items: ['ESP32', 'STM32', 'Arduino', 'Embedded C', 'PCB Design'],
  },
  {
    code: '02',
    title: 'Instrumentation & RF',
    items: ['LabVIEW', 'CST Studio Suite', 'Sensors & DAQ', 'Control Systems', 'Verilog / VHDL'],
  },
  {
    code: '03',
    title: 'Robotics & Simulation',
    items: ['ROS 2', 'Gazebo', 'RViz', 'CoppeliaSim', 'MATLAB'],
  },
  {
    code: '04',
    title: 'Software & Tooling',
    items: ['C / C++', 'Python', 'FastAPI', 'TypeScript / React', 'Linux & Git'],
  },
];

export const ABOUT_CONTENT = {
  candidImage: '/images/about-candid.jpeg',
  bio: [
    "I'm Sivasankaran, an Electronics and Instrumentation Engineering student at Puducherry Technological University (2023–2027). My work sits between circuits, sensors, and code—building embedded systems, measurement setups, and robotics simulations.",
    'Through internships at DIAT (DRDO), NITTTR Chennai, Eaton, CSES, and Welcord, I have spent time on microstrip patch antennas, UAV avionics, industrial power quality benches, relay-logic PCBs, and ROS 2 navigation. Outside the lab, I helped with visual design for our department symposium JIGYASA and volunteer as a blood donor at JIPMER.',
  ],
  educationLine: 'B.Tech in Electronics & Instrumentation Engineering · Puducherry Technological University (2023–2027)',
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
      'Training in industrial relay logic circuits, schematic capture, and PCB layout.',
    highlights: [
      'Designed and tested master relay logic switching topologies.',
      'Converted control schematics into manufacturable PCB layouts.',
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
      'Studied multirotor UAV architecture, flight controllers, and onboard sensor integration.',
    highlights: [
      'Analyzed UAV avionics power distribution and flight controller interfaces.',
      'Evaluated IMU, GPS, and ultrasonic sensor modules for stabilization and range sensing.',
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
    summary: 'In-plant exposure to commercial power quality systems and test benches.',
    highlights: [
      'Observed UPS assembly, functional test benches, and quality assurance procedures.',
      'Reviewed plant workflows, electrical safety practices, and production diagnostics.',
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
      'Designed and simulated single-element and array microstrip patch antennas in CST Studio Suite.',
    highlights: [
      'Modeled single-element and 2×2 microstrip patch arrays in CST Studio Suite.',
      'Evaluated impedance matching via Return Loss (S11), VSWR, gain, and radiation patterns.',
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
      'In-plant training on PCB assembly lines, inspection, and circuit testing.',
    highlights: [
      'Observed PCB assembly, component inspection, and functional board testing.',
      'Learned shop-floor manufacturing tolerances and basic QA checks.',
    ],
  },
];

const UNSORTED_CREDENTIALS: CredentialItem[] = [
  {
    id: 'vit-esp32-workshop',
    title: 'Workshop — IoT Made Easy with ESP32',
    issuer: 'SENSE, VIT Vellore',
    date: '07 Mar 2026',
    sortDate: '2026-03-07',
    category: 'Awards & Programs',
    description:
      'One-day hands-on workshop on ESP32-based IoT systems organized by the Dept. of Communication Engineering, VIT Vellore.',
    certificateUrl: '/docs/VIT_ESP32_Workshop.pdf',
  },
  {
    id: 'iisc-perovskite',
    title: '1st International Workshop — Perovskite Solar Cell Fabrication & Scaleup',
    issuer: 'CeNSE, IISc Bengaluru',
    date: '06 Mar 2026',
    sortDate: '2026-03-06',
    category: 'Awards & Programs',
    description:
      'International workshop on perovskite solar cell fabrication and scaleup at CeNSE, IISc Bengaluru.',
    certificateUrl: '/docs/IISc_Perovskite_Workshop.jpg',
  },
  {
    id: 'eyantra-participant',
    title: 'Participant — e-Yantra Robotics Competition (Niti Vahan)',
    issuer: 'IIT Bombay',
    date: '2025',
    sortDate: '2025-10-01',
    category: 'Awards & Programs',
    description:
      'Competed in the Niti Vahan autonomous robotics track using ROS 2, Gazebo, and RViz.',
  },
  {
    id: 'cii-eaton',
    title: 'CII & Eaton Garnishing Talent Program',
    issuer: 'Confederation of Indian Industry & Eaton',
    date: 'Aug – Sep 2025',
    sortDate: '2025-09-01',
    category: 'Awards & Programs',
    description:
      'Industry-readiness program organized by Eaton Power Quality in association with CII.',
    certificateUrl: '/docs/CII_Eaton_Certificate.pdf',
  },
  {
    id: 'tekcluster-winner',
    title: "1st Place — Paper Presentation (TEK CLUSTER'24)",
    issuer: 'Kongunadu College of Engineering & Technology',
    date: '21 Sep 2024',
    sortDate: '2024-09-21',
    credentialId: "2024-2025/TEKCLUSTER'24/ECE-01",
    category: 'Awards & Programs',
    description:
      'First place for the paper "Real Time GPS Based Vehicle Speed Regulation System Using AIML".',
    certificateUrl: '/docs/TekCluster24_First_Place.jpg',
  },
  {
    id: 'jigyasa-design',
    title: "Design Team — JIGYASA '26",
    issuer: 'Dept. of EIE, Puducherry Technological University',
    date: '16 – 17 Apr 2026',
    sortDate: '2026-04-16',
    credentialId: 'EIE26SD01',
    category: 'Community',
    description:
      'Visual assets and event collateral for the annual Department of EIE technical symposium.',
    certificateUrl: '/docs/JIGYASA_Volunteer_Certificate.pdf',
  },
  {
    id: 'jipmer-blood',
    title: 'Voluntary Blood Donor',
    issuer: 'JIPMER Blood Centre, Puducherry',
    date: '18 Mar 2025',
    sortDate: '2025-03-18',
    category: 'Community',
    description:
      'Voluntary blood donation at JIPMER Blood Centre, Puducherry.',
    certificateUrl: '/docs/JIPMER_Blood_Donation_Certificate.pdf',
  },
  ...EXPERIENCES.map((exp) => ({
    id: `cred-${exp.id}`,
    title: `${exp.role}`,
    issuer: `${exp.organization}`,
    date: exp.period,
    sortDate: exp.sortDate,
    credentialId: exp.credentialId,
    category: 'Internships' as CredentialCategory,
    description: exp.summary,
    certificateUrl: exp.certificateUrl,
  })),
];

export const CREDENTIALS: CredentialItem[] = [...UNSORTED_CREDENTIALS].sort((a, b) =>
  b.sortDate.localeCompare(a.sortDate)
);
