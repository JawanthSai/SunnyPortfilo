export const profile = {
  fullName: 'Sankarayougi Srivastewar',
  firstInitial: 'S',
  role: 'Cybersecurity & AI Engineer',
  location: 'Kadapa, India',
  phone: '+91 7032219430',
  phoneLine1: '+91 70322',
  phoneLine2: '19430',
  phoneHref: 'tel:+917032219430',
  linkedin: 'https://linkedin.com/in/sankarayougi-srivastewar-603974266',
  linkedinLabel: 'linkedin.com/in/sankarayougi-srivastewar',
  profilePhotoPath: '/photos/profile.jpg',
  shortBioPrefix: 'I build ',
  shortBioItalic1: 'AI-powered security agents',
  shortBioMid: ' and ',
  shortBioItalic2: 'resilient offensive tooling',
  shortBioEnd: '.',
  summary:
    'Results-driven Cybersecurity professional and recent B.Tech. graduate with hands-on experience in AI-powered security agent development, penetration testing, and OSINT investigation. Adept at integrating Large Language Models (LLMs) with offensive security techniques to build intelligent, automated security solutions.',
  aboutParagraphs: [
    'Results-driven Cybersecurity professional and recent B.Tech. graduate in Computer Science (Cybersecurity) from Kalasalingam University of Research and Education with a CGPA of 8.21.',
    'During my internship at the National E-Governance Division (NEGD), Ministry of Electronics and Information Technology (MeitY), I designed and built AI-powered security agents tailored for penetration testers and OSINT investigations.',
    'I enjoy combining offensive security fundamentals with modern Large Language Models (LLMs) to automate reconnaissance, vulnerability assessment, and threat profiling workflows.',
  ],
  focusAreas: [
    'AI-powered penetration testing & OSINT agent automation',
    'Vulnerability assessment, network & IoT device hardening',
    'Integrating LLMs with LangChain into red team pipelines',
    'Applied deep learning & machine learning for real-world impact',
  ],
};

export const workTabs = [
  {
    id: 'negd',
    index: '01',
    acronym: 'NEGD',
    shortName: 'MeitY · India',
    period: 'JAN 2025 – JUN 2025',
    location: 'NEW DELHI, IN',
    kpiValue: '6',
    kpiLabel: 'MONTHS IN GOVT. CYBERSEC',
    role: 'Cybersecurity Intern',
    organization: 'National E-Governance Division (NEGD), MeitY',
    photoPath: '/photos/experience-negd.jpg',
    bullets: [
      'Designed and developed AI-powered security agents tailored for penetration testers, streamlining vulnerability assessment and exploit workflow automation.',
      'Built intelligent agents for OSINT (Open Source Intelligence) investigations, enabling efficient data gathering, threat profiling, and digital footprint analysis.',
      'Leveraged Large Language Models (LLMs) to enhance the reasoning and decision-making capabilities of security agents in real-world cybersecurity scenarios.',
      'Applied hands-on offensive security techniques and integrated them with AI-driven tooling to support red team and penetration testing operations.',
      'Contributed to national-level e-governance security initiatives under the Ministry of Electronics and Information Technology (MeitY).',
    ],
    stack: 'Python, LLMs, LangChain, Penetration Testing, OSINT, Red Teaming',
    overview:
      'Worked under the Ministry of Electronics and Information Technology (MeitY) on national-level e-governance security initiatives, pairing offensive cybersecurity methodologies with LLM-orchestrated agent automation.',
  },
  {
    id: 'edu',
    index: '02',
    acronym: 'EDU',
    shortName: 'Kalasalingam Univ.',
    period: '2021 – 2025',
    location: 'TAMIL NADU / AP, IN',
    kpiValue: '8.21',
    kpiLabel: 'B.TECH. CGPA (CYBERSEC)',
    role: 'B.Tech. in Computer Science (Cybersecurity)',
    organization: 'Kalasalingam University of Research and Education',
    photoPath: null,
    bullets: [
      'B.Tech. in Computer Science (Cybersecurity) · Kalasalingam University (2021 – 2025) · CGPA: 8.21',
      'Senior Secondary (MPC) · Amaravathi College (2019 – 2021) · CGPA: 10.0',
      'Secondary / High School · Narayana Group of Schools (2009 – 2019) · CGPA: 10.0',
    ],
    stack: 'Cybersecurity, Network Security, IoT Security, AI/ML, Python, Java, SQL',
    overview:
      'Strong academic foundation spanning computer science, ethical hacking, network security, machine learning, and software engineering with consistent top performance across secondary and undergraduate studies.',
  },
  {
    id: 'certs',
    index: '03',
    acronym: 'CERTS',
    shortName: 'Google · Cisco · IBM',
    period: '2023 – 2025',
    location: 'VERIFIED CREDENTIALS',
    kpiValue: '1st',
    kpiLabel: 'IBM SYMPOSIUM PRIZE',
    role: 'Certifications & Achievements',
    organization: 'Industry Credentials & Technical Honors',
    photoPath: null,
    bullets: [
      'Google Cybersecurity Professional Certificate — Google',
      'Cisco Essentials of Cybersecurity — Cisco Networking Academy',
      'IBM Internship Certificate — Verzeo IBM Program',
      'Rinex Virtual Internship Certificate — Rinex',
      'First Prize — Paper Presentation, IBM Technical Symposium',
      'Second Prize — Mini Project Competition, IBM Technical Symposium',
      'Participant — 24-Hour National Hackathon',
    ],
    stack: 'Metasploit, Nmap, Burp Suite (basics), LangChain, IoT Security Tools',
    overview:
      'Validated cybersecurity expertise through globally recognized certificates from Google, Cisco, and IBM, alongside competitive recognition in technical paper presentations and national hackathons.',
  },
];

export const projects = [
  {
    id: 'ai-security-agents',
    index: '01',
    shortTitle: 'AI SECURITY AGENTS',
    category: 'AI & Security',
    title: 'AI-Powered Security Agents for Penetration Testing & OSINT',
    summary:
      'Developed intelligent LLM-driven security agents to assist pentesters with automated vulnerability discovery and OSINT data aggregation. Integrated offensive security techniques with AI reasoning to build end-to-end security automation pipelines.',
    details: [
      'Integrated offensive security techniques with AI reasoning to build end-to-end security automation pipelines.',
      'Streamlined reconnaissance, threat profiling, and digital footprint analysis using LLM orchestration.',
      'Built modular workflows tailored for red team and penetration testing operations.',
    ],
    kpis: [
      { value: 'LLM', label: 'REASONING CORE' },
      { value: 'OSINT', label: 'AUTO RECON' },
      { value: 'E2E', label: 'SEC PIPELINE' },
    ],
    tags: ['PYTHON', 'LANGCHAIN', 'LLMS', 'OSINT', 'PENTESTING'],
    photoPath: '/photos/project-1.jpg',
  },
  {
    id: 'brain-tumor-cnn',
    index: '02',
    shortTitle: 'BRAIN TUMOR CNN',
    category: 'Machine Learning',
    title: 'Brain Tumor Detection using Convolutional Neural Networks',
    summary:
      'Proposed and implemented a deep learning-based algorithm for the segmentation and detection of brain tumors from 2D MRI images using CNN architecture, achieving high segmentation accuracy on medical imaging datasets.',
    details: [
      'Designed a Convolutional Neural Network pipeline for medical image preprocessing and feature extraction.',
      'Achieved high segmentation accuracy on 2D MRI medical imaging datasets.',
      'Demonstrated practical application of deep learning to healthcare diagnostics.',
    ],
    kpis: [
      { value: '2D', label: 'MRI INPUT' },
      { value: 'CNN', label: 'ARCHITECTURE' },
      { value: 'HIGH', label: 'SEG ACCURACY' },
    ],
    tags: ['PYTHON', 'DEEP LEARNING', 'CNN', 'NEURAL NETS'],
    photoPath: '/photos/project-2.jpg',
  },
  {
    id: 'iot-security',
    index: '03',
    shortTitle: 'IOT SECURITY',
    category: 'IoT Security',
    title: 'IoT Security — Attack Analysis & Countermeasures',
    summary:
      'Conducted a comprehensive study on vulnerabilities in IoT devices, demonstrated common attack vectors, and implemented countermeasures to harden device security against cyber threats.',
    details: [
      'Audited common attack surfaces across connected IoT devices and network protocols.',
      'Demonstrated exploitation scenarios in a controlled lab environment.',
      'Implemented security hardening and countermeasures to mitigate cyber threats.',
    ],
    kpis: [
      { value: 'VULN', label: 'AUDIT LAB' },
      { value: 'HARD', label: 'COUNTERMEASURES' },
      { value: 'IOT', label: 'DEVICE SEC' },
    ],
    tags: ['IOT SECURITY', 'NETWORK SEC', 'ETHICAL HACKING', 'NMAP'],
    photoPath: '/photos/project-3.jpg',
  },
  {
    id: 'accident-prevention-iot',
    index: '04',
    shortTitle: 'ACCIDENT PREVENTION',
    category: 'IoT Security',
    title: 'Accident Prevention System using Ultrasonic Sensors (IoT)',
    summary:
      'Designed and built an IoT-based real-time accident prevention system leveraging ultrasonic sensors to detect proximity hazards and trigger automated safety responses.',
    details: [
      'Engineered continuous distance monitoring using ultrasonic sensor hardware.',
      'Implemented automated alert and safety response triggers for proximity hazards.',
      'Focused on reliable real-time feedback for vehicular safety use cases.',
    ],
    kpis: [
      { value: 'RT', label: 'REAL-TIME' },
      { value: 'IOT', label: 'ULTRASONIC' },
      { value: 'AUTO', label: 'SAFETY ALERT' },
    ],
    tags: ['IOT', 'ULTRASONIC SENSORS', 'EMBEDDED', 'AUTOMATION'],
    photoPath: '/photos/project-4.jpg',
  },
  {
    id: 'global-warming-ml',
    index: '05',
    shortTitle: 'GLOBAL WARMING ML',
    category: 'Machine Learning',
    title: 'Global Warming Analysis using Machine Learning',
    summary:
      'Analysed global warming trends using ML models and built a real-time monitoring website to visualise environmental data and forecast climate impact.',
    details: [
      'Processed historical climate datasets and trained ML forecasting models.',
      'Built an interactive monitoring website to visualise temperature and emission trends.',
      'Presented actionable insights on projected environmental impact.',
    ],
    kpis: [
      { value: 'ML', label: 'FORECASTING' },
      { value: 'WEB', label: 'LIVE MONITOR' },
      { value: 'DATA', label: 'CLIMATE VIZ' },
    ],
    tags: ['MACHINE LEARNING', 'PYTHON', 'HTML', 'CSS', 'SQL'],
    photoPath: '/photos/project-5.jpg',
  },
];

export const skillGroups = [
  {
    title: 'Cybersecurity',
    items: 'Penetration Testing · OSINT · Vulnerability Assessment · Network & IoT Security · Ethical Hacking',
  },
  {
    title: 'AI / LLMs',
    items: 'AI Security Agents · Large Language Models · Deep Learning · Neural Networks · Machine Learning',
  },
  {
    title: 'Engineering & Tools',
    items: 'Python · Java · HTML · CSS · SQL · LangChain · Metasploit · Nmap · Burp Suite (basics)',
  },
];
