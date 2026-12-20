export const profile = {
  greeting: "HELLO, I'M",
  name: 'YOUR NAME', // Replace with your full name
  headline: 'Building Intelligent Experiences Through Code & Creativity.',
  subheadline:
    "I'm a developer passionate about Artificial Intelligence, Machine Learning, and building modern applications that solve real-world problems.",
  aboutIntro:
    'I focus on designing and engineering intelligent software systems that bridge machine learning research with crisp, responsive user interfaces.',
  interests:
    'Artificial Intelligence, Deep Learning, Computer Vision, Full-Stack Web Applications, and Intelligent Automation.',
  mindset:
    'Build with curiosity, validate with data, and craft interfaces that feel effortless to use.',
  educationSummary: 'Add your degree, university, and graduation year here.',
  email: 'your.email@example.com', // Replace with your real email
  linkedin: 'https://linkedin.com/in/your-profile', // Replace with your LinkedIn URL
  github: 'https://github.com/your-username', // Replace with your GitHub URL
  profilePhoto: '/photos/profile.jpg',
};

export const skillCategories = [
  {
    id: 'programming',
    label: 'Programming',
    icon: 'code',
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: 'layout',
    skills: ['React.js', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: 'server',
    skills: ['Node.js', 'FastAPI', 'REST APIs'],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    icon: 'brain',
    skills: ['TensorFlow', 'Keras', 'PyTorch', 'OpenCV', 'YOLO'],
  },
  {
    id: 'data',
    label: 'Data & Visualization',
    icon: 'chart',
    skills: ['Pandas', 'NumPy', 'Power BI', 'Tableau'],
  },
  {
    id: 'tools',
    label: 'Tools',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'MySQL', 'PostgreSQL'],
  },
];

export const projects = [
  {
    id: 'dental-caries-cnn',
    title: 'Dental Caries Detection using CNN',
    category: 'Computer Vision',
    description:
      'Deep learning image classification pipeline using Convolutional Neural Networks to detect dental caries from radiographic/clinical imagery.',
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'CNN'],
    github: 'https://github.com/your-username',
    accent: 'from-blue-600/30 via-indigo-600/20 to-purple-600/30',
    image: null,
  },
  {
    id: 'ai-health-fitness',
    title: 'AI Health & Fitness Assistant',
    category: 'AI Assistant',
    description:
      'Intelligent wellness assistant delivering personalized workout guidance, nutrition insights, and progress tracking powered by modern AI workflows.',
    stack: ['React.js', 'FastAPI', 'Python', 'REST APIs'],
    github: 'https://github.com/your-username',
    accent: 'from-violet-600/30 via-purple-600/20 to-blue-600/30',
    image: null,
  },
  {
    id: 'parent-student-chatbot',
    title: 'Parent-Student AI Chatbot',
    category: 'NLP / Chatbot',
    description:
      'Conversational AI assistant built to answer academic, schedule, and student-support questions quickly for parents and learners.',
    stack: ['Python', 'FastAPI', 'React.js', 'NLP'],
    github: 'https://github.com/your-username',
    accent: 'from-cyan-600/30 via-blue-600/20 to-indigo-600/30',
    image: null,
  },
  {
    id: 'cosmetic-recommendation',
    title: 'Cosmetic Product Recommendation System',
    category: 'Recommendation ML',
    description:
      'Content- and preference-based machine learning system that recommends cosmetic products tailored to user needs and product attributes.',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    github: 'https://github.com/your-username',
    accent: 'from-fuchsia-600/30 via-purple-600/20 to-blue-600/30',
    image: null,
  },
  {
    id: 'music-recommendation',
    title: 'Music Recommendation System',
    category: 'Recommendation ML',
    description:
      'Data-driven recommendation engine surfacing personalized tracks by analyzing listening patterns and audio similarity features.',
    stack: ['Python', 'Pandas', 'NumPy', 'Machine Learning'],
    github: 'https://github.com/your-username',
    accent: 'from-indigo-600/30 via-blue-600/20 to-cyan-600/30',
    image: null,
  },
  {
    id: 'weather-gpt',
    title: 'WeatherGPT – Smart Weather & Alert Assistant',
    category: 'AI Assistant',
    description:
      'Smart weather intelligence app combining real-time forecasting data with conversational summaries and proactive weather alerts.',
    stack: ['React.js', 'Node.js', 'REST APIs', 'AI'],
    github: 'https://github.com/your-username',
    accent: 'from-sky-600/30 via-blue-600/20 to-violet-600/30',
    image: null,
  },
  {
    id: 'student-attendance-yolo',
    title: 'Student Detection and Attendance System',
    category: 'Computer Vision',
    description:
      'Automated classroom vision system using YOLO and OpenCV to detect students in real time and streamline attendance logging.',
    stack: ['Python', 'YOLO', 'OpenCV', 'PyTorch'],
    github: 'https://github.com/your-username',
    accent: 'from-purple-600/30 via-indigo-600/20 to-blue-600/30',
    image: null,
  },
];

// Editable timeline placeholders — replace with your real history, dates, and certifications
export const timelineItems = [
  {
    type: 'Education',
    title: '[Your Degree — e.g., B.Tech in Computer Science / AI]',
    subtitle: '[Your University / College Name]',
    period: '[Start Year – End Year]',
    description: 'Add relevant coursework, GPA, or academic focus areas here.',
  },
  {
    type: 'Experience',
    title: '[Your Role — e.g., Software / ML Intern]',
    subtitle: '[Organization / Company Name]',
    period: '[Month Year – Month Year]',
    description: 'Summarize your contributions, tools used, and measurable outcomes here.',
  },
  {
    type: 'Certification',
    title: '[Certification Title]',
    subtitle: '[Issuing Organization]',
    period: '[Year]',
    description: 'Add credential details or verification link here.',
  },
  {
    type: 'Achievement',
    title: '[Achievement / Hackathon / Award]',
    subtitle: '[Event / Platform]',
    period: '[Year]',
    description: 'Highlight notable recognitions, competitions, or open-source milestones.',
  },
];
