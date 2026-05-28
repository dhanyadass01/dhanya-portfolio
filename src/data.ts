import { Project, SkillGroup, Education } from './types';

export const personalInfo = {
  name: 'Dhanya D',
  title: 'AI Product Developer & Web Developer',
  email: 'dhanyadass025@gmail.com',
  phone: '9150960105',
  linkedin: 'linkedin.com/in/dhanya-d',
  linkedinUrl: 'https://linkedin.com/in/dhanya-d',
  github: 'github.com/dhanyadass01',
  githubUrl: 'https://github.com/dhanyadass01',
  location: 'Coimbatore, India',
  profileSummary: [
    'Aspiring Computer Science student with a strong interest in Web Development and AI Product Development.',
    'Passionate about building user-friendly and innovative digital solutions using modern technologies.',
    'Skilled in problem-solving, creativity, and developing responsive web applications.',
    'Eager to learn, collaborate, and contribute to real-world software and AI-driven projects.'
  ].join(' '),
  languages: ['English', 'Tamil', 'Malayalam']
};

export const projects: Project[] = [
  {
    id: 'smart-leave',
    title: 'Smart Leave Full Stack Application',
    description: 'An AI-powered application designed to automate the full college leave management lifecycle with custom approval workflows.',
    longDescription: 'Designed and developed an AI-powered application to automate the leave management lifecycle for colleges. It provides intelligent approval workflows, handling requests seamlessly from submission to final approval. Ensures smooth deployment, responsiveness, and accessibility across devices.',
    url: 'https://smartleave.vercel.app/',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'AI Prompting', 'Tailwind CSS'],
    category: 'AI Integration'
  },
  {
    id: 'e-commerce',
    title: 'Responsive E-Commerce Application',
    description: 'A comprehensive shopping experience featuring secure authentication, catalog search, order management, and full dashboard settings.',
    longDescription: 'Developed a fully responsive E-Commerce website with premium design. Key features include active product listing displays, persistent shopping cart, and custom user authentication. Integrated robust database flows to handle users, products, and order states systematically.',
    url: 'https://solace-shopping-hub-1.vercel.app/',
    techStack: ['React', 'CSS', 'JavaScript', 'PostgreSQL', 'User Authentication', 'Database Integration'],
    category: 'E-Commerce'
  }
];

export const skillsData: SkillGroup[] = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'JavaScript', 'HTML5', 'CSS3']
  },
  {
    category: 'Databases & Integration',
    skills: ['MongoDB', 'PostgreSQL', 'Database Integration']
  },
  {
    category: 'AI & Design Technologies',
    skills: ['AI Prompting', 'UI/UX Designing', 'AI Web Development', 'AI Tools']
  },
  {
    category: 'Core Competencies',
    skills: ['Web Developing', 'Web Designing', 'Teamwork', 'Problem Solving', 'Creativity']
  }
];

export const educationData: Education[] = [
  {
    institution: 'Sankara College of Science and Commerce',
    location: 'Coimbatore, India',
    period: 'Jul 2024 - Apr 2027',
    degree: 'B.Sc. Computer Science with Data Analytics'
  }
];

export const sampleQuestions = [
  'What are Dhanya\'s primary areas of expertise?',
  'Tell me more about the Smart Leave Full stack application.',
  'What programming languages and databases does Dhanya know?',
  'Where is Dhanya currently studying and what is the degree?'
];
