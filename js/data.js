const PORTFOLIO_DATA = {
  typingRoles: [
    'Full-Stack Developer',
    'DevOps Enthusiast',
    'Python Developer',
    'Aspiring Engineer',
    'College Student'
  ],

  codeSnippet: `const developer = {
  name: "Deepak K",
  role: "Full-Stack Developer",
  skills: ["Python", "DevOps", "Web Dev"],
  college: "B.Tech IT",
  
  learn: () => {
    return buildFuture();
  }
};

developer.learn();`,

  skills: [
    { name: 'Python', level: 80, icon: '🐍', category: 'backend' },
    { name: 'HTML / CSS / JavaScript', level: 78, icon: '🎨', category: 'frontend' },
    { name: 'React / Node.js', level: 70, icon: '⚛️', category: 'frontend' },
    { name: 'REST APIs / Flask', level: 72, icon: '🔗', category: 'backend' },
    { name: 'MySQL / MongoDB', level: 68, icon: '🗄️', category: 'backend' },
    { name: 'Docker / Linux', level: 65, icon: '🐳', category: 'devops' },
    { name: 'Git / GitHub', level: 82, icon: '🔧', category: 'devops' },
    { name: 'CI/CD & Cloud Basics', level: 60, icon: '☁️', category: 'devops' }
  ],

  techStack: [
    'Python', 'JavaScript', 'HTML', 'CSS', 'React',
    'Node.js', 'Flask', 'MySQL', 'MongoDB', 'Git',
    'Docker', 'Linux', 'GitHub Actions', 'REST API', 'DevOps'
  ],

  projects: [
   
{
  id: 1,
  title: 'SpotBack - Lost & Found Platform',
  category: 'fullstack',
  description: 'A smart Lost & Found platform that helps people recover missing belongings through item reporting, sighting reports, proof-based ownership verification, and secure communication.',
  image: './images/spotback.jpg.png',
  tags: [
    'Python',
    'Flask',
    'PostgreSQL',
    'JavaScript',
    'HTML',
    'CSS',
    'Leaflet',
    'REST API'
  ],
  liveUrl: 'https://spotback-98ah.onrender.com/',
  githubUrl: 'https://github.com/deepakcr777/SpotBack',
  details: 'SpotBack is a full-stack Lost & Found web application where users can report missing and found items, submit item sighting reports, upload proof of ownership, and communicate securely. It includes a separate administrator portal for managing users, item reports, ownership claims, sighting reports, website content, and platform activities.'
},

    {
      id: 2,
      title: 'DevOps CI/CD Pipeline',
      category: 'devops',
      description: 'Automated build and deploy pipeline using Docker, GitHub Actions, and basic cloud deployment.',
      image: './images/devops-project.jpg',
      tags: ['Docker', 'GitHub Actions', 'Linux', 'DevOps'],
      liveUrl: '#',
      githubUrl: '#',
      details: 'Personal learning project setting up a CI/CD workflow — automated testing, Docker containerization, and deployment scripts for a sample web application.'
    },
    {
      id: 3,
      title: 'AI Resume Analyzer',
      category: 'backend',
      description: 'AI-powered platform that analyzes resumes, evaluates skills, identifies skill gaps, and compares resumes with job descriptions.',
      image: './images/resume-analyzer.jpg', 
      tags: ['Python', 'Flask', 'AI', 'NLP', 'HTML', 'CSS', 'JavaScript'],
      liveUrl: 'https://resumind-ai-m531.onrender.com/',
      githubUrl: 'https://github.com/deepakcr777/Resumind-AI',
      details: 'AI Resume Analyzer helps job seekers improve their resumes. Users can upload PDF resumes, analyze skills, compare their profiles with job descriptions, identify missing keywords, and receive resume improvement recommendations.'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      category: 'fullstack',
      description: 'Personal portfolio built with HTML, CSS, and JavaScript featuring dynamic animations and responsive design.',
      image: 'https://deepakcr777.github.io/-My-Portfolio/images/portfolio.jpg.png',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
      liveUrl: '#',
      githubUrl: 'https://github.com/deepakcr777/Resumind-AI',
      details: 'This portfolio site — designed and coded from scratch with particle effects, dark/light theme, project filtering, and mobile-first responsive layout.'
    },
    {
      id: 5,
      title: 'Task Manager App',
      category: 'frontend',
      description: 'Interactive to-do application with local storage, filters, and a clean modern interface.',
      image: 'https://deepakcr777.github.io/-My-Portfolio/images/task-manager.jpg',
      tags: ['JavaScript', 'HTML', 'CSS', 'LocalStorage'],
      liveUrl: 'https://taskflow-h653.onrender.com',
      githubUrl: 'https://github.com/deepakcr777/Task-Manager-App',
      details: 'Frontend project for managing daily tasks — add, edit, delete, and filter tasks with data persisted in browser local storage.'
    },
    {
      id: 6,
      title: 'Weather Dashboard',
      category: 'fullstack',
      description: 'Web app fetching live weather data from a public API with search by city name.',
      image: 'https://deepakcr777.github.io/-My-Portfolio/images/weather.jpg.png',
      tags: ['JavaScript', 'REST API', 'HTML', 'CSS'],
      liveUrl: 'https://deepakcr777.github.io/Weather-Dashboard/',
      githubUrl: 'https://github.com/deepakcr777/Weather-Dashboard',
      details: 'Full-stack learning project integrating a weather REST API with a responsive dashboard showing temperature, humidity, and forecast details.'
    }
  ],

  projectCategories: [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'devops', label: 'DevOps' }
  ],

  experience: [
    {
      role: 'B.Tech — Information Technology',
      company: 'Sri Balaji Chockalingam Engineering College',
      period: 'Final Year — Present',
      description: 'Final-year B.Tech Information Technology student with focus on programming, networking, web development, cloud computing, and software engineering.',
      technologies: ['Python', 'Java', 'Web Dev', 'DBMS', 'Networking']
    },
    {
      role: 'Self-Learning — DevOps & Cloud',
      company: 'Online Courses & Labs',
      period: '2024 — Present',
      description: 'Exploring Docker, Git workflows, Linux commands, CI/CD pipelines, and cloud deployment through hands-on labs and personal projects.',
      technologies: ['Docker', 'Git', 'Linux', 'CI/CD']
    },
    {
      role: 'Self-Learning — Full-Stack Development',
      company: 'Personal Projects',
      period: '2023 — Present',
      description: 'Building full-stack web applications using HTML, CSS, JavaScript, React, Node.js, and Python Flask to strengthen practical development skills.',
      technologies: ['React', 'Node.js', 'Flask', 'MySQL']
    },
    {
      role: 'Python Programming',
      company: 'Academic & Personal Projects',
      period: '2023 — Present',
      description: 'Developed Python scripts and mini applications for automation, data handling, and backend API development as part of coursework and self-study.',
      technologies: ['Python', 'Flask', 'REST API', 'Automation']
    }
  ]
};
