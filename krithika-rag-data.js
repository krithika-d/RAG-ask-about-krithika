/**
 * krithika-rag-data.js
 * Knowledge base for the "Ask about Krithika" recruiter widget.
 * Each entry is a self-contained, recruiter-facing answer chunk.
 * Edit this file to keep info current — no build step required.
 */
window.KRITHIKA_RAG_DATA = [
  {
    id: "about",
    tags: ["about", "who", "summary", "overview", "background", "intro", "bio"],
    title: "About Krithika",
    text: "Krithika Dharanikota is a Master's student in Computer Science at the University of Southern California (expected May 2026), with about two years of hands-on experience across three research labs building generative AI agents, LLM evaluation tooling, and the multi-modal data pipelines behind them. She's a second author on a CVPR 2026 dataset paper and works primarily in Python. Her background spans generative AI / LLM engineering, AI security & red-teaming, applied ML research, and full-stack software engineering."
  },
  {
    id: "education-usc",
    tags: ["education", "degree", "school", "university", "usc", "masters", "ms", "graduation", "when does she graduate"],
    title: "Education — M.S., USC",
    text: "Krithika is pursuing an M.S. in Computer Science at the University of Southern California, Los Angeles (Jun 2024 – May 2026), so she is on track to graduate in May 2026."
  },
  {
    id: "education-ssn",
    tags: ["education", "degree", "bachelor", "undergrad", "ssn", "college", "engineering", "india"],
    title: "Education — B.E., SSN College of Engineering",
    text: "She holds a B.E. in Computer Science & Engineering from SSN College of Engineering, Chennai, India (2020 – May 2024)."
  },
  {
    id: "contact",
    tags: ["contact", "email", "phone", "reach", "linkedin", "github", "connect", "hire her", "get in touch"],
    title: "Contact Information",
    text: "You can reach Krithika at dharanik@usc.edu or (213) 735-4979. She's on LinkedIn at linkedin.com/in/kdkota and GitHub at github.com/krithika-d. She's based in Los Angeles, CA."
  },
  {
    id: "skills-genai",
    tags: ["genai", "generative ai", "llm", "llms", "rag", "prompt engineering", "agents", "multi-agent", "anthropic", "claude", "mcp", "model context protocol", "deepseek", "mistral"],
    title: "Generative AI & LLM Skills",
    text: "Krithika works extensively with generative AI and LLMs: multi-agent LLM systems, AI agent prototyping, LLM evaluation and response scoring, prompt engineering, retrieval-augmented generation (RAG), and the Model Context Protocol (MCP). She has hands-on experience with the Anthropic API (Claude), DeepSeek, and Mistral across multiple projects."
  },
  {
    id: "skills-security",
    tags: ["security", "ai security", "red team", "red-teaming", "prompt injection", "jailbreak", "offensive security", "penetration testing", "pentest", "vulnerability", "cybersecurity"],
    title: "AI & Offensive Security Skills",
    text: "On the security side, Krithika has experience in LLM red-teaming, prompt injection and jailbreak testing, adversarial prompt mutation, model risk analysis, and secure response evaluation. Her offensive security background includes automated penetration testing, MulVAL attack-graph generation, Metasploit exploit validation, reinforcement-learning agents for vulnerability discovery (DQN, DDPG, AE-DDPG), and anti-spoofing / presentation-attack detection."
  },
  {
    id: "skills-ml",
    tags: ["machine learning", "ml", "deep learning", "computer vision", "cv", "nlp", "reinforcement learning", "rl", "pytorch", "tensorflow", "yolo", "opencv"],
    title: "ML / Computer Vision / RL Skills",
    text: "Her core ML toolkit includes PyTorch and TensorFlow, computer vision (YOLO, OpenCV), NLP, and reinforcement learning (DQN, DDPG, AE-DDPG). She has run controlled benchmarking studies, designed experiments, and built evaluation pipelines for ML models."
  },
  {
    id: "skills-engineering",
    tags: ["software engineering", "backend", "frontend", "full stack", "programming languages", "python", "java", "c++", "javascript", "sql", "react", "apis", "docker", "aws", "gcp", "tools", "tech stack"],
    title: "Engineering & Tools",
    text: "Languages: Python, C/C++, Java, JavaScript, SQL, C#, R. Backend & systems: REST APIs, FastAPI, Flask, Node.js, data pipelines, logging & monitoring, validation, debugging, SDLC. Cloud & tooling: AWS, GCP, Docker, Git, Streamlit, Linux. Web & frontend: React, Angular, HTML/CSS, Qlik Sense."
  },
  {
    id: "exp-ict",
    tags: ["experience", "job", "work history", "internship", "ict", "institute for creative technologies", "vision graphics lab", "cvpr", "dataset", "data pipeline", "blender"],
    title: "Experience — ML / GenAI Intern, USC Institute for Creative Technologies",
    text: "May 2025 – Dec 2025, Vision & Graphics Lab. Krithika is second author on ICTPolarReal, a CVPR 2026 dataset paper: she built the Python pipelines for multi-view image ingestion, validation, and transformation behind a 218-object, 1.2M+ image polarized reflection and material dataset (captured on an 8-camera, 346-light Light Stage). She automated Blender rendering, texture-mapping, and material-separation workflows, replacing manual per-object 3D asset handling, and designed geometry-aware validation checks plus logging, failure detection, and reproducibility safeguards that were adopted by other researchers on the team."
  },
  {
    id: "exp-isi",
    tags: ["experience", "job", "work history", "internship", "isi", "information sciences institute", "research", "agentic", "social agents", "influence operations", "multi-agent"],
    title: "Experience — AI Research Intern, USC Information Sciences Institute",
    text: "Jan 2025 – May 2025. Krithika supported research simulating benign and adversarial (influence-operation) LLM social agents on a networked platform to study emergent coordination — directly relevant to agentic-safety evaluation and behavioral red-teaming. She built the orchestration, logging, and results-analysis tooling for these experiments across multiple model backends, with reproducibility enforced through structured configs and version control."
  },
  {
    id: "exp-sca",
    tags: ["experience", "job", "work history", "software engineer", "student software engineer", "cinematic arts", "coldfusion", "web", "accessibility", "wcag"],
    title: "Experience — Student Software Engineer, USC School of Cinematic Arts",
    text: "Jul 2025 – May 2026 (current). Krithika owns maintenance and development of the school's entire portfolio of public websites — frontend, backend, and database layers — on an Adobe ColdFusion stack. She has remediated web accessibility errors identified by Deque axe audits, driving WCAG/ADA compliance across school web properties."
  },
  {
    id: "exp-powergrid",
    tags: ["experience", "job", "work history", "internship", "power grid", "india", "critical infrastructure", "fault detection"],
    title: "Experience — Software Engineering Intern, Power Grid Corporation of India Ltd.",
    text: "Jun 2023 – Aug 2023, Gurugram, India. Krithika developed real-time C++/Python fault-detection systems for national power-grid infrastructure (lightning-strike detection), improving detection accuracy by 87%. She also built monitoring and diagnostics workflows emphasizing reliability and operational safety, validated behavior under edge-case and failure scenarios with grid engineers, created Qlik Sense dashboards, and analyzed integration between PG DARPAN and SAP systems."
  },
  {
    id: "exp-ssn",
    tags: ["experience", "job", "work history", "internship", "ssn", "machine learning intern", "sarcasm detection", "nlp", "multilingual"],
    title: "Experience — Machine Learning Intern, SSN College of Engineering",
    text: "Jul 2023 – Dec 2023, Chennai, India. Krithika built multilingual sarcasm-detection models for code-mixed Tamil/Malayalam text using TF-IDF, MLP, and Random Forest. The system ranked 1st in Malayalam (F1 0.74) and 2nd in Tamil (F1 0.73) on the official FIRE 2023 shared-task leaderboard, and she is second author on the resulting publication."
  },
  {
    id: "project-purpleops",
    tags: ["project", "purpleops", "hackathon", "red team", "prompt injection", "llm evaluation", "streamlit"],
    title: "Project — PurpleOps (LLM Red-Teaming & Prompt-Injection Platform)",
    text: "A 24-hour hackathon build (May 2025). Krithika designed and shipped an LLM red-teaming and prompt-injection platform end-to-end in 24 hours using the Anthropic API (Claude), DeepSeek, and Mistral with MCP-based tooling. It runs multi-LLM pipelines for adversarial prompt mutation, attack simulation, and automated secure-response evaluation, scoring model responses against defined refusal and attack-success criteria, and is deployed on Streamlit cloud."
  },
  {
    id: "project-rl-pentest",
    tags: ["project", "reinforcement learning", "penetration testing", "research", "publication", "thesis", "dqn", "ddpg"],
    title: "Project — Automated Penetration Testing Using Reinforcement Learning",
    text: "Aug 2023 – May 2024, published in IAES IJ-AI 2025. Krithika benchmarked DQN, DDPG, and AE-DDPG agents for automated vulnerability detection in simulated networks using MulVAL attack graphs and Metasploit validation. Her AE-DDPG approach achieved 8.9x higher average reward and 22x faster convergence versus traditional approaches. She authored a 60+ page thesis documenting the protocol, metrics, and results."
  },
  {
    id: "project-spoofsense",
    tags: ["project", "spoofsense", "computer vision", "anti-spoofing", "face recognition", "attendance", "yolo"],
    title: "Project — SpoofSense (Anti-Spoofing Attendance Verification)",
    text: "Jul 2023 – Aug 2023. Krithika built a YOLOv5-based computer-vision system that detects phone-screen spoofing in a face-recognition attendance flow, reaching 78% detection accuracy. She annotated the training data using LabelImg and Roboflow."
  },
  {
    id: "publications",
    tags: ["publications", "papers", "research", "published", "cvpr", "journal", "author"],
    title: "Publications",
    text: "Krithika has three publications: (1) Yang, J., Dharanikota, K., Jia, E., Chen, H., Zhao, Y. \"ICTPolarReal: A Polarized Reflection and Material Dataset of Real-World Objects,\" CVPR 2026 (second author). (2) Jaganathan, S., Latha, M.K., Dharanikota, K. \"Design and Analysis of Reinforcement Learning Models for Automated Penetration Testing,\" IAES International Journal of Artificial Intelligence, 2025. (3) Krishnan, D., Dharanikota, K., Bharathi, B. \"Cross-Linguistic Sarcasm Detection in Tamil and Malayalam: A Multilingual Approach,\" FIRE 2023."
  },
  {
    id: "fit-genai-engineer",
    tags: ["genai engineer", "generative ai engineer", "llm engineer", "fit", "good candidate", "role fit", "why hire"],
    title: "Fit for: Generative AI / LLM Engineer roles",
    text: "For GenAI/LLM engineering roles, Krithika brings direct experience building multi-agent LLM systems, RAG pipelines, and evaluation tooling against the Anthropic API (Claude), DeepSeek, and Mistral — including shipping a full multi-LLM platform (PurpleOps) in 24 hours. Her research work orchestrating LLM-powered social agents at USC ISI adds experience with agent coordination and behavior analysis, and her data-pipeline work at USC ICT shows she can take a generative-AI project from prototype to a reproducible, production-quality pipeline (CVPR 2026 publication)."
  },
  {
    id: "fit-ai-security",
    tags: ["ai security engineer", "security researcher", "red teamer", "fit", "good candidate", "role fit", "why hire"],
    title: "Fit for: AI Security / Red-Teaming roles",
    text: "For AI security roles, Krithika has direct red-teaming experience: prompt injection and jailbreak testing, adversarial prompt mutation, and secure-response evaluation across multiple LLM backends (PurpleOps). Her published thesis benchmarking reinforcement-learning agents (DQN, DDPG, AE-DDPG) for automated penetration testing — with AE-DDPG achieving 8.9x higher reward and 22x faster convergence — demonstrates rigorous, research-grade offensive security work, backed by a peer-reviewed publication."
  },
  {
    id: "fit-ml-research",
    tags: ["ml engineer", "research engineer", "applied scientist", "fit", "good candidate", "role fit", "why hire"],
    title: "Fit for: ML / Research Engineer roles",
    text: "For ML and research engineering roles, Krithika has two years across three research labs, is second author on a CVPR 2026 paper, and has built the validated, reproducible Python data pipelines behind a 1.2M+ image dataset. She combines strong experimental rigor (structured configs, logging, reproducibility safeguards) with breadth across computer vision, NLP, and reinforcement learning, and has a track record of publishing her work (3 papers)."
  },
  {
    id: "fit-software-engineer",
    tags: ["software engineer", "swe", "full stack engineer", "fit", "good candidate", "role fit", "why hire"],
    title: "Fit for: Software Engineer roles",
    text: "For general software engineering roles, Krithika owns a full production web stack (frontend, backend, database) for USC School of Cinematic Arts, including accessibility remediation to WCAG/ADA standards. She's built REST APIs with FastAPI/Flask, real-time C++/Python systems for critical infrastructure (87% improvement in fault-detection accuracy at Power Grid Corporation of India), and is comfortable across Python, Java, C/C++, JavaScript, SQL, React, Docker, AWS, and GCP."
  },
  {
    id: "strengths-summary",
    tags: ["strengths", "why hire", "highlights", "standout", "unique", "what makes her different", "elevator pitch"],
    title: "Key Strengths / Why Consider Her",
    text: "Three things stand out: (1) Research depth with real output — 3 publications including a CVPR 2026 paper, as second author, not just coursework. (2) Breadth across GenAI/LLM engineering, AI security/red-teaming, and applied ML/CV/RL — she can move between building agentic systems and stress-testing them. (3) End-to-end delivery — from a 24-hour hackathon platform (PurpleOps) to a production data pipeline behind a published dataset to a full ColdFusion web stack she owns solo. She's currently completing an M.S. in Computer Science at USC, on track to graduate May 2026."
  },
  {
    id: "availability",
    tags: ["availability", "when can she start", "graduate", "timeline", "current role", "notice period"],
    title: "Availability / Timeline",
    text: "Krithika is currently a Student Software Engineer at USC School of Cinematic Arts (through May 2026) while completing her M.S. in Computer Science at USC, expected to graduate May 2026. For specific availability or start-date questions, it's best to reach out directly at dharanik@usc.edu."
  }
];
