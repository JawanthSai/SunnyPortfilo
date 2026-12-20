export interface Project {
  id: string;
  title: string;
  category: 'AI & Security' | 'IoT Security' | 'Machine Learning';
  summary: string;
  details: string[];
  tags: string[];
  photoPath: string;
  photoHint: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
  photoPath: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface SkillGroup {
  title: string;
  icon: 'shield' | 'brain' | 'code' | 'wrench' | 'users';
  items: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export const profile = {
  fullName: 'Sankarayougi Srivastewar',
  shortBrand: 'SRIVASTESWAR',
  role: 'Cybersecurity Engineer · AI Security Agents · OSINT Specialist',
  location: 'Kadapa, Andhra Pradesh',
  phone: '+91 7032219430',
  phoneHref: 'tel:+917032219430',
  linkedin: 'https://linkedin.com/in/sankarayougi-srivastewar-603974266',
  linkedinLabel: 'linkedin.com/in/sankarayougi-srivastewar',
  profilePhotoPath: '/photos/profile.jpg',
  summary:
    'Results-driven Cybersecurity professional and recent B.Tech. graduate with hands-on experience in AI-powered security agent development, penetration testing, and OSINT investigation. Adept at integrating Large Language Models (LLMs) with offensive security techniques to build intelligent, automated security solutions.',
};

export const stats = [
  { value: '6 mos', label: 'NEGD / MeitY Internship' },
  { value: '8.09', label: 'B.Tech. CGPA (Cybersecurity)' },
  { value: '5+', label: 'Security, AI & IoT Projects' },
  { value: '1st', label: 'IBM Technical Symposium' },
];

export const experiences: ExperienceItem[] = [
  {
    role: 'Cybersecurity Intern',
    organization: 'National E-Governance Division (NEGD), MeitY',
    period: 'Jan 2025 – Jun 2025',
    location: 'Ministry of Electronics and Information Technology',
    photoPath: '/photos/experience-negd.jpg',
    bullets: [
      'Designed and developed AI-powered security agents tailored for penetration testers, streamlining vulnerability assessment and exploit workflow automation.',
      'Built intelligent agents for OSINT (Open Source Intelligence) investigations, enabling efficient data gathering, threat profiling, and digital footprint analysis.',
      'Leveraged Large Language Models (LLMs) to enhance the reasoning and decision-making capabilities of security agents in real-world cybersecurity scenarios.',
      'Applied hands-on offensive security techniques and integrated them with AI-driven tooling to support red team and penetration testing operations.',
      'Contributed to national-level e-governance security initiatives under the Ministry of Electronics and Information Technology (MeitY).',
    ],
    tags: ['AI Security Agents', 'Penetration Testing', 'OSINT', 'LLMs', 'LangChain', 'Red Teaming'],
  },
];

export const projects: Project[] = [
  {
    id: 'ai-security-agents',
    title: 'AI-Powered Security Agents for Penetration Testing & OSINT',
    category: 'AI & Security',
    summary:
      'Developed intelligent LLM-driven security agents to assist pentesters with automated vulnerability discovery and OSINT data aggregation.',
    details: [
      'Integrated offensive security techniques with AI reasoning to build end-to-end security automation pipelines.',
      'Streamlined reconnaissance, threat profiling, and digital footprint analysis using LLM orchestration.',
      'Built modular workflows tailored for red team and penetration testing operations.',
    ],
    tags: ['LLMs', 'LangChain', 'OSINT', 'Penetration Testing', 'Python'],
    photoPath: '/photos/project-1.jpg',
    photoHint: 'project-1.jpg',
  },
  {
    id: 'brain-tumor-cnn',
    title: 'Brain Tumor Detection using Convolutional Neural Networks',
    category: 'Machine Learning',
    summary:
      'Proposed and implemented a deep learning algorithm for segmentation and detection of brain tumors from 2D MRI images using CNN architecture.',
    details: [
      'Designed a Convolutional Neural Network pipeline for medical image preprocessing and feature extraction.',
      'Achieved high segmentation accuracy on 2D MRI medical imaging datasets.',
      'Demonstrated practical application of deep learning to healthcare diagnostics.',
    ],
    tags: ['Deep Learning', 'CNN', 'Python', 'Medical Imaging'],
    photoPath: '/photos/project-2.jpg',
    photoHint: 'project-2.jpg',
  },
  {
    id: 'iot-security',
    title: 'IoT Security — Attack Analysis & Countermeasures',
    category: 'IoT Security',
    summary:
      'Conducted a comprehensive vulnerability study on IoT devices, demonstrated common attack vectors, and implemented hardening countermeasures.',
    details: [
      'Audited common attack surfaces across connected IoT devices and network protocols.',
      'Demonstrated exploitation scenarios in a controlled lab environment.',
      'Implemented security hardening and countermeasures to mitigate cyber threats.',
    ],
    tags: ['IoT Security', 'Network Security', 'Vulnerability Assessment', 'Ethical Hacking'],
    photoPath: '/photos/project-3.jpg',
    photoHint: 'project-3.jpg',
  },
  {
    id: 'accident-prevention-iot',
    title: 'Accident Prevention System using Ultrasonic Sensors (IoT)',
    category: 'IoT Security',
    summary:
      'Designed and built a real-time IoT accident prevention system using ultrasonic sensors to detect proximity hazards and trigger automated safety responses.',
    details: [
      'Engineered continuous distance monitoring using ultrasonic sensor hardware.',
      'Implemented automated alert and safety response triggers for proximity hazards.',
      'Focused on reliable real-time feedback for vehicular safety use cases.',
    ],
    tags: ['IoT', 'Ultrasonic Sensors', 'Embedded Systems', 'Real-Time'],
    photoPath: '/photos/project-4.jpg',
    photoHint: 'project-4.jpg',
  },
  {
    id: 'global-warming-ml',
    title: 'Global Warming Analysis using Machine Learning',
    category: 'Machine Learning',
    summary:
      'Analysed global warming trends using ML models and built a real-time monitoring website to visualise environmental data and forecast climate impact.',
    details: [
      'Processed historical climate datasets and trained ML forecasting models.',
      'Built an interactive monitoring website to visualise temperature and emission trends.',
      'Presented actionable insights on projected environmental impact.',
    ],
    tags: ['Machine Learning', 'Data Visualisation', 'HTML', 'CSS', 'Python'],
    photoPath: '/photos/project-5.jpg',
    photoHint: 'project-5.jpg',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Cybersecurity',
    icon: 'shield',
    items: [
      'Penetration Testing',
      'OSINT Investigation',
      'Vulnerability Assessment',
      'Network Security',
      'IoT Security',
      'Ethical Hacking',
    ],
  },
  {
    title: 'AI / LLMs',
    icon: 'brain',
    items: [
      'AI Security Agent Development',
      'Large Language Models (LLMs)',
      'Deep Learning',
      'Neural Networks',
      'Machine Learning',
    ],
  },
  {
    title: 'Programming',
    icon: 'code',
    items: ['Python', 'Java', 'HTML', 'CSS', 'SQL'],
  },
  {
    title: 'Tools & Frameworks',
    icon: 'wrench',
    items: ['LangChain', 'Metasploit', 'Nmap', 'Burp Suite (basics)', 'IoT Security Tools'],
  },
  {
    title: 'Soft Skills',
    icon: 'users',
    items: [
      'Communication',
      'Presentation',
      'Problem Solving',
      'Team Collaboration',
      'Analytical Thinking',
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'B.Tech. in Computer Science (Cybersecurity)',
    institution: 'Kalasalingam University of Research and Education',
    period: '2021 – 2025',
    score: 'CGPA: 8.09',
  },
  {
    degree: 'Senior Secondary (MPC)',
    institution: 'Amaravathi College',
    period: '2019 – 2021',
    score: 'CGPA: 10.0',
  },
  {
    degree: 'Secondary / High School',
    institution: 'Narayana Group of Schools',
    period: '2009 – 2019',
    score: 'CGPA: 10.0',
  },
];

export const certifications: CertificationItem[] = [
  { name: 'Google Cybersecurity Professional Certificate', issuer: 'Google' },
  { name: 'Cisco Essentials of Cybersecurity', issuer: 'Cisco Networking Academy' },
  { name: 'IBM Internship Certificate', issuer: 'Verzeo IBM Program' },
  { name: 'Rinex Virtual Internship Certificate', issuer: 'Rinex' },
];

export const achievements = [
  { title: 'First Prize — Paper Presentation', detail: 'IBM Technical Symposium' },
  { title: 'Second Prize — Mini Project Competition', detail: 'IBM Technical Symposium' },
  { title: 'Participant', detail: '24-Hour National Hackathon' },
];
