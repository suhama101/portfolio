import type { ResumeData } from "./types";

export const resumeData: ResumeData = {
  name: "Suhama Mustafa",
  title: "Full Stack Developer, AI Engineer & Medical AI Researcher",
  email: "suhamamustafa1@gmail.com",
  phone: "+92 344 1272583",
  location: "Rawalpindi, Pakistan",
  socials: {
    linkedin: "https://linkedin.com/in/suhama-mustafa-b58a152a5",
    github: "https://github.com/suhama101",
    leetcode: "https://leetcode.com/u/suhama",
    medium: "https://medium.com/@suhamamustafa1",
  },
  summary:
    "I build production web applications and AI agent skills using the Model Context Protocol (MCP). As an MS Software Engineering researcher at NUST (MCS), I study medical image understanding through computer vision and vision-language models.",
  experience: [
    {
      role: "Web Developer",
      company: "Noshirwan & Sons",
      location: "Remote, Pakistan",
      period: "November 2026 – Present",
      achievements: [
        "Developed and deployed a responsive corporate website using Next.js, React, TypeScript, and Tailwind CSS. Responsible for production deployment, technical SEO, Google indexing, website maintenance, and ongoing digital improvements.",
      ],
    },
    {
      role: "Software Developer",
      company: "Inotech Solutions",
      location: "Rawalpindi, Pakistan",
      period: "September 2025 – May 2026",
      achievements: [
        "Delivered a full-stack government-client application for ISSB using Next.js, Node.js, REST APIs, and MySQL, contributing over 80% of the build across dynamic UI, backend APIs, and database schema design.",
        "Developed and deployed 3+ live modules on PAGB (pagb.org.pk), a live government production platform, collaborating in an Agile team via Git workflows and code reviews.",
        "Designed the FPSC administrative dashboard prototype for client stakeholder review.",
        "Developed responsive UI/UX components and integrated REST APIs across multiple client projects, improving reusability and reducing frontend delivery time.",
        "Independently built the Hardware and Software sections of the Inotech company website using HTML, CSS, and JavaScript.",
        "Worked on FASER, a multimodal emotion-monitoring system combining facial expression recognition with speech-based emotion analysis, using PyTorch, OpenCV, and EfficientNetV2.",
      ],
    },
    {
      role: "Freelance UI/UX & Frontend Designer",
      company: "Remote",
      location: "Pakistan",
      period: "March 2025 – July 2025",
      achievements: [
        "Designed branded social media content for Vriopi, strengthening online visual identity and engagement.",
        "Created interactive, age-appropriate digital templates for Cedar School (Dubai) to improve classroom engagement.",
      ],
    },
  ],
  education: [
    {
      degree: "MS Software Engineering",
      institution: "NUST (MCS)",
      location: "Rawalpindi, Pakistan",
      period: "September 2025 – Present",
      cvData: "CGPA: 3.37 / 4.0 · Expected completion: May 2027",
      coursework:
        "Data Mining, Computer Vision, Cloud Computing, Advanced Software Engineering, Software Quality Engineering, Software System Design & Architecture, Research Methodology, Software Project Management, Software Requirements Engineering.",
    },
    {
      degree: "BS Information Technology",
      institution: "University of Sargodha",
      location: "Sargodha, Pakistan",
      period: "2021 – 2025",
      cvData: "CGPA: 3.1 / 4.0",
    },
  ],
  academicFoundation: [
    { degree: "FSc Pre-Medical", institution: "Reader Group of Colleges", period: "2019–2021" },
    { degree: "Matriculation", institution: "Presentation Convent High School, Sargodha", period: "2019" },
  ],
  skills: {
    frontend: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    backend: ["Node.js", "Express.js", "Python", "REST APIs", "JWT Authentication", "C#", ".NET"],
    databases: ["MongoDB", "PostgreSQL", "Supabase", "MySQL", "Aiven Cloud"],
    ai_ml: [
      "Gemini LLM Integration",
      "Groq LLM Integration",
      "Prompt Engineering",
      "LLM Integration",
      "Model Context Protocol (MCP)",
      "AI Agent Development",
      "SKILL.md",
      "Agent Workflows",
      "n8n AI Workflows",
      "Multimodal AI",
      "Prompt-Based Methods",
      "Image-Text Learning",
    ],
    medical_ai: ["Medical Image Analysis", "Medical Image Classification", "Medical Vision-Language Models", "Vision-Language Models", "Multimodal Learning", "Zero-Shot Classification"],
    deep_learning: ["PyTorch", "Convolutional Neural Networks", "Vision Transformers", "ResNet", "ViT", "MaxViT", "EfficientNetV2"],
    research: ["Literature Review", "Problem Formulation", "Experimental Design", "Model Evaluation", "Class-Imbalance Analysis", "Comparative Evaluation"],
    libraries: ["PyTorch", "TensorFlow", "OpenCV", "scikit-learn"],
    programming: ["Python", "JavaScript", "TypeScript", "SQL", "C#"],
    tools: [
      "Git",
      "GitHub",
      "Vercel",
      "Railway",
      "Figma",
      "Canva",
      "GitHub Copilot",
      "Codex",
      "Windsurf",
      "n8n",
      "LaTeX/Overleaf",
    ],
  },
  projects: {
    professional: [
      {
        id: "noshirwan",
        title: "Noshirwan & Sons — Corporate Website",
        tech: "Next.js, React, TypeScript, Tailwind CSS, GitHub, Vercel, DirectAdmin, Google Search Console",
        description: "Designed, developed, and deployed a responsive corporate website for Noshirwan & Sons, showcasing industrial supplies, procurement services, construction materials, and IT solutions.",
        clientDetails: {
          role: "Web Developer",
          period: "November 2026 – Present",
          thumbnail: {
            src: "/noshirwan-sons-homepage.webp",
            alt: "Desktop homepage of the Noshirwan & Sons corporate website",
            width: 1440,
            height: 810,
          },
          liveUrl: "https://www.noshirwantraders.com/",
          description: "Built the production website with dedicated service pages, product categories, a blog, and business contact information. Managed production deployment, domain integration, technical SEO, Google indexing, and ongoing maintenance.",
          contributions: [
            "Designed and developed the responsive corporate website.",
            "Implemented dedicated service pages and 11 product categories.",
            "Built reusable UI components and consistent navigation.",
            "Implemented the blog listing and individual article layouts.",
            "Configured SEO metadata, canonical URLs, an XML sitemap, and robots.txt.",
            "Verified Google indexing through Google Search Console.",
            "Managed version control, deployment, and production hosting using GitHub, Vercel, and DirectAdmin.",
            "Integrated social media profiles and business contact information.",
          ],
        },
      },
      {
        id: "issb",
        title: "ISSB Website — Government Client",
        tech: "Next.js, Node.js, Aiven Cloud (MySQL)",
        links: [
          { href: "https://issb.gov.pk", label: "Live Site" },
        ],
        description: "Full-stack government-client web application using Next.js, Node.js, REST APIs, and MySQL. Contributed over 80% across dynamic interfaces, backend APIs, and database schema design.",
      },
      {
        id: "pagb",
        title: "PAGB Website — Pakistan Army Green Book",
        tech: "Next.js, Node.js, REST APIs",
        links: [{ href: "https://pagb.org.pk", label: "Live Site" }],
        description: "Developed and deployed 3+ live modules for Pakistan Army Green Book, with responsive interfaces, REST API integration, Git workflows, code reviews, and Agile delivery.",
      },
      {
        id: "fpsc",
        title: "FPSC Administrative Dashboard",
        tech: "HTML5, CSS3, JavaScript",
        links: [{ href: "https://fpsc-eight.vercel.app", label: "Open Project" }],
        description: "UI/UX Dashboard Prototype for an administrative workflow. This work is presented as a design prototype, not a deployed production application.",
      },
      {
        id: "inotech",
        title: "Inotech Solutions Website",
        tech: "HTML, CSS, JavaScript",
        links: [{ href: "https://inotech.vercel.app/hardware/hardware.html", label: "Open Project" }],
        description: "Independently developed the Hardware and Software sections of the Inotech company website for frontend service presentation.",
      },
    ],
    independent: [
      {
        id: "smarthire",
        featured: true,
        title: "SmartHire AI — Full-Stack App & Published AI Agent Skill",
        tech: "MCP, SKILL.md, Next.js, Node.js, Gemini LLM, JWT Authentication",
        links: [
          { href: "https://smarthire-ai-lrq8.vercel.app/", label: "Live Demo" },
          { href: "https://github.com/suhama101/smarthire-ai", label: "GitHub" },
          { href: "https://www.agensi.io/skills/smarthire-ai", label: "Agensi Skill" },
        ],
        description: "Published on Agensi as a standalone AI agent skill with Model Context Protocol (MCP) integration and a SKILL.md architecture. It analyzes resume evidence against a supplied job description, calculates a deterministic job-fit score, identifies skill gaps, and builds a personalized learning roadmap.",
        achievements: [
          "The original full-stack hiring application supports resume parsing, structured data extraction, job-description matching, and batch candidate ranking.",
        ],
      },
      {
        id: "care-circle",
        title: "Care Circle — Food and Essentials Redistribution Application",
        tech: "Applied research platform",
        links: [
          { href: "https://github.com/softwareengineer698-glitch/ASE", label: "GitHub" },
          { href: "https://foodbridge-chi-nine.vercel.app/", label: "Live Application" },
        ],
        description: "Developed as a semester project, Care Circle is a technology-supported food and essentials redistribution application designed for the Pakistani context. The project was subsequently extended into a research manuscript titled ‘From Waste to Welfare: A Mobile Platform for Redistribution of Food and Essentials.’",
        type: "Applied research",
      },
    ],
  },
  research: [
    {
      title: "RARE26 Grand Challenge — EndoVis, MICCAI 2026",
      publication: "Medical Image Classification Research",
      status: "Challenge research · 2026",
      description: "Research on early neoplasia detection in Barrett’s esophagus endoscopy images under severe class imbalance and cross-centre variation.",
      authors: ["Suhama Mustafa"],
      links: [
        { href: "https://github.com/suhama101/RARE26-Barretts-Neoplasia-Classification", label: "GitHub" },
        { href: "https://rare26.grand-challenge.org/", label: "Challenge Website" },
      ],
      details: [
        "Evaluated ResNet, MaxViT, GastroNet-pretrained ResNet-50, and Vision Transformers.",
        "Developed and evaluated a three-seed ViT-S/16 ensemble.",
      ],
      metrics: [{ label: "Recall", value: "96.15%" }, { label: "PPV", value: "65.79%" }, { label: "Specificity", value: "97.06%" }, { label: "AUROC", value: "0.989" }, { label: "AUPRC", value: "0.961" }],
      standings: ["136th among 258 participants in the Open Phase", "23rd among 31 selected teams in Closed Testing"],
    },
    {
      title: "Training-Free Morphology-Informed Inference in Histopathology Vision-Language Models: Cross-Dataset Reliability Analysis and Local-View Fusion",
      publication: "National University of Sciences and Technology (NUST), MCS · 28 December 2026",
      status: "Ongoing — Experimental Consolidation and Supervisor Review",
      description: "My MS thesis examines when morphological knowledge improves zero-shot histopathology classification and when it introduces errors. I use CONCH, a pretrained pathology vision-language foundation model, to test how local visual evidence and decision rules can improve predictions without retraining.",
      authors: ["Suhama Mustafa"],
      details: [
        "I studied how tissue architecture, cell morphology and spatial organization help distinguish tissue classes.",
        "I independently developed BARM-3, a training-free decision mechanism that compares baseline and morphology-aware predictions and selectively refines them based on their scores.",
        "Across three datasets, I compared methods, ran ablation studies, analyzed prediction failures and performed statistical validation.",
        "For prostate tissue, I tested local-view fusion and adapted the existing AutoCLIP method to study adaptive weighting.",
        "I compared the mathematical formulation with approaches in the literature to assess methodological distinctiveness.",
      ],
    },
  ],
  manuscripts: [
    {
      title: "From Waste to Welfare: A Mobile Platform for Redistribution of Food and Essentials",
      authors: ["Suhama Mustafa", "Aamir Yousaf", "Muhammad Ali", "Nazia Bibi", "Shafa-at Ali Sheikh"],
      status: "First Author — Under Review, Wiley (Submitted: October 2026)",
      description: "Presents Care Circle, a technology-supported food redistribution application designed for the Pakistani context.",
    },
    {
      title: "Empirical Analysis of Structural Parameters Affecting Floyd’s Cycle Detection Algorithm in Linked Lists",
      authors: ["Suhama Mustafa", "Hikmat Ullah Khan", "Irshad Ali", "Hadia Abu Bakar", "Anam Naz"],
      status: "First Author — Under Review, Mehran University Research Journal of Engineering and Technology (Submitted Aug 2025, Revision Resubmitted Sep 2026)",
      description: "Empirical study of how list size, cycle length, and cycle start position determine Floyd’s iteration count, with a comparison to Brent’s algorithm and a regression-based predictive model.",
    },
  ],
  achievements: [
    {
      title: "Capital Youth Expo 2026 — Hackathon",
      distinction: "AI Coder",
      period: "December 2, 2026",
      venue: "Pak-China Friendship Centre, Islamabad",
      links: [{ href: "/certificates/capital-youth-expo-2026-hackathon.pdf", label: "View Certificate" }],
    },
    {
      title: "Capital Youth Expo 2026 — AI Challenge",
      distinction: "AI Coder",
      period: "December 2, 2026",
      venue: "Pak-China Friendship Centre, Islamabad",
      links: [{ href: "/certificates/capital-youth-expo-2026-ai-challenge.pdf", label: "View Certificate" }],
    },
    {
      title: "NASA Space Apps Challenge 2026",
      distinction: "Galactic Problem Solver",
      period: "November 14–15, 2026",
      description: "Participated in collaborative problem-solving efforts addressing challenges on Earth and in space.",
      links: [{ href: "/certificates/nasa-space-apps-challenge-2026.pdf", label: "View Certificate" }],
    },
    {
      title: "Cybersecurity Hackathon — NUST (MCS)",
      period: "July 18, 2026",
      description: "Participated in a cybersecurity hackathon at NUST (MCS) focused on practical cybersecurity challenges in a competitive environment.",
    },
    {
      title: "Build the Future with AI — Innovation Hacks",
      period: "June 1–30, 2026",
      distinction: "Certificate of Participation",
      description: "Participated in Innovation Hacks’ global hackathon focused on building AI projects with code and no-code tools.",
      links: [{ href: "/certificates/build-the-future-with-ai-2026.png", label: "View Certificate" }],
    },
    {
      title: "National Hackathon — FAST University Islamabad Autocamp",
      period: "June 2026",
      links: [
        { href: "https://github.com/suhama101/fast-hackathon", label: "GitHub" },
        { href: "/certificates/national-ai-hackathon-2026-workshop.pdf", label: "View Certificate" },
      ],
      description:
        "Participated in the National Hackathon Autocamp at FAST University Islamabad — built and presented an AI-powered solution under competitive time constraints, collaborating with a team to deliver a working product. The certificate documents participation in the two-day Agentic AI Workshop held June 16–17, 2026.",
    },
    {
      title: "CUST Hackathon",
      period: "June 2026",
      links: [
        { href: "https://github.com/suhama101/-BidEngine", label: "GitHub" },
        { href: "/certificates/cust-hackathon-2026.jpg", label: "View Certificate" },
      ],
      description:
        "Participated in CUST Hackathon — built an AI-powered Bid Engine that automates bid generation and analysis using LLM integration; project repository available on GitHub.",
    },
    {
      title: "Evorozen Innovators Hackathon",
      period: "June 2026",
      links: [{ href: "https://evorozen-innovators-hackathon.devpost.com", label: "Devpost" }],
      description:
        "Participated in the Evorozen Innovators Hackathon — an online competitive event focused on building innovative AI and software solutions under time constraints.",
    },
    {
      title: "AI Hackathon — NUST (MCS)",
      period: "February 2026",
      description:
        "Participated in an AI Hackathon organised by NUST (MCS) — built and presented an AI-powered solution under time constraints, collaborating with a team to prototype and demo a working product.",
    },
  ],
};
