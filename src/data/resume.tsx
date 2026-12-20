import { Icons } from "@/components/icons";
import { SiLeetcode} from "react-icons/si";
import { HomeIcon, NotebookIcon } from "lucide-react";


export const DATA = {
  name: "Nikhil Mahajan",
  initials: "NM",
  url: "https://nikhilmahajan.vercel.app/",
  location: "Pune, Maharashtra",
  locationLink: "https://www.google.com/maps/place/pune",
  description:
    "Software Developer | Backend Developer",
  summary: `Software Developer Intern with hands-on experience building scalable backend APIs using AWS Lambda and Django REST Framework. Skilled in Python, cloud architecture, and database optimization, and seeking to leverage these technical skills in a full-time Backend Developer role.

  Through my internship at Banao Technologies, I contributed to production-level projects with a focus on clean architecture, API performance, database optimization, reliability, and collaborative development.

  I also enjoy building intelligent, real-world applications that combine software engineering with AI and machine learning. My projects include an autonomous GenAI shopping agent, an AI-powered course generator, a multi-agent AI resume screening platform, and a stock price forecasting application.

  Beyond development, I actively strengthen my problem-solving skills through competitive programming, technical writing, hackathons, and continuous learning.`,

  avatarUrl: "https://i.ibb.co/kg5nDrLR/linkdin-Profile.png",
  skills: [
    "Python",
    "Java",
    "C/C++",
    "JavaScript",
    "TypeScript",
    "Django REST Framework",
    "Flask",
    "FastAPI",
    "Serverless Framework",
    "Node.js",
    "React.js",
    "Tailwind CSS",
    "Docker",
    "Git",
    "GitHub",
    "Postman",
    "GraphQL",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "AWS",
    "AWS Lambda",
    "AWS SQS",
    "Serverless Architecture"
  ],
  codingProfiles:[
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/nikhil0069/",
      icon: Icons.globe,
      badges: [
        {
          title: "650+ problems solved",
          variant: "secondary",
        },
      ],
    },
    {
      name: "HackerRank",
      url: "https://www.hackerrank.com/profile/mahajannikhil002",
      icon: Icons.globe,
      badges: [
        {
          title: "100+ problems solved",
          variant: "secondary",
        },
      ],
    },
    {
      name: "GitHub",
      url: "https://github.com/NikhilMahajn",
      icon: Icons.globe,
      badges: [
        {
          title: "Projects and Contributions",
          variant: "secondary",
        },
      ],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Writing" },
  ],
  contact: {
    email: "mahajannikhil0016@gmail.com",
    tel: "+91 8799948641",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/NikhilMahajn",
        icon: Icons.github,
        navbar: true,
      },
      Resume: {
        name: "Resume",
        url: "/resume.pdf",
        icon: Icons.googleDrive,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/nikhiljmahajan/",
        icon: Icons.linkedin,
        navbar: true,
      },
      leetcode: {
        name: "Leetcode",
        url: "https://leetcode.com/u/Nikhil0069/",
        icon: SiLeetcode,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:nikhilmahajan0016@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
      Medium:{
        name: "Medium",
        url: "https://medium.com/@mahajannikhil0016",
        icon: Icons.medium,
        navbar: true,
      }
    },
  },
  work: [
    {
      company: "Banao Technologies",
      href: "https://banao.tech/",
      badges: [],
      location: "Remote",
      title: "Software Developer Intern",
      logoUrl: "/banao_logo.jpeg",
      start: "Apr 2025",
      end: "Oct 2025",
      description:
        "Designed and deployed scalable backend APIs using the Serverless Framework and AWS Lambda across 2+ production projects. Integrated AWS Lambda and SQS to automate asynchronous workflows, improving task dispatch efficiency by 15%. Used SQLAlchemy ORM to build scalable data models and handle complex queries across PostgreSQL and NoSQL databases, and collaborated with design and frontend teams to deliver high-performance, maintainable backend systems.",
    },
    {
      company: "Heuristic Technopark",
      href: "https://gdg.community.dev/gdg-on-campus-zcoer/",
      badges: [],
      location: "Nashik, Maharashtra",
      title: "Python/Django Intern",
      logoUrl: "/heuristic.jpeg",
      start: "Jan 2024",
      end: "Mar 2024",
      description:
        "During my internship at Heuristic Technopark, I developed RESTful APIs using Django REST Framework, improving API performance and reducing server response time by 40%. I optimized database interactions, resulting in a 15% reduction in server costs. My work emphasized secure, scalable backend development and involved debugging issues, enhancing features, and supporting production deployments. The experience helped solidify my foundation in Django, REST principles, and cross-functional collaboration.",
    },    
  ],
  education: [
    {
      school: "Zeal College of Engineering",
      href: "https://www.zeal.edu.in/",
      degree: "B.E. in Information Technology; GPA: 8.8/10",
      logoUrl: "/sppu.png",
      start: "2024",
      end: "2027",
    },
    {
      school: "MSBTE - Government Polytechnic Jalgaon",
      href: "https://gpjalgaon.ac.in/AboutInstitute.html",
      degree: "Diploma in Computer Engineering",
      logoUrl: "/diploma.jpg",
      start: "2021",
      end: "2024",
    },
  ],
  projects: [
    
    {
      title: "Shopping Assistant Agent - E-commerce Platform",
      href: "https://ecommerce-delta-bice-74.vercel.app/",
      dates: "Mar 2026",
      active: true,
     description:
  "Built a full-stack e-commerce platform with product catalog, cart, JWT-based authentication, and secure checkout via Razorpay. Designed and integrated an autonomous GenAI shopping agent that guides users from product discovery through order placement using natural language. Implemented a dynamic pricing engine that adjusts costs based on real-time demand and purchase history, increasing conversion rate by 20%, and architected scalable REST APIs with optimized database queries to improve response times under concurrent load.",
      technologies: [
        "Next.js",
        "FastAPI",
        "PostgreSQL",
        "Razorpay",
        "GenAI",
        "JWT"
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/NikhilMahajn/ecommerce-",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://ecommerce-delta-bice-74.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        }
      ],
      image: "/ecommerce-home.png",
    },
    {
      title: "Banking System - Spring boot + Next.js",
      href: "https://bank-system-fe-seven.vercel.app/",
      dates: "Jan 2026",
      active: true,
     description:
  "Built a production-grade banking application supporting Admin, Employee, and Customer roles, with secure authentication and role-based access control. Developed REST APIs for account creation, deposits, withdrawals, transfers, and transaction history, backed by a fully normalized PostgreSQL database. Integrated JWT security with BCrypt, enforcing restricted access across user roles. Implemented input validation, balance checks, and error handling to ensure robust financial workflows. Packaged the application using Docker for portable deployment and demonstrated end-to-end workflows with real-world banking logic.",
      technologies: [
        "Next.js",
        "Spring-boot",
        "AWS RDS",
        "Docker",
        "JWT & Spring security"
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/NikhilMahajn/bank-management-system",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://bank-system-fe-seven.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        }
      ],
      image: "/bank_dashboard.png",
    },
    {
      title: "LearnLabs - AI Course Generator Web App",
      href: "https://learn-labs-fe.vercel.app/",
      dates: "Oct 2025",
      active: true,
     description:
  "Built a full-stack AI-powered learning platform using React and FastAPI with JWT-based authentication, securing user sessions and APIs. Implemented LLM-driven course and roadmap generation using the Groq API, dynamically creating structured syllabi, lesson flows, and learning paths in real time. Improved frontend-backend communication, reducing API response latency by 12%.",
      technologies: [
        "React",
        "FastAPI",
        "JWT",
        "Groq API",
        "LLMs",
        "PostgreSQL",
        "Redis"
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/NikhilMahajn/LearnLabs-fe",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://learn-labs-fe.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        }
      ],
      image: "/learnlabs.png",
    },
     {
      title: "AI Recruiter",
      href: "https://ai-recruiter-2q18.onrender.com/",
      dates: "Mar 2025",
      active: true,
     description:
  "AI Recruiter is a modular recruitment automation platform built with Flask, LangChain, LangGraph, FAISS, and HuggingFace Transformers. It automates resume parsing, job matching, and candidate scoring using multi-agent workflows and vector similarity search. The system includes resume parsing, job description summarization, and a scoring pipeline stored in SQLite. It reduced manual screening time by 75%, improved candidate-job matching accuracy by 80%, and enhanced hiring efficiency by 65% for small to mid-sized teams.",
      technologies: [
        "Python",
        "Flask (Python)",
        "LangGraph",
        "LangChain",
        "Sqlite",
        "Groq API"
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/NikhilMahajn/AI-Recruiter.git",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://ai-recruiter-2q18.onrender.com/",
          icon: <Icons.globe className="size-3" />,
        }
      ],
      image: "/ai_recruiter.png",
    },
     {
      title: "Stock Predictor WebApp",
      href: "https://stock-price-forcasting.onrender.com/",
      dates: "Oct 2024",
      active: false,
      description:
        "Stock Price Forecasting WebApp is a Django-based application that enables users to analyze and forecast stock prices for any ticker using machine learning models. The app achieved a prediction accuracy of 87% and uses Plotly to generate interactive visualizations of stock market trends, enhancing data clarity and user engagement. Optimized data pipelines reduced prediction time by 60%, and trend analysis efficiency improved by 70%, enabling faster, data-driven investment decisions."
,
      technologies: [
      "Python",
      "Django",
      "Machine Learning (scikit-learn)",
      "Pandas",
      "NumPy",
      "Plotly",
      "yfinance",
      "HTML/CSS",
      "JavaScript",
      "Bootstrap"
    ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/NikhilMahajn/Stock-Price-Forcasting",
          icon: <Icons.github className="size-3" />,
        }
      ],
      image: "/stock.png",
    },
    {
      title: "MultiPDF AI ChatBot",
      href: "https://huggingface.co/spaces/NikhilMahajan/Multi-PDF-AI-Agent",
      dates: "Apr 2025 - May 2025",
      active: true,
      description:
        "Multi-PDF AI Chatbot Agent is an AI-powered application that enables users to upload multiple PDF documents and interact with them through natural language queries. Built using LangChain, LangGraph, FAISS, and Streamlit, the chatbot supports multi-agent coordination for context-aware question answering, document summarization, and intelligent information retrieval. Integrated vector embeddings allow for semantic understanding across documents, enhancing research, legal, and enterprise workflows.",
      technologies: [
        "Streamlit",
        "Groq API",
        "FAISS",
        "HuggingFace",
        "LangChain",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/NikhilMahajn/Mulit-PDF-AI-Chatbot-Agent",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://huggingface.co/spaces/NikhilMahajan/Multi-PDF-AI-Agent",
          icon: <Icons.globe className="size-3" />,
        }
      ],
      image: "/chatbot.png",
    },
    ],
  hackathons: [
    {
      title: "IIT Guwahati Data Science Hackathon 2025",
      dates: "2025",
      location: "IIT Guwahati",
      description:
        "Participated in IIT Guwahati's 2025 Data Science Hackathon, solving real-world data challenges.",
      image: "",
      mlh: "",
      links: [],
    },
    {
      title: "Intra-College Hackathon 2024",
      dates: "March 2024",
      location: "Pune, Maharashtra",
      description:
        "Built a utility app with my teammate as part of a 2-member team. I handled the complete backend and system design, including notifications and database integration.",
      image: "",
      mlh: "",
      links: [],
    },
  ],
} as const;
