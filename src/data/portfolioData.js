export const profile = {
  name: 'Hojjat Hosseini',
  role: 'Mechanical & Mechatronics Engineer · AI & Bionic Prosthetics Researcher',
  lab: 'FUMCARE Lab — Center of Advanced Rehabilitation and Robotics Research',
  university: 'Ferdowsi University of Mashhad',
  location: 'Mashhad, Iran',
  tagline:
    'Bridging wearable bionic socket mechanics (KMG, sEMG, IMU) with transparent Explainable AI (SOMFNN) and safe closed-loop gating for reliable upper-limb prosthetic control.',
  email: 'hosseinihojjat98@gmail.com',
  academicEmail: 'hojjat.hosseini@mail.um.ac.ir',
  // Intentionally blank on public portfolio for privacy
  phone: '',
  avatarUrl: '',
  cvUrl: 'cv/Resume.pdf',
  links: {
    github: 'https://github.com/ITHENOA',
    scholar: 'https://scholar.google.com/citations?user=einOcW0mDskC&hl=en',
    linkedin: 'https://www.linkedin.com/in/hojjat-hosseini-2b4022294',
    orcid: '',
    researchGate: '',
    twitter: '',
    website: 'https://hojjathosseini.github.io',
  },
  languages: [
    { name: 'Persian', level: 'Native' },
    {
      name: 'English',
      level: 'Academic Reading (High) · Writing & Listening (Intermediate) · Speaking (Conversational)',
    },
  ],
};

export const heroStats = [
  {
    value: '80 -> 19',
    unit: 'Sensors',
    label: '50% Socket Wiring Cut',
    detail: 'Staircase Taguchi L16 beats full 80-sensor array by +6.30% on frozen Day 4 (46.22% vs 39.92%)',
    accent: 'emerald',
  },
  {
    value: '91.65%',
    unit: 'UCI Acc',
    label: '25% Fewer Fuzzy Rules',
    detail: '1st-author SODFNN (HMB + DBN1 + RQ) hits 93.77% BAcc & 99.95% (RQ) / 99.96% (Base) on KMG',
    accent: 'sky',
  },
  {
    value: '69.4%',
    unit: '34/49 D4',
    label: 'Dual-Gate Stream Completion',
    detail: 'Thesis Pillar 4: 95.80% multi-posture T2 accuracy & +22.5 pp over sEMG (46.9%) after 32 days',
    accent: 'amber',
  },
  {
    value: '1st Place',
    unit: '2024',
    label: 'National Tech Award',
    detail: 'Iraj Yazdanbakhsh Technology Award — Voluntary Prosthetic Hand Team (FUMCARE / Manopart)',
    accent: 'rose',
  },
];

export const thesisMeta = {
  title: 'Explainable Gesture/Force Learning Recognition of Magnet-Based Prosthetic Hands',
  persianTitle: 'یادگیری توضیح‌پذیر تشخیص حرکت–نیرو در دست‌های پروتزی مبتنی بر آهنربا',
  degree: 'M.Sc. Thesis — Mechanical Engineering (Applied Design)',
  institution: 'Ferdowsi University of Mashhad (FUMCARE Lab)',
  date: 'Fall 2026 (Mehr 1405)',
  supervisors: ['Prof. Alireza Akbarzadeh Tootoonchi', 'Prof. Mohammad-Reza Akbarzadeh Tootoonchi'],
  advisor: 'Dr. Ali Moradi',
  summary:
    'A longitudinal single-amputee experimental study (174 development recordings across D1–D3 + 37 independent Day-4 recordings: 35 task sequences + 2 calibration references after a 32-day gap and socket re-donning, evaluated with frozen weights) covering 9 hand gestures, 3 perceived effort levels (L/M/H), and 3 kinematic tiers (T1 Static 90°, T2 Multi-Static, T3 Global Dynamic).',
  scopeTable: [
    {
      domain: 'Implanted Magnets & Surgery',
      existing: '3 permanent NdFeB magnets clinically implanted in prior lab studies (FDP, FCR, FDS)',
      contribution: 'Non-surgical multimodal recording & dynamic motor intent decoding on existing implants',
    },
    {
      domain: 'Bionic Hand & Base Electronics',
      existing: 'FUM Hand v3 5-fingered bionic hand, rigid-flex LIS3MDL strip PCBs, Main Board, EMG-BUS & BMS (lab / EE designs)',
      contribution: 'Full-system mechanical/electrical integration & realistic inertial loading (no claim to PCB or hand electronics design)',
    },
    {
      domain: 'Wearable EMK Socket & MyoArmband',
      existing: 'Earlier prototype socket with ergonomics constraints & legacy FUM BIONICS dry-electrode modules',
      contribution: 'Clinical plaster scan, 3D-printed ergonomic socket chassis with skin windows, custom BIOMEC spring-loaded sEMG housings & elastic armband',
    },
    {
      domain: 'Synchronized DAQ & Protocols',
      existing: 'Low-level hardware comm specs, discrete legacy scripts & co-authored 3-tag mechanical emulator [ICROM/ICIS]',
      contribution: 'Multi-threaded Python CAN-FD + Wi-Fi DAQ (Bio-Data Acquisition Suite), 3D virtual hand GUI, MATLAB motion simulator & T1–T3 / 32-day D4 protocols',
    },
    {
      domain: 'Algorithms, Sensor Pruning & XAI',
      existing: 'Prior S3MSS on 16 sensors (4x4 strips) & standard black-box / sample-wise classifiers',
      contribution: 'Hardware-aware Staircase Taguchi L16 (80->19), Dual-Gate Rebasing + Safety Latch FSM, and SOMFNN (HMB+DBN+RQ) with 3-lens XAI',
    },
  ],
  pillars: [
    {
      id: 'pillar-1',
      number: '01',
      shortTitle: 'EMK Platform & Task Decoupling',
      title: 'Synchronized EMK Wearable Platform & Specialized Decoupling',
      accent: 'sky',
      headlineMetric: '84.28% KMG Gesture · 59.53% sEMG Effort',
      subtitle: '80 Magnetometers (300 Hz) + 8 Dry sEMG (1 kHz) + 3 IMUs integrated in an ergonomic socket',
      summary:
        'Designed the 3D-scanned EMK socket chassis, BIOMEC spring-loaded sEMG enclosures, and multi-threaded Python DAQ over host CAN-FD and Wi-Fi UDP. Established Specialized Decoupling: KMG leads 9-class gesture separation (+4.27% over sEMG in dynamic T3) while sEMG leads conditional 3-level effort estimation (+13.61% over KMG).',
      image: 'images/emk-socket-cad.jpg',
      skills: ['SolidWorks', '3D Printing', 'Python', 'CAN-FD Host Telemetry', 'Signal Processing'],
    },
    {
      id: 'pillar-2',
      number: '02',
      shortTitle: 'Staircase Taguchi Pruning',
      title: 'Hardware-Aware Staircase Taguchi (L16) Sensor Selection',
      accent: 'emerald',
      headlineMetric: '19 Sensors · 4 Strips · +6.30% on Day 4',
      subtitle: '5-stage cascading backward pruning cutting socket ribbon ports by 50% (96 s search)',
      summary:
        'Standard selectors (GA, SBS, mRMR, SHAP) scatter selected channels across 7–8 strips, yielding 0–12.5% wiring reduction. Staircase Taguchi constrains channels to 4 key strips (S1, S4, S7, S8), rejects negative-SNR Strip 3 (-0.113 dB) and overfitting sensor S73 (-10.53% on D4), beating the full 80-sensor array on Day 4 (46.22% vs 39.92%).',
      image: 'images/socket-fabrication.jpg',
      skills: ['Taguchi DoE', 'Python', 'PyTorch', 'XGBoost', 'Hardware Optimization'],
    },
    {
      id: 'pillar-3',
      number: '03',
      shortTitle: 'SOMFNN & 3-Lens XAI',
      title: 'Self-Organizing Fuzzy Head (SOMFNN) & Three-Lens Explainability',
      accent: 'amber',
      headlineMetric: '880 Params · 0.21 ms PC Infer · 64.91% Best D4',
      subtitle: 'Compact (4,2) white-box fuzzy rules over bounded Sigmoid-16 latent space',
      summary:
        'Replaced black-box MLP heads with a 2-layer self-organizing fuzzy inference head (4+2 stored nodes -> 8 composite pathways, algebraically DBN weight-folded; 0.21 ms PC CNN forward pass and 6.60 ms hybrid call median, with embedded MCU latency deferred to future hardware benchmarks). Combines fCWT physics, SOMFNN rule radars, and sanity-checked IG.',
      image: 'images/python-daq-gui.jpg',
      skills: ['PyTorch', 'Explainable AI (XAI)', 'Fuzzy Neural Networks', 'Python'],
    },
    {
      id: 'pillar-4',
      number: '04',
      shortTitle: 'Dual-Gate Rebasing & Latch',
      title: 'Online Dual-Gate Rebasing & Safety-Latch Prosthetic Control',
      accent: 'rose',
      headlineMetric: '95.80% T2 · 69.4% D4 Stream Completion',
      subtitle: 'IMU stillness AND sEMG rest gating to neutralize 10–50 µT geomagnetic & tendon drift',
      summary:
        'Arm motion induces geomagnetic cross-terms and passive tendon shifts that mimic active gestures. Evaluated in 20 Hz causal streaming replay (50 ms step), the Dual-Gate FSM locks grip during motion and blocks baseline capture during isometric holds—achieving 69.4% (34/49) trial completion on Day 4 vs 46.9% (23/49) for sEMG.',
      image: 'images/posture-angles.jpg',
      skills: ['Control Systems', 'IMU / Sensor Fusion', 'Python', 'Signal Processing'],
    },
  ],
};

export const publications = [
  {
    id: 'sodfnn-paper',
    title: 'Training-Conscious Self-Organizing Deep Fuzzy Neural Networks for Fast and Interpretable Learning',
    authors: 'Hojjat Hosseini, Arman Abasian, Mohammad-R. Akbarzadeh-T, A. Akbarzadeh',
    authorRole: '1st Author',
    venue: 'Journal Manuscript',
    year: 2025,
    status: 'Under Review',
    type: 'Journal',
    tags: ['XAI / Fuzzy', 'First Author', 'Open Code'],
    skills: ['MATLAB', 'Fuzzy Neural Networks', 'Explainable AI (XAI)', 'Machine/Deep Learning'],
    hasInteractive: true,
    interactiveKey: 'sodfnn',
    codeUrl: 'https://github.com/ITHENOA/SOMFNN',
    paperUrl: '',
    doi: '',
    myContribution:
      'Primary researcher & 1st author: formulated RPS, MGU, DBN, and RQ mechanisms, built the MATLAB codebase and ablation suite across UCI, KMG, and regression benchmarks, and wrote the manuscript.',
    highlights: [
      'Decouples sequential rule evolution from vectorized mini-batch gradient updates via RPS, MGU, DBN, and RQ rule pruning.',
      'Ranks #1 across 10 UCI benchmarks vs 25 comparators (91.65% Acc, 93.77% BAcc, Wilcoxon p = 0.0010 vs MEFNN) with ~25% fewer fuzzy rules.',
      'On KMG without RPS/MGU (DBN1): achieves 99.96% (Base, 6.9/12 rules) and 99.95% (RQ, 6.7/11 rules) in 0.871 s/epoch vs 1.415 s/epoch for MEFNN; also benchmarked on S&P500 (0.0240 NDEI) and Mackey-Glass (0.1008 NDEI).',
    ],
    bibtex: `@article{hosseini2025sodfnn,
  title={Training-Conscious Self-Organizing Deep Fuzzy Neural Networks for Fast and Interpretable Learning},
  author={Hosseini, Hojjat and Abasian, Arman and Akbarzadeh-T, Mohammad-R. and Akbarzadeh, A.},
  journal={Under Review},
  year={2025},
  note={Code: https://github.com/ITHENOA/SOMFNN}
}`,
  },
  {
    id: 'ieee-sensors-emulator',
    title: 'Real-Time KineticoMyoGraphy-Based Hand Gesture Recognition Using a Patient-Specific Magnetic-Tag Emulator',
    authors: 'Mohammad-R Gholami-Z, Babak Sarani, Hojjat Hosseini, A. Akbarzadeh, Mohammad-R. Akbarzadeh-T, Ali Moradi',
    authorRole: '3rd Author · Team Research',
    venue: 'IEEE Sensors Journal',
    year: 2026,
    status: 'Under Review',
    type: 'Journal',
    tags: ['KMG Hardware', 'Co-Authored'],
    skills: ['MATLAB', 'Machine/Deep Learning', 'SolidWorks', 'Arduino'],
    hasInteractive: true,
    interactiveKey: 'emulator',
    codeUrl: 'https://github.com/Bobsrn/KMG-Magnetic-Tag-Emulator',
    paperUrl: '',
    doi: '',
    myContribution:
      '3rd author contribution to experimental trials, emulator system refinement, and manuscript preparation. Embedded STM32H743VIT6 firmware, CAN-FD acquisition, and online classifier verification led by M.-R. Gholami-Z (1st) & B. Sarani (2nd, repository owner).',
    highlights: [
      'Shows dynamic-transition training lifts compact DNN Completion Rate from 75.0% -> 100.0% (+25 pp, p = 0.0051) with 34 ms Selection Time.',
      'Benchmarks 5 controlled Limb Position Effect shifts (0°–120° / up to 6.0 mm baseline displacement) across 5 gestures (250 LPE trials).',
      'Team embedded result: 15,749-parameter DNN deployed on STM32H743VIT6 (Cortex-M7) reached 98.3% synchronized prediction agreement with PC across 69,988 outputs.',
    ],
    bibtex: `@article{gholamiz2026emulator,
  title={Real-Time KineticoMyoGraphy-Based Hand Gesture Recognition Using a Patient-Specific Magnetic-Tag Emulator},
  author={Gholami-Z, Mohammad-R and Sarani, Babak and Hosseini, Hojjat and Akbarzadeh, A. and Akbarzadeh-T, Mohammad-R. and Moradi, Ali},
  journal={IEEE Sensors Journal (Under Review)},
  year={2026},
  note={Code (B. Sarani): https://github.com/Bobsrn/KMG-Magnetic-Tag-Emulator}
}`,
  },
  {
    id: 'icrom-2024',
    title: 'Muscle movement simulator: from mechanical to electrical design',
    authors: 'Babak Sarani, Mohammad-R Gholami-Z, Hojjat Hosseini, Mohammad-R. Akbarzadeh-T, A. Akbarzadeh',
    authorRole: '3rd Author · Team Hardware',
    venue: '12th International Conference on Robotics and Mechatronics (ICROM 2024), Tehran',
    year: 2024,
    status: 'Published',
    type: 'Conference',
    tags: ['KMG Hardware', 'Co-Authored'],
    skills: ['SolidWorks', 'Arduino', 'MATLAB', '3D Printing'],
    hasInteractive: true,
    interactiveKey: 'icrom',
    codeUrl: '',
    paperUrl: '',
    doi: '',
    myContribution:
      '3rd author contribution to CAD detailing, Arduino-to-MATLAB motion GUI testing, and experimental setup. Mechanical testbed led by B. Sarani (1st); electrical/embedded architecture led by M.-R. Gholami-Z (2nd); custom PCBs designed by Gh. Jafari (acknowledged).',
    highlights: [
      'Describes the 3-motor NEMA-23 / Leadshine M542 / Arduino Mega2560 wire-pulley testbed replaying physiological tendon trajectories (28, 11, 19 mm max).',
      'Integrates 4 staggered 10-sensor LIS3MDL boards with dual-I2C STM32G431 nodes into a CAN-FD chain polling at 24.986 ms (~40 Hz).',
      'Exploits KMG SNR advantage (+4.17 dB vs -19.5 dB for sEMG cited in literature) for repeatable non-invasive emulator testing.',
    ],
    bibtex: `@inproceedings{sarani2024simulator,
  title={Muscle movement simulator: from mechanical to electrical design},
  author={Sarani, Babak and Gholami-Z, Mohammad-R and Hosseini, Hojjat and Akbarzadeh-T, Mohammad-R. and Akbarzadeh, A.},
  booktitle={12th International Conference on Robotics and Mechatronics (ICROM)},
  year={2024}
}`,
  },
  {
    id: 'icis-2024',
    title: 'Kineticomyography for Hand Gesture Recognition: Experimental Implementation',
    authors: 'Babak Sarani, Mohammad-R Gholami-Z, Hojjat Hosseini, Mohammad-R Akbarzadeh-T, A. Akbarzadeh',
    authorRole: '3rd Author · Team Research',
    venue: '19th Iranian Conference on Intelligent Systems (ICIS 2024), pp. 134–139',
    year: 2024,
    status: 'Published',
    type: 'Conference',
    tags: ['KMG Hardware', 'Co-Authored'],
    skills: ['MATLAB', 'Machine/Deep Learning', 'Signal Processing'],
    hasInteractive: false,
    codeUrl: '',
    paperUrl: 'https://doi.org/10.1109/ICIS64839.2024.10887491',
    doi: '10.1109/ICIS64839.2024.10887491',
    myContribution:
      '3rd author contribution to emulator data collection, offline classification benchmarking, and manuscript review alongside 1st author B. Sarani & 2nd author M.-R. Gholami-Z.',
    highlights: [
      'Evaluated parametric statistical, kernel, neighbor, and neural classifiers (QDA, SVM, kNN, NN, custom DNN) on 40-sensor emulator KMG signals.',
      'Established the baseline experimental dataset and classifier benchmark (Ref. [36] in IEEE Sensors / [66] in M.Sc. Thesis) preceding real-time LPE & embedded deployment.',
    ],
    bibtex: `@inproceedings{sarani2024icis,
  title={Kineticomyography for Hand Gesture Recognition: Experimental Implementation},
  author={Sarani, Babak and Gholami-Z, Mohammad-R and Hosseini, Hojjat and Akbarzadeh-T, Mohammad-R and Akbarzadeh, A.},
  booktitle={19th Iranian Conference on Intelligent Systems (ICIS)},
  pages={134--139},
  year={2024},
  doi={10.1109/ICIS64839.2024.10887491}
}`,
  },
  {
    id: 'taguchi-in-prep',
    title: 'Sensor Selection Using the Taguchi Method for Kineticomyography-Based Gesture Recognition in Bionic Hand Control',
    authors: 'Babak Sarani, Hojjat Hosseini, Mohammad-R Gholami-Z, Mohammad-R Akbarzadeh-T, A. Akbarzadeh',
    authorRole: '2nd Author · Collaborative',
    venue: 'Journal Manuscript',
    year: 2026,
    status: 'In Preparation',
    type: 'Journal',
    tags: ['KMG Hardware', 'Co-Authored'],
    skills: ['Taguchi DoE', 'Python', 'Hardware Optimization'],
    hasInteractive: false,
    linkedThesisPillar: 'pillar-2',
    codeUrl: '',
    paperUrl: '',
    doi: '',
    myContribution:
      '2nd author collaborating with 1st author Babak Sarani on orthogonal-array (Taguchi) KMG channel pruning; closely related and complementary to the Staircase Taguchi L16 framework in M.Sc. Thesis Pillar 2.',
    highlights: [
      'Investigates orthogonal-array (Taguchi DoE) sensor reduction for dense multi-strip KMG arrays in bionic prosthetic interfaces.',
      'Links collaborative team optimization with the hardware-aware Staircase Taguchi formulation explored in Thesis Pillar 2.',
    ],
    bibtex: `@article{sarani2026taguchi,
  title={Sensor Selection Using the Taguchi Method for Kineticomyography-Based Gesture Recognition in Bionic Hand Control},
  author={Sarani, Babak and Hosseini, Hojjat and Gholami-Z, Mohammad-R and Akbarzadeh-T, Mohammad-R and Akbarzadeh, A.},
  journal={Manuscript in Preparation},
  year={2026}
}`,
  },
];

export const projects = [
  {
    id: 'emk-socket',
    title: 'ElectroMyoKinetic (EMK) Multi-Sensor Prosthetic Socket',
    category: 'Bionics & CAD',
    roleBadge: 'Lead Mechanical & Integration (M.Sc. Thesis)',
    ownershipNote:
      'My Contribution: clinical plaster mold + 3D optical scan, ergonomic 3D-printed outer socket chassis, skin-access windows, BIOMEC spring-loaded sEMG housings & mechanical/system integration. Pre-Existing Lab Infrastructure (Table 1-1): FUM Hand v3 bionic hand, rigid-flex LIS3MDL strips, Main Board, EMG-BUS & BMS.',
    period: '2024 – 2026 · M.Sc. Thesis Hardware',
    summary:
      'Custom 3D-scanned ergonomic prosthetic socket chassis built around pre-existing FUMCARE Lab electronics—housing 8 LIS3MDL magnetometer strips (80 sensors), 8 spring-loaded dry sEMG probes with skin windows, dual-battery BMS bay, CAN-FD Main Board, 3 IMUs, and wrist coupling to FUM Hand v3.',
    images: [
      {
        src: 'images/emk-socket-cad.jpg',
        caption: 'Exploded CAD integration: 3D-printed shell integrating lab Strips 1–8, EMG 1–8 (BIOMEC), Main Board + IMU500, EMG-BUS & BMS',
      },
      {
        src: 'images/emk-socket-photos.jpg',
        caption: 'Assembled EMK socket: internal skin-contact probes, closed shell, and integration with FUM Hand v3 (lab prosthetic hand)',
      },
      {
        src: 'images/socket-fabrication.jpg',
        caption: 'Fabrication pipeline: (a) clinical mold marking, (b) EMG probe placement, (c) 3D-scanned outer chassis CAD, (d) integrated prototype',
      },
      {
        src: 'images/socket-evolution.jpg',
        caption: 'Design evolution: (a) early FUM Robotics Lab CAD, (b–c) unbuilt v2 high-bulk concept, (d) initial 3D-printed socket ergonomic test',
      },
    ],
    specs: ['3D-Scanned Socket CAD', '80x LIS3MDL (Lab Strips)', '8x BIOMEC Dry sEMG', 'Integrated FUM Hand v3'],
    skills: ['SolidWorks', '3D Printing', 'Python', 'CAN-FD Host Telemetry', 'Control Systems'],
  },
  {
    id: 'myoarmband',
    title: 'BIOMEC Spring-Loaded sEMG Probe Housings & MyoArmband',
    category: 'Wearable Hardware',
    roleBadge: 'Personal Mechanical Design (BIOMEC Generation)',
    ownershipNote:
      'My Contribution: custom BIOMEC spring-loaded modular probe enclosure & adjustable elastic strap (Thesis Appendix A.1 & A.5). Note on multi-generation comparison figure: (a) FUM BIONICS is prior lab dry-electrode baseline; (b) BIOMEC is the final enclosure designed for this thesis; (c) INTEGROM is a separate 3-finger hand side project outside thesis scope.',
    period: '2024 – 2025 · Graduate Research Hardware',
    summary:
      'Modular 8-channel wearable dry sEMG armband with internal elastic cable routing and custom BIOMEC spring-loaded electrode enclosures engineered to suppress dynamic skin-lift motion artifacts during isolated tabletop and comparative benchmarks.',
    images: [
      {
        src: 'images/myoarmband-build.jpg',
        caption: 'BIOMEC elastic armband CAD assembly, internal elastic strap channel & independent forearm deployment',
      },
      {
        src: 'images/emg-probes.jpg',
        caption: 'Probe comparison (Thesis Fig. A-3): (a) Legacy FUM BIONICS baseline, (b) Custom BIOMEC enclosure used in thesis, (c) Unrelated INTEGROM 3-finger side project',
      },
    ],
    specs: ['BIOMEC Enclosure Design', 'Spring-Loaded Dry Contacts', 'Elastic Strap Routing', 'Benchtop & Socket Modularity'],
    skills: ['SolidWorks', '3D Printing', 'Signal Processing'],
  },
  {
    id: 'magnetic-emulator',
    title: 'Patient-Specific 3-Tag Muscle Movement Emulator',
    category: 'Mechatronics · Team Build',
    roleBadge: 'Co-Author (3rd) · FUMCARE Team Project',
    ownershipNote:
      'Team Attribution: Mechanical testbed designed by Babak Sarani (1st Author, ICROM/ICIS); EE architecture, STM32 firmware & real-time KMG-R2 pipeline led by Mohammad-R Gholami-Z (1st Author, IEEE Sensors); custom PCBs designed by Mr. Gh. Jafari (acknowledged in ICROM ’24); Hojjat Hosseini (3rd Author): CAD refinement, MATLAB GUI testing & experimental evaluation.',
    period: '2024 – 2026 · FUMCARE Lab',
    summary:
      'Team-built 3-axis NEMA-23 / Leadshine M542 / Arduino Mega2560 wire-pulley testbed replaying fluoroscopy-derived tendon trajectories of 3 NdFeB magnets inside a 40-magnetometer CAN-FD cube for static, dynamic, LPE, and embedded benchmarks.',
    images: [
      {
        src: 'images/emulator-cad.jpg',
        caption: 'Team SolidWorks assembly of the 3-motor pulley testbed and sensor cube (mechanical lead: B. Sarani)',
      },
      {
        src: 'images/emulator-proto.jpg',
        caption: 'Physical aluminum & acrylic emulator prototype with 4x 10-sensor magnetometer boards (PCBs by Gh. Jafari)',
      },
      {
        src: 'images/emulator-wiring.jpg',
        caption: 'System communication architecture: PCAN-PCIe FD CAN-FD loop & Arduino Mega2560 stepper control (EE lead: M.-R. Gholami-Z)',
      },
    ],
    specs: ['Team Project (3rd Author)', '<0.5% Signal SD (50 Trials)', '3x NEMA-23 + Arduino Mega2560', '40x LIS3MDL CAN-FD Cube'],
    skills: ['SolidWorks', 'Arduino', 'MATLAB', '3D Printing'],
  },
  {
    id: 'daq-suite',
    title: 'Bio-Data Acquisition Suite & 3D Virtual Hand GUI (Python)',
    category: 'Software & Signal',
    roleBadge: 'Sole Developer (M.Sc. Thesis Software)',
    ownershipNote:
      'Personal Software Contribution: designed and built the entire multi-threaded Python acquisition & visualization GUI (ITHENOA) from scratch over lab hardware communication protocols (Thesis Table 1-1).',
    period: '2024 – 2026 · Python & Causal Pipeline',
    summary:
      'Multi-threaded Python platform synchronizing wired host CAN-FD KMG/sEMG streams, Wi-Fi UDP arm IMU, and video with SHA-256 archival, 3D magnetometer ellipsoid calibration, causal HDF5 windowing, and live 3D virtual hand visualization.',
    images: [
      {
        src: 'images/python-daq-gui.jpg',
        caption: 'Bio-Data Acquisition Suite (ITHENOA): live 8-ch sEMG + 3D virtual hand + 3-axis magnetometer ellipsoid calibration',
      },
      {
        src: 'images/hardware-arch.jpg',
        caption: 'End-to-end distributed acquisition topology bridging Main Board CAN-FD (1 Mbps) and Wi-Fi UDP IMU3 to the Python Host Suite',
      },
      {
        src: 'images/forearm-concept.jpg',
        caption: 'Anatomical acquisition concept: 3 prior implanted magnets (FDP, FCR, FDS) sensed by surface LIS3MDL arrays & BIOMEC sEMG',
      },
    ],
    specs: ['Multi-Threaded Python', 'Host CAN-FD + Wi-Fi UDP', 'SHA-256 Raw Archival', '3D Ellipsoid Calibration'],
    skills: ['Python', 'Signal Processing', 'CAN-FD Host Telemetry', 'PyTorch', 'Machine/Deep Learning'],
  },
  {
    id: 'pipe-crawler',
    title: 'Miniature Endoscopy-Oriented Pipe Crawling Robot (B.Sc. Thesis)',
    category: 'Robotics · B.Sc. Thesis',
    roleBadge: 'B.Sc. Thesis (with S. Akef Golmakan)',
    ownershipNote:
      'Joint B.Sc. Thesis by Hojjat Hosseini & Sina Akef Golmakan, supervised by Dr. Abbas Ehsani Seresht at Hakim Sabzevari University (Sep 2022).',
    period: '2021 – 2022 · Hakim Sabzevari University',
    summary:
      'Designed and fabricated compact tubular crawling robots aimed at active capsule-endoscopy locomotion. Compared an ERM vibration-leg capsule (30 × 13 mm) against 4 single-motor worm-gear + timing-belt crawler generations (SLA resin housing 48.5 × 21 mm, ZGA12 geared DC motor). The winning 4-start Pitch-8 Teflon worm + Pitch-2 belt prototype achieved 13.6 s over 30 cm at 12V (4.56× faster than Pitch-2 single-start) and navigated horizontal, vertical, and 90° curved tubes.',
    images: [],
    blueprintType: 'pipe-crawler',
    specs: [
      '48.5 × 21 mm Resin Body · ZGA12 Motor',
      '4-Start Pitch-8 Worm + Pitch-2 Belt',
      '13.6 s / 30 cm @ 12V (4.56× Speedup)',
      '47/60 Top Score · Vertical & 90° Bends',
    ],
    skills: ['SolidWorks', '3D Printing', 'Robotics'],
  },
  {
    id: '2d-plotter',
    title: 'Arduino-Controlled 2D CNC Plotter',
    category: 'Mechatronics',
    roleBadge: 'Solo Coursework Build',
    ownershipNote: 'Managed complete mechanical design, Arduino stepper firmware, kinematics calibration, and assembly.',
    period: 'Undergraduate Course Project',
    summary:
      'Executed the end-to-end engineering lifecycle from mechanical gantry kinematics and CAD design to embedded Arduino stepper motion control and physical fabrication.',
    images: [],
    blueprintType: '2d-plotter',
    specs: ['End-to-End Lifecycle', 'Arduino Motion Control', 'Cartesian Gantry Frame'],
    skills: ['Arduino', 'SolidWorks', 'Control Systems'],
  },
  {
    id: 'hospital-bim',
    title: 'Hospital BIM & MEP Modeling — Shahid Beheshti Children’s Hospital',
    category: 'BIM / Industrial CAD',
    roleBadge: 'MEP BIM Engineer',
    ownershipNote: '3D BIM/MEP systems modeling and interdisciplinary coordination in Autodesk Revit for hospital project in Qom.',
    period: 'Engineering Project · Qom',
    summary:
      'Executed detailed 3D Building Information Modeling (BIM) in Autodesk Revit covering Mechanical, Electrical, and Plumbing (MEP) systems coordination for Shahid Beheshti Children’s Hospital of Qom.',
    images: [],
    blueprintType: 'hospital-bim',
    specs: ['Autodesk Revit BIM', 'HVAC / Mechanical', 'Electrical & Plumbing (MEP)'],
    skills: ['Autodesk Revit', 'CAD Design'],
  },
];

export const timeline = [
  {
    period: 'Sep 2023 – Present',
    type: 'Experience',
    title: 'AI & Mechatronics Researcher (M.Sc.)',
    org: 'FUMCARE Lab — Ferdowsi University of Mashhad',
    orgUrl: '',
    location: 'Mashhad, Iran',
    details:
      'Led prosthetic socket CAD/ergonomics, BIOMEC probe housings, multi-threaded Python CAN-FD DAQ, longitudinal D1–D4 experimental design, Taguchi DoE sensor reduction, and Explainable AI (SOMFNN/SODFNN) modeling alongside multidisciplinary lab teammates.',
  },
  {
    period: '2024',
    type: 'Award',
    title: '1st Place — Iraj Yazdanbakhsh Technology Award',
    org: 'Manopart Co.',
    orgUrl: '',
    location: 'Iran',
    details:
      'Honored with the "Design and Development Team for an Integrated Prosthetic Hand with Voluntary Control" recognizing top university technological innovations.',
  },
  {
    period: 'Sep 2022 – Fall 2026',
    type: 'Education',
    title: 'M.Sc. in Mechanical Engineering (Applied Design)',
    org: 'Ferdowsi University of Mashhad (FUM)',
    orgUrl: '',
    location: 'Mashhad, Iran · GPA: 3.61',
    details:
      'Thesis: Explainable Gesture/Force Learning Recognition of Magnet-Based Prosthetic Hands. Focus: Artificial Intelligence, Robotics, CAD, Control Systems, and Machine Learning.',
  },
  {
    period: 'Jul 2022 – Aug 2022',
    type: 'Experience',
    title: 'Mechanical Engineering Intern',
    org: 'HSU Incubator',
    orgUrl: '',
    location: 'Sabzevar, Iran',
    details:
      'Full product-development cycle fabrication of a DNA extraction device—from CAD modeling to sheet metal work and electrical wiring.',
  },
  {
    period: 'Sep 2018 – Sep 2022',
    type: 'Education',
    title: 'B.Sc. in Mechanical Engineering',
    org: 'Hakim Sabzevari University (HSU)',
    orgUrl: '',
    location: 'Sabzevar, Iran · GPA: 3.58',
    details:
      'Thesis: Development of Crawling Robots (توسعه ربات‌های خزنده) — co-authored with Sina Akef Golmakan, supervised by Dr. Abbas Ehsani Seresht. Engineered 5 capsule/worm-gear timing-belt crawler concepts; winning 4-start Pitch-8 worm + Pitch-2 belt crawler reached 13.6 s / 30 cm at 12V and traversed vertical & 90° bends.',
  },
  {
    period: 'Jul 2021 – Aug 2021',
    type: 'Experience',
    title: 'Mechanical Engineering Intern',
    org: 'Saliar Sanat Pars Company',
    orgUrl: 'https://saliar.com/',
    location: 'Mashhad, Iran',
    details:
      'Hands-on industrial manufacturing for truck-mounted cranes, gaining practical skills in welding, grinding, tapping, lathe operation, and drilling.',
  },
];

export const skillGroups = [
  {
    group: 'AI, Signal Processing & XAI',
    color: 'sky',
    items: [
      { name: 'Python', level: 'High' },
      { name: 'PyTorch', level: 'High' },
      { name: 'Machine/Deep Learning', level: 'High' },
      { name: 'MATLAB', level: 'High' },
      { name: 'Explainable AI (XAI)', level: 'High' },
      { name: 'Fuzzy Neural Networks', level: 'High' },
      { name: 'Signal Processing', level: 'High' },
      { name: 'Taguchi DoE', level: 'High' },
      { name: 'XGBoost', level: 'High' },
    ],
  },
  {
    group: 'Host Telemetry, Control & Prototyping',
    color: 'emerald',
    items: [
      { name: 'Arduino', level: 'High' },
      { name: 'CAN-FD Host Telemetry', level: 'High' },
      { name: 'Control Systems', level: 'High' },
      { name: 'IMU / Sensor Fusion', level: 'High' },
      { name: 'Hardware Optimization', level: 'High' },
      { name: 'C++', level: 'Med' },
      { name: 'Proteus', level: 'Low' },
      { name: 'Fortran / Java', level: 'Med/Low' },
    ],
  },
  {
    group: 'Mechanical Design, CAD & Fabrication',
    color: 'amber',
    items: [
      { name: 'SolidWorks', level: 'High' },
      { name: 'CAD Design', level: 'High' },
      { name: '3D Printing', level: 'High' },
      { name: 'Robotics', level: 'High' },
      { name: 'CATIA', level: 'Med' },
      { name: 'ADAMS', level: 'Med' },
      { name: 'Ansys', level: 'Med' },
      { name: 'Autodesk Revit', level: 'Med' },
      { name: 'Welding & Machining', level: 'High' },
    ],
  },
];

export const bscThesisMeta = {
  title: 'Development of Crawling Robots for Tubular & Endoscopy-Oriented Locomotion',
  persianTitle: 'توسعه ربات‌های خزنده',
  degree: 'B.Sc. in Mechanical Engineering',
  institution: 'Hakim Sabzevari University (HSU)',
  date: 'September 2022 (Shahrivar 1401)',
  coAuthor: 'Sina Akef Golmakan',
  supervisor: 'Dr. Abbas Ehsani Seresht',
  gpa: '3.58 / 4.00',
  summary:
    'Designed, fabricated, and benchmarked miniature crawling mechanisms to overcome passive locomotion limits in capsule endoscopy. Evaluated an ERM coin-vibration capsule (30 × 13 mm) with wire-retracted legs against four single-motor worm-gear + timing-belt crawler generations (SLA resin housing 48.5 × 21 mm, ZGA12 50/80 rpm geared DC motor). Transitioning from a single-start ISO Pitch-2 steel worm to a custom 4-start Pitch-8 Teflon worm paired with a Pitch-2 timing belt boosted 30 cm traversal speed by 4.56× (from 62.0 s down to 13.6 s at 12V) while successfully climbing vertical pipes and 90° bends.',
  speedBenchmarks: [
    {
      label: 'Prototype 1 · Pitch-2 Belt + Pitch-2 Worm (1-Start)',
      timeSec: 62.0,
      display: '1:02.0 (62.0 s)',
      note: 'Baseline @ 12V, 30 cm × Ø3.5 cm pipe',
    },
    {
      label: 'Prototype 3 · Pitch-3 Belt + Pitch-6 Worm (2-Start)',
      timeSec: 16.6,
      display: '0:16.6 (16.6 s)',
      note: '3.73× faster, but oversized 14 cm belt loop',
    },
    {
      label: 'Prototype 4 (Winner) · Pitch-2 Belt + Pitch-8 Worm (4-Start)',
      timeSec: 13.6,
      display: '0:13.6 (13.6 s)',
      note: '4.56× faster · Compact 48.5 × 21 mm body · Vertical & 90° bends',
      winner: true,
    },
  ],
  designMatrix: [
    { name: 'ERM Vibration-Leg Capsule (30 × 13 mm)', cost: 9, simplicity: 3, speed: 1, maneuver: 3, efficiency: 1, conditions: 2, total: 19 },
    { name: 'Worm-Gear + Pitch-2 Belt (1-Start)', cost: 5, simplicity: 8, speed: 3, maneuver: 9, efficiency: 8, conditions: 7, total: 40 },
    { name: 'Worm-Gear + Pitch-8 Belt (1-Start)', cost: 3, simplicity: 5, speed: 6, maneuver: 2, efficiency: 1, conditions: 6, total: 23 },
    { name: 'Worm-Gear + Pitch-3 Belt + Pitch-6 (2-Start)', cost: 6, simplicity: 7, speed: 8, maneuver: 6, efficiency: 6, conditions: 7, total: 34 },
    { name: 'Worm-Gear + Pitch-2 Belt + Pitch-8 (4-Start)', cost: 5, simplicity: 7, speed: 10, maneuver: 9, efficiency: 9, conditions: 7, total: 47, winner: true },
  ],
  videos: [
    { label: 'Appendix 1 · Voltage Sweep (6V–12V, 20 cm)', url: 'https://uupload.ir/view/1_zaxa.mp4' },
    { label: 'Appendix 2 · Vertical & 90° Curved Pipe Test', url: 'https://uupload.ir/view/2_qid3.mp4' },
    { label: 'Appendix 3 · 30 cm Speed Comparison (12V)', url: 'https://uupload.ir/view/3_iqdb.mp4' },
  ],
};
