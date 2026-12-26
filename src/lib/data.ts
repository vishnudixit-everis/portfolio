import {
  Code2,
  Brain,
  Database,
  Server,
  Wrench,
  LineChart,
} from 'lucide-react'

export const personalInfo = {
  name: 'Vishnu Dixit',
  title: 'Generative AI Engineer',
  email: 'vishnudixit7@gmail.com',
  phone: '+91-7452914181',
  location: 'Pune, India',
  bio: `I'm a Generative AI Engineer passionate about building intelligent systems that solve real-world problems. Currently at Siemens, I architect multi-agent AI workflows and enterprise-grade RAG systems that drive automation and innovation.`,
  longBio: `With expertise in LLMs, LangChain, and FastAPI, I specialize in developing AI solutions that transform how businesses operate. My work spans from building autonomous fault detection pipelines to creating conversational AI systems that handle thousands of queries daily.

I believe in the power of AI to augment human capabilities, not replace them. Every system I build is designed with scalability, reliability, and real-world impact in mind.`,
  resumeUrl: '/Resume_latest_.pdf',
  social: {
    github: 'https://github.com/its-dikshit',
    linkedin: 'https://linkedin.com/in/its-dikshit',
    leetcode: 'https://leetcode.com/u/v1shnucpp/',
  },
}

export const skills = [
  {
    category: 'Programming Languages',
    icon: Code2,
    items: ['Python', 'C/C++', 'Java', 'SQL', 'TypeScript'],
  },
  {
    category: 'Generative AI & Frameworks',
    icon: Brain,
    items: [
      'LLMs',
      'RAG',
      'LangChain',
      'LangGraph',
      'LlamaIndex',
      'CrewAI',
      'NVIDIA NeMo Guardrails',
      'Prompt Engineering',
      'AI Agents',
      'Semantic Search',
      'Vector Embeddings',
      'MCP',
    ],
  },
  {
    category: 'Backend & APIs',
    icon: Server,
    items: ['FastAPI', 'REST APIs', 'Microservices', 'WebSockets', 'API Integration'],
  },
  {
    category: 'Databases & Vector Stores',
    icon: Database,
    items: ['FAISS', 'ChromaDB', 'Pinecone', 'PostgreSQL', 'MongoDB', 'MySQL', 'NoSQL'],
  },
  {
    category: 'Tools & Platforms',
    icon: Wrench,
    items: [
      'Docker',
      'Git',
      'n8n',
      'Botpress',
      'Groq',
      'Ollama',
      'Hugging Face',
      'Linux',
      'Jupyter Notebook',
    ],
  },
  {
    category: 'ML & Data Libraries',
    icon: LineChart,
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'OpenCV'],
  },
]

export const experiences = [
  {
    company: 'Siemens',
    role: 'Generative AI Engineer',
    location: 'Pune, India',
    period: 'Jan 2026 - Present',
    type: 'Full-time',
    description:
      'Leading development of intelligent multi-agent AI systems for smart building automation and enterprise security solutions.',
    achievements: [
      {
        title: 'Multi-Agent GenAI Workflows',
        description:
          'Developed intelligent multi-agent workflows for smart building fire safety systems, reducing emergency response coordination time by 45%.',
        impact: '45% faster response',
      },
      {
        title: 'AI Automation Pipelines',
        description:
          'Built autonomous fault detection and subnet diagnostic pipelines for access control systems, reducing manual troubleshooting by 60%.',
        impact: '60% less manual work',
      },
      {
        title: 'GenAI Microservices',
        description:
          'Engineered FastAPI-based GenAI microservices integrated with intelligent agents and enterprise monitoring systems for automated incident escalation.',
        impact: 'Real-time escalation',
      },
    ],
    technologies: ['Python', 'LangChain', 'FastAPI', 'Multi-Agent AI', 'Docker'],
  },
  {
    company: 'Qunovatech / BizzPlus',
    role: 'Generative AI Engineer',
    location: 'Pune, India',
    period: 'Feb 2025 - Dec 2025',
    type: 'Full-time',
    description:
      'Built enterprise-grade RAG systems and AI chatbots that automated business processes and improved operational efficiency.',
    achievements: [
      {
        title: 'Enterprise RAG Systems',
        description:
          'Built enterprise-grade RAG systems using LLMs, FastAPI, and vector embeddings, reducing manual information retrieval efforts by 60%.',
        impact: '60% efficiency gain',
      },
      {
        title: 'AI Chatbots & Semantic Search',
        description:
          'Developed AI chatbots and semantic search pipelines using FAISS and Botpress, automating 50%+ business queries.',
        impact: '50%+ automation',
      },
      {
        title: 'Scalable AI Pipelines',
        description:
          'Engineered scalable AI microservices and document pipelines, improving retrieval latency by 40% for real-time GenAI applications.',
        impact: '40% faster retrieval',
      },
    ],
    technologies: ['LLMs', 'RAG', 'FAISS', 'FastAPI', 'Botpress', 'Vector Embeddings'],
  },
  {
    company: 'User Testing',
    role: 'Website Examiner/Tester',
    location: 'Remote',
    period: 'Nov 2024 - Jan 2025',
    type: 'Contract',
    description:
      'Evaluated website usability and delivered actionable feedback to improve user experience.',
    achievements: [
      {
        title: 'UX Analysis',
        description:
          'Evaluated website usability and identified critical UX issues through user behavior analysis.',
        impact: 'Critical insights',
      },
      {
        title: 'Design Feedback',
        description:
          'Delivered actionable feedback to design teams, supporting rapid UX improvements in agile workflows.',
        impact: 'Agile improvements',
      },
      {
        title: 'Testing Impact',
        description:
          'Reduced UX rework by 30% and improved user satisfaction by 25% through data-driven testing insights.',
        impact: '25% satisfaction boost',
      },
    ],
    technologies: ['UX Research', 'Usability Testing', 'User Behavior Analysis'],
  },
]

export const featuredProjects = [
  {
    title: 'AI-Powered Cybersecurity Threat Intelligence System',
    description:
      'A multi-agent GenAI system for real-time cyber threat analysis, vulnerability assessment, and automated Threat Intelligence Report generation.',
    longDescription:
      'Developed a comprehensive multi-agent GenAI system using CrewAI, LangChain, Groq Llama 3-70B, and EXA API for real-time cyber threat analysis, vulnerability assessment, and automated Threat Intelligence Report generation using FastAPI workflows. Integrated live cybersecurity intelligence pipelines for threat detection and incident response automation using LLM-powered reasoning agents. Optimized AI-driven security analysis workflows, reducing manual investigation efforts and improving mitigation recommendation efficiency.',
    image: '/projects/cyber-threat-intel.png',
    technologies: ['Python', 'CrewAI', 'LangChain', 'FastAPI', 'Groq', 'EXA API', 'LLMs', 'RAG'],
    category: 'GenAI',
    highlights: [
      'Multi-agent architecture with specialized reasoning agents',
      'Real-time threat detection and incident response',
      'Automated vulnerability assessment and mitigation recommendations',
      'Live cybersecurity intelligence pipeline integration',
    ],
    github: 'https://github.com/its-dikshit',
    demo: null,
    featured: true,
  },
  {
    title: 'GenAI-Powered Virtual Shopping Assistant',
    description:
      'A GenAI-based virtual try-on assistant with realistic personalized product visualization and conversational recommendations.',
    longDescription:
      'Built a GenAI-based virtual try-on assistant using StyleGAN, OpenCV, and MediaPipe for realistic personalized product visualization, integrated with Transformer-based conversational recommendations using Hugging Face and FastAPI. Developed AI-driven recommendation workflows for personalized product discovery and interactive conversational shopping experiences. Implemented real-time body and facial feature detection pipelines to improve virtual fitting accuracy and immersive retail visualization.',
    image: '/projects/virtual-shopping.png',
    technologies: [
      'Python',
      'StyleGAN',
      'OpenCV',
      'MediaPipe',
      'Hugging Face',
      'FastAPI',
      'Computer Vision',
      'NLP',
    ],
    category: 'AI/ML',
    highlights: [
      'Virtual try-on with realistic product visualization',
      'Transformer-based conversational recommendations',
      'Real-time body and facial feature detection',
      'Personalized product discovery workflows',
    ],
    github: 'https://github.com/its-dikshit',
    demo: null,
    featured: true,
  },
  {
    title: 'Intelligent Credit Risk Analysis',
    description:
      'Deep learning model for credit risk evaluation and prediction with advanced algorithms for enhanced accuracy.',
    longDescription:
      'Developed a deep learning model to evaluate and predict credit risk, leveraging advanced algorithms to enhance accuracy in credit scoring and improve risk management strategies.',
    image: '/projects/credit-risk.png',
    technologies: ['Python', 'TensorFlow', 'Deep Learning', 'Jupyter Notebook', 'Pandas', 'NumPy'],
    category: 'AI/ML',
    highlights: [
      'Advanced deep learning algorithms',
      'Enhanced credit scoring accuracy',
      'Risk management optimization',
    ],
    github: 'https://github.com/its-dikshit/intelligentCreditRiskAnalysis',
    demo: null,
    featured: true,
  },
  {
    title: 'Automated AI Stock Trading',
    description:
      'Intelligent trading system using ML algorithms for market analysis and automated trade execution.',
    longDescription:
      'Developed an intelligent trading system that leverages machine learning algorithms to analyze market data, identify patterns, and execute trades automatically in real time. Enhanced trading efficiency through automated decision-making.',
    image: '/projects/stock-trading.png',
    technologies: ['Python', 'Machine Learning', 'Jupyter Notebook', 'Pandas', 'Financial APIs'],
    category: 'AI/ML',
    highlights: [
      'Real-time market data analysis',
      'Pattern recognition for trading signals',
      'Automated trade execution',
    ],
    github: 'https://github.com/its-dikshit/automatedAIStockTrading',
    demo: null,
    featured: false,
  },
  {
    title: 'Swift Torrent Master',
    description:
      'Peer-to-peer torrent application written in Go for efficient, decentralized file sharing.',
    longDescription:
      'Torrent-Go is a peer-to-peer torrent application written in Go, designed for efficient, decentralized file sharing. It uses the BitTorrent protocol to split large files into smaller chunks for distributed downloading.',
    image: '/projects/torrent-go.png',
    technologies: ['Go', 'BitTorrent Protocol', 'P2P Networking', 'Distributed Systems'],
    category: 'Systems',
    highlights: [
      'BitTorrent protocol implementation',
      'Efficient chunk-based distribution',
      'P2P networking architecture',
    ],
    github: 'https://github.com/its-dikshit/swiftTorrentMaster',
    demo: null,
    featured: false,
  },
  {
    title: 'Secure Chat Master',
    description:
      'Secure Python-based messaging platform with end-to-end encryption for confidential communications.',
    longDescription:
      'SuperSecurityChatApplication is a secure, Python-based messaging platform built with privacy and data protection in mind. It uses end-to-end encryption to ensure all messages remain confidential and protected.',
    image: '/projects/secure-chat.png',
    technologies: ['Python', 'Cryptography', 'End-to-End Encryption', 'Networking'],
    category: 'Systems',
    highlights: [
      'End-to-end encryption',
      'Privacy-focused design',
      'Secure message transmission',
    ],
    github: 'https://github.com/its-dikshit/secureChatMaster',
    demo: null,
    featured: false,
  },
  {
    title: 'Cold Mailing Bot',
    description:
      'Automated cold mailing solution for efficient outreach and communication.',
    longDescription:
      'An automated cold mailing bot designed to streamline outreach campaigns with intelligent email composition and scheduling.',
    image: '/projects/cold-mailing.png',
    technologies: ['Python', 'Automation', 'Email APIs'],
    category: 'Automation',
    highlights: ['Automated outreach', 'Intelligent scheduling', 'Campaign management'],
    github: 'https://github.com/its-dikshit/coldMailingBot',
    demo: null,
    featured: false,
  },
]

export const achievements = [
  {
    title: 'Deep Learning Excellence',
    description:
      'Achieved 99.4% accuracy on a Deep Learning-based Fish Classification system using TensorFlow and transfer learning.',
    icon: '🎯',
    metric: '99.4%',
    metricLabel: 'Accuracy',
  },
  {
    title: 'Technical Content Writer',
    description:
      'Published technical articles on DSA, Machine Learning, and Artificial Intelligence as a Technical Content Writer at GeeksForGeeks.',
    icon: '✍️',
    metric: 'GFG',
    metricLabel: 'Published',
  },
  {
    title: 'Problem Solving',
    description:
      'Solved 350+ coding problems across LeetCode, GeeksForGeeks, CodeChef, CodeForces, CSES, and TUF.',
    icon: '💻',
    metric: '350+',
    metricLabel: 'Problems',
  },
  {
    title: 'JEE 2022',
    description:
      'Ranked among the top 1.5% candidates in JEE 2022, demonstrating strong analytical and problem-solving abilities.',
    icon: '🏆',
    metric: 'Top 1.5%',
    metricLabel: 'JEE Rank',
  },
]

export const education = [
  {
    institution: 'Indian Institute of Information Technology, Pune (IIIT Pune)',
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    location: 'Pune, India',
    period: 'Aug 2022 - May 2026',
    cgpa: '8.7',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Artificial Intelligence',
      'Machine Learning',
      'Software Engineering',
    ],
    logo: '/education/iiit-pune.png',
  },
]

export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'GenAI', label: 'Generative AI' },
  { id: 'AI/ML', label: 'AI/ML' },
  { id: 'Systems', label: 'Systems' },
  { id: 'Automation', label: 'Automation' },
]

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]
