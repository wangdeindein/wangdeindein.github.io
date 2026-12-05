/**
 * data.en.js
 * English version of all personal data — edit this file to update the English content
 */

/* ============================================================
   Profile
   ============================================================ */
const PROFILE = {
  nameChar: "王",
  fullName: "Lory Wang",
  altName: "王毓鈴", // optional secondary name, shown under the full name
  displayName: "Medicine × Informatics × AI",
  role: "Nurse Practitioner × Clinical AI Developer",
  dept: "Surgical Ward, National Taiwan University Cancer Center",
  heroTagline: "Clinical Care × Artificial Intelligence",
  heroSub:
    "From the surgical ward at Wan Fang Hospital to surgical oncology at National Taiwan University Cancer Center, and from self-taught programming to award-winning AI projects — building healthcare AI from a frontline clinician's perspective.",
  footerQuote: "Making healthcare smarter and technology more humane.",
  stats: [
    { num: "16+", lbl: "Years of Clinical Experience" },
    { num: "5", lbl: "Competition Awards" },
    { num: "4", lbl: "Publications" },
  ],
  tags: [
    { label: "Surgical / Oncology Care", green: true },
    { label: "Surgical Nurse Practitioner", green: true },
    { label: "Evidence-Based Medicine", green: false },
    { label: "ACLS", green: false },
    { label: "Point-of-Care Ultrasound", green: false },
    { label: "Clinical Workflow Optimization", green: false },
    { label: "AI Integration in Healthcare", green: false },
    { label: "Data Analysis", green: false },
    { label: "Data Science", green: false },
    { label: "Machine Learning", green: false },
    { label: "Image Recognition", green: false },
    { label: "Natural Language Processing", green: false },
    { label: "Photography & Video Editing", green: false },
    { label: "Python", green: false },
    { label: "JavaScript", green: false },
    { label: "React", green: false },
    { label: "Next.js", green: false },
    { label: "SQL", green: false },
    { label: "Figma", green: false },
    { label: "Photoshop", green: false },
    { label: "Final Cut Pro", green: false },
    { label: "IELTS 7.0 (CEFR C1)", green: false },
  ],
  contacts: [
    {
      icon: "🎓",
      text: "PhD Program, Graduate Institute of Networking and Multimedia, NTU (entering 2027)",
    },
    { icon: "🎓", text: "MSN, Nurse Practitioner Track, School of Nursing, NTU" },
    { icon: "🏥", text: "Surgical Nurse Practitioner, NTU Cancer Center" },
    { icon: "💻", text: "Clinical Workflow Optimization & AI in Healthcare" },
  ],
  // Digital business card (shown below the avatar)
  nameCard: [
    { label: "Digital Business Card", href: "https://lynkyou.com/@lory-wang?lang=en" },
  ],
};

/* ============================================================
   Education
   ============================================================ */
const EDU_DATA = [
  {
    year: "2027–",
    title:
      "PhD Program, Graduate Institute of Networking and Multimedia, College of Electrical Engineering and Computer Science, National Taiwan University (NTU)",
    desc: "Entering 2027. Research focus: artificial intelligence in healthcare, building on hands-on experience deploying medical AI in clinical settings.",
    dot: "",
  },
  {
    year: "2026",
    title: "IELTS Academic 7.0 (CEFR C1)",
    desc: "IELTS Academic overall band 7.0 (Listening 6.5 / Reading 7.0 / Writing 6.0 / Speaking 7.5), equivalent to CEFR C1. Test date: September 2026.",
    dot: "",
  },
  {
    year: "2018–2021",
    title:
      "Master of Science in Nursing (Nurse Practitioner Track), School of Nursing, College of Medicine, National Taiwan University",
    desc: "Master's thesis: “Salivary Flow Rate, Xerostomia, and Oral Health in Patients with Stage 5 Chronic Kidney Disease.” Built strong clinical reasoning and research skills, laying the groundwork for interdisciplinary research.",
    dot: "",
    externalUrl: "https://doi.org/10.6342/NTU202100563",
    linkLabel: "Master's Thesis DOI: 10.6342/NTU202100563",
  },
  {
    year: "2006–2010",
    title: "Bachelor of Science in Nursing, College of Nursing, Taipei Medical University",
    desc: "Foundation in clinical nursing practice.",
    dot: "",
  },
  {
    year: "2003–2006",
    title: "Kaohsiung Municipal Kaohsiung Girls' Senior High School",
    desc: "",
    dot: "",
  },
];

/* ============================================================
   Clinical Experience
   ============================================================ */
const WORK_DATA = [
  {
    year: "2026",
    title: "Advanced Cardiovascular Life Support (ACLS)",
    desc: "Completed the ACLS provider course on September 20, 2026 (certificate in process).",
    dot: "work",
  },
  {
    year: "2026",
    title: "Principal Investigator, NTUCC Intramural Research Project",
    desc: "“Generative AI for Breast Cancer Patient Education: Improving the Timeliness and Accuracy of Responses,” advised by Assistant Professor Shao-Yuan Lo (Department of Computer Science and Information Engineering, NTU). Project period: January–December 2026.",
    dot: "work",
    evidence: {
      subtitle: "PI Documentation",
      images: [
        {
          src: "./img/ntuccResearch.png",
          caption: "Intramural research project PI certificate",
        },
      ],
    },
  },
  {
    year: "2026",
    title: "AI in Smart Healthcare Workshop, Taipei Medical University",
    desc: "Three-day workshop (April 25 – May 9, 2026). Built a simulated bedside monitoring system for fall prevention and real-time vital-sign detection.",
    dot: "work",
    evidence: {
      subtitle: "Workshop Participation Certificate",
      images: [
        { src: "./img/aiCamp.png", caption: "Workshop participation certificate" },
        { src: "./img/aiCamp_01.JPG", caption: "Workshop photo" },
      ],
    },
  },
  {
    year: "2026",
    title: "Surgical Data Science Symposium, National Taiwan University Hospital",
    desc: "Attended the Department of Surgery symposium on data science (March 14, 2026), covering how big data and AI are transforming medicine.",
    dot: "work",
    evidence: {
      subtitle: "Symposium Participation Certificate",
      images: [
        { src: "./img/dataCamp_01.png", caption: "Symposium participation certificate" },
        { src: "./img/dataCamp_02.png", caption: "Symposium participation certificate" },
        { src: "./img/2026_dataCamp_01.JPG", caption: "Symposium photo" },
        { src: "./img/2026_dataCamp_02.JPG", caption: "Symposium photo" },
      ],
    },
  },
  {
    year: "2023",
    title: "Advanced Cardiovascular Life Support (ACLS)",
    desc: "Completed the ACLS provider course on June 11, 2023.",
    dot: "work",
    evidence: {
      subtitle: "ACLS Course Completion Certificate",
      images: [{ src: "./img/ACLS.png", caption: "ACLS completion certificate" }],
    },
  },
  {
    year: "2023",
    title: "2022 Post-San Antonio Breast Cancer Symposium, Northern Taiwan",
    desc: "Attended on January 8, 2023, as part of ongoing continuing education in breast medicine.",
    dot: "work",
    evidence: {
      subtitle: "Conference Participation Certificate",
      images: [
        {
          src: "./img/breastConference_02.png",
          caption: "Conference participation certificate",
        },
        {
          src: "./img/breastConference.jpg",
          caption: "Conference participation certificate",
        },
      ],
    },
  },
  {
    year: "2021",
    title: "Point-of-Care Ultrasound (POCUS) Competency",
    desc: "Completed the Taiwan Association of Hospital Medicine POCUS workshop and passed the hands-on competency assessment (November 14, 2021).",
    dot: "work",
    evidence: {
      subtitle: "Ultrasound Workshop Competency Certificate",
      images: [
        {
          src: "./img/sono.png",
          caption: "Workshop completion and competency assessment certificate",
        },
      ],
    },
  },
  {
    year: "2021 – Present",
    title: "Surgical Nurse Practitioner, National Taiwan University Cancer Center (NTUCC)",
    desc: "Joined NTUCC after completing the MSN. Focus areas: postoperative assessment in surgical oncology, clinical judgment in complex cases, and multidisciplinary collaboration. Learned programming, machine learning, and applied AI independently while working full-time, and developed several award-winning clinical informatics tools.",
    dot: "work",
  },
  {
    year: "2020",
    title: "Surgical Nurse Practitioner Certification",
    desc: "Certified as a Surgical Nurse Practitioner while in the MSN Nurse Practitioner track at National Taiwan University.",
    dot: "work",
  },
  {
    year: "2018",
    title:
      "Registered Nurse (N3) & Clinical Preceptor, Taipei Municipal Wan Fang Hospital",
    desc: "Over eight years on the General Surgery Ward (2010–2018), advanced from new graduate nurse to N3 and served as clinical preceptor for new staff and nursing students.",
    dot: "work",
  },
  {
    year: "2016",
    title: "Long-Term Care Training in Saku, Nagano, Japan",
    desc: "Selected for Taipei Medical University's Outstanding Nursing Talent Program. Completed long-term care training in Japan (November 7–25, 2016) and presented the outcomes after returning to Taiwan.",
    dot: "work",
    evidence: {
      subtitle: "Japan Training Documents",
      images: [
        { src: "./img/jp_training_01.png", caption: "Selection letter" },
        { src: "./img/jp_training_02.png", caption: "Training in Japan" },
        { src: "./img/jp_training_03.png", caption: "Outcome presentation" },
      ],
    },
  },
  {
    year: "2015",
    title: "Clinical Ladder Level III (N3)",
    desc: "Advanced to Clinical Ladder Level III at Taipei Municipal Wan Fang Hospital.",
    dot: "work",
    evidence: {
      subtitle: "Clinical Ladder Level III (N3) Certificate",
      images: [
        {
          src: "./img/N3.png",
          caption: "Taipei Municipal Wan Fang Hospital N3 certificate",
        },
      ],
    },
  },
  {
    year: "2014",
    title: "Evidence-Based Medicine (EBM) Instructor",
    desc: "Completed the hospital's EBM instructor training workshop and was certified as an EBM instructor at Taipei Municipal Wan Fang Hospital (October 20, 2014).",
    dot: "work",
    evidence: {
      subtitle: "EBM Instructor Training Certificate",
      images: [
        {
          src: "./img/ebm.png",
          caption: "EBM instructor training certificate",
        },
      ],
    },
  },
  {
    year: "2014",
    title: "Case Report Accreditation, Taiwan Nurses Association",
    desc: "Nursing case report passed review by the Taiwan Nurses Association.",
    dot: "work",
    evidence: {
      subtitle: "Case Report Approval Certificate",
      images: [
        { src: "./img/caseReport.png", caption: "Case report approval certificate" },
      ],
    },
  },
  {
    year: "2013",
    title: "Oncology Nursing Training Course",
    desc: "Completed the oncology nursing training course at Taipei Municipal Wan Fang Hospital.",
    dot: "work",
    evidence: {
      subtitle: "Oncology Nursing Certificate of Completion",
      images: [
        {
          src: "./img/oncologyTraining.png",
          caption: "Oncology Nursing Training Course certificate of completion",
        },
      ],
    },
  },
  {
    year: "2013",
    title: "Clinical Ladder Level II (N2)",
    desc: "Advanced to Clinical Ladder Level II at Taipei Municipal Wan Fang Hospital.",
    dot: "work",
    evidence: {
      subtitle: "Clinical Ladder Level II (N2) Certificate",
      images: [
        {
          src: "./img/N2.png",
          caption: "Taipei Municipal Wan Fang Hospital N2 certificate",
        },
      ],
    },
  },
  {
    year: "2012",
    title: "Clinical Ladder Level I (N1)",
    desc: "Advanced to Clinical Ladder Level I at Taipei Municipal Wan Fang Hospital.",
    dot: "work",
    evidence: {
      subtitle: "Clinical Ladder Level I (N1) Certificate",
      images: [
        {
          src: "./img/N1.png",
          caption: "Taipei Municipal Wan Fang Hospital N1 certificate",
        },
      ],
    },
  },
  {
    year: "2010",
    title: "Registered Nurse, General Surgery Ward, Taipei Municipal Wan Fang Hospital",
    desc: "Began clinical practice after earning a BSN and RN license.",
    dot: "work",
  },
];

/* ============================================================
   Teaching
   ============================================================ */
const TEACH_DATA = [
  {
    year: "2022–Present",
    title: "Clinical Nursing Preceptor, NTUCC",
    desc: "Certified as a clinical nursing preceptor; mentors clinical nurses.",
    dot: "teach",
    evidence: {
      subtitle: "Supporting Documents",
      images: [
        {
          src: "./img/2022_clinical_metntor.png",
          caption: "Clinical nursing preceptor certificate",
        },
      ],
    },
  },
  {
    year: "2026",
    title: "Teaching Assistant, Taipei Medical University",
    desc: "Assisted with an interdisciplinary undergraduate course on clinician–patient communication.",
    dot: "teach",
    evidence: {
      subtitle: "Supporting Documents",
      images: [
        { src: "./img/2026_teach_01.png", caption: "Teaching certificate" },
        { src: "./img/2026_teach_02.png", caption: "Teaching certificate" },
      ],
    },
  },
  {
    year: "2019–2020",
    title: "Teaching Assistant, School of Nursing, National Taiwan University",
    desc: "Supported teaching and course administration for the undergraduate course “Physical Examination and Assessment.”",
    dot: "teach",
    evidence: {
      subtitle: "Supporting Documents",
      images: [
        {
          src: "./img/2019_teach.png",
          caption: "Certificate of appreciation for teaching assistantship",
        },
      ],
    },
  },
  {
    year: "2018",
    title: "Clinical Instructor for International Graduate Students",
    desc: "Supervised clinical observation for international MSN students from Taipei Medical University, teaching in English and Mandarin.",
    dot: "teach",
    evidence: {
      subtitle: "Supporting Documents",
      images: [{ src: "./img/2018_teach.png", caption: "Course schedule" }],
    },
  },
  {
    year: "2017",
    title: "Clinical Instructor for International Exchange Students",
    desc: "Provided clinical teaching for international exchange students visiting through Taipei Medical University.",
    dot: "teach",
    evidence: {
      subtitle: "Supporting Documents",
      images: [{ src: "./img/2017_teach.png", caption: "Course schedule" }],
    },
  },
  {
    year: "2015",
    title: "Clinical Instructor Certification",
    desc: "Certified as a clinical instructor at Taipei Municipal Wan Fang Hospital under the national teaching hospital program.",
    dot: "teach",
  },
];

/* ============================================================
   Awards & Achievements
   ============================================================ */
const ACH_DATA = [
  {
    year: "2026",
    icon: "🏆",
    name: "AI Q&A System for Breast Cancer Patient Education",
    org: "2026 Taiwan AI Impact Awards (IT Matters Awards), CommonWealth Magazine",
    badge: "Social Impact Award",
    btype: "award",
    detail: {
      background:
        "Breast cancer is the most common cancer among women in Taiwan, with treatment spanning surgery, chemotherapy, radiotherapy, targeted therapy, and endocrine therapy. A retrospective analysis of real patient questions at the Breast Medical Center found that over 80% were recurring questions answerable with standardized patient-education guidelines. At night and on holidays, with no timely, trustworthy source of education, patients often turn to online searches, widening information gaps and heightening anxiety.",
      contribution:
        "Project contact; contributed to system development and evaluation. The system uses a three-stage RAG architecture — intent understanding → two-tier semantic retrieval → controlled generation. It answers only from a knowledge base reviewed by clinical experts and applies a confidence threshold: when no reliable source is found, it declines to answer and directs patients to consult the care team. De-identified interaction logs and per-question rating feedback form an iterative “use → feedback → improve” cycle.",
      outcome:
        "In a systematic evaluation of 300 real patient questions: overall response appropriateness of 98.0% (95% CI 95.7–99.1%), retrieval Hit@k of 98.7%, and zero unsafe answers. Has answered more than 2,000 real patient questions in clinical use. Awarded the Social Impact Award at the 2026 Taiwan AI Impact Awards (ceremony: November 30, 2026).",
      tech: [
        "RAG",
        "LLM",
        "Vector Semantic Search",
        "Open-Source Models",
        "Traditional Chinese NLP",
      ],
      name: "CommonWealth Magazine Award Coverage",
      externalUrl: "https://www.cw.com.tw/article/5143858",
      images: [
        { src: "./img/itmatters_03.jpg", caption: "Social Impact Award trophy" },
        { src: "./img/itmatters_01.jpg", caption: "Award ceremony: team receiving the award" },
        { src: "./img/itmatters_02.jpg", caption: "Award ceremony: team photo" },
      ],
    },
  },
  {
    year: "2026",
    icon: "🏆",
    name: "Next-Generation AI Care: An Intelligent Medical Robot Based on Multimodal Technology and Decision Support",
    org: "2026 Next-Generation Smart Care Competition: AI for Health",
    badge: "Bronze Award",
    btype: "award",
    detail: {
      background:
        "As multimodal AI matures, intelligent medical robots have become an important avenue for improving the quality of care. This project integrates multimodal inputs — speech, images, and text — to build a prototype intelligent medical robot that supports nursing decision-making.",
      contribution:
        "Responsible for system architecture design, multimodal data integration logic, and development of the nursing decision-support module. Combined a large language model with a clinical knowledge graph to implement a three-layer structured output: recommendation, rationale, and precautions.",
      outcome:
        "Won the Bronze Award, demonstrating the feasibility of multimodal AI in clinical nursing.",
      tech: ["Python", "Multimodal LLM", "Knowledge Graph", "RAG"],
      externalUrl: "https://youtu.be/KPBrkZ4PGlQ",
      images: [
        { src: "./img/2026_award.png", caption: "Competition certificate (Bronze Award)" },
        { src: "", caption: "System demo photo" },
        { src: "", caption: "Event photo" },
      ],
    },
  },
  {
    year: "2026",
    icon: "❤️",
    name: "Superintendent's Commendation",
    org: "NTUCC Superintendent's Commendation",
    badge: "Outstanding Service",
    btype: "heart",
    detail: {
      background:
        "Nominated by supervisors to recognize an employee's quality of care and professionalism.",
      contribution:
        "Consistently provided attentive, professional, and compassionate patient-centered postoperative care on the NTUCC surgical ward.",
      outcome:
        "Recognized for five consecutive years of dedicated service (2021–2026).",
      tech: [],
      images: [
        {
          src: "./img/goodPerform.PNG",
          caption: "Superintendent's Commendation (Outstanding Service)",
        },
      ],
    },
  },
  {
    year: "2025",
    icon: "🏆",
    name: "AI Chatbot for Breast Cancer Patient Education",
    org: "Chunghwa Telecom Smart Innovation Applications Competition",
    badge: "Potential Product Award",
    btype: "award",
    detail: {
      background:
        "Patients often have many questions after breast cancer surgery, but limited nursing staff cannot always respond promptly. Built around a large language model, this system is an intelligent Q&A chatbot covering breast cancer surgery and treatment, available to patients for self-service 24/7.",
      contribution:
        "Handled the entire process end to end — from requirements interviews and data collection to prompt engineering and front-end/back-end integration. Tuned the response logic to breast cancer nursing scenarios so that outputs align with clinical guidelines and are easy for patients to understand.",
      outcome:
        "Won the Potential Product Award; judges recognized its commercial potential and clinical value.",
      tech: ["LLM", "Prompt Engineering", "RAG", "JavaScript"],
      name: "Competition Showcase Website",
      externalUrl: "https://ntucchelper.onrender.com/",
      images: [
        {
          src: "./img/2025_award_02.png",
          caption: "Competition certificate (Potential Product Award)",
        },
        { src: "./img/2025_award_02_01.png", caption: "Competition poster" },
      ],
    },
  },
  {
    year: "2025",
    icon: "🏆",
    name: "Automated Patient Education System Integrating Google Apps Script and the LINE API",
    org: "2025 NTU Resilience Hackathon",
    badge: "Best Lean Optimization Award",
    btype: "award",
    detail: {
      background:
        "Preoperative education relied on notifying patients manually, one by one — a time-consuming process prone to omissions. This system connects to hospital scheduling data and automatically pushes personalized education messages to patients via LINE at specific times before surgery.",
      contribution:
        "Used Google Apps Script as the back end, integrated the LINE Messaging API, and designed the trigger logic and message templates. Integrated Google Sheets as a lightweight database so nurses can maintain patient data directly in a spreadsheet.",
      outcome:
        "Won the Best Lean Optimization Award. The system is deployed on the breast surgery ward at NTUCC, automatically serving dozens of patients each month.",
      tech: [
        "Google Apps Script",
        "LINE Messaging API",
        "Google Sheets",
        "JavaScript",
      ],
      images: [
        {
          src: "./img/2025_award_01.jpg",
          caption: "Competition certificate (Best Lean Optimization Award)",
        },
      ],
    },
  },
  {
    year: "2024",
    icon: "🏆",
    name: "Automated Pre-Operative Information Collection and Patient Education for Breast Surgery",
    org: "Oral Presentation Competition, Taiwan Association of Thoracic and Cardiovascular Surgery & Taiwan Association of Nurse Practitioners",
    badge: "Silver Award",
    btype: "award",
    detail: {
      background:
        "Collecting preoperative patient information was cumbersome, with traditional paper forms or manual phone confirmation consuming substantial nursing time. This study designed an automated information-collection workflow that uses algorithms to assess patient status and automatically assign personalized education content.",
      contribution:
        "Designed and implemented the data-collection forms, automated decision logic, and education-content delivery mechanism. Wrote data-processing scripts in Python and combined Google Forms with Apps Script to build an end-to-end automated workflow.",
      outcome:
        "Won the Silver Award; the workflow serves as a replicable model for nursing informatics.",
      tech: ["Python", "Google Apps Script", "Google Forms", "Workflow Automation"],
      images: [
        { src: "./img/2024_award.png", caption: "Competition certificate (Silver Award)" },
        { src: "./img/2024_award_03.png", caption: "Poster content" },
        { src: "./img/2024_award_01.jpg", caption: "Oral presentation photo" },
        { src: "./img/2024_award_02.jpg", caption: "Oral presentation photo" },
      ],
    },
  },
  {
    year: "2022–2025",
    icon: "❤️",
    name: "Patient Commendations",
    org: "NTUCC Patient Commendations",
    badge: "Recognized Every Year",
    btype: "heart",
    detail: {
      background:
        "Submitted to the hospital by patients or their families to recognize a nurse's care during hospitalization.",
      contribution:
        "Provided attentive, compassionate postoperative care on the NTUCC surgical ward, explained clearly when patients had questions, and built strong nurse–patient relationships.",
      outcome:
        "Received patient commendations every year since 2022.",
      tech: [],
      images: [
        { src: "./img/fromPatient/001.jpg", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/002.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/003.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/004.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/005.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/006.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/007.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/008.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/009.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/010.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/011.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/012.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/013.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/014.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/015.png", caption: "Patient commendation letter" },
        { src: "./img/fromPatient/016.png", caption: "Patient commendation letter" },
      ],
    },
  },
];

/* ============================================================
   Skills
   ============================================================ */
const SKILLS_DATA = [
  {
    group: "Clinical Expertise",
    skills: [
      ["Oncology & Surgical Care", 95],
      ["ACLS", 95],
      ["Point-of-Care Ultrasound", 85],
      ["Evidence-Based Medicine", 85],
    ],
  },
  {
    group: "Programming Languages",
    skills: [
      ["Python", 80],
      ["JavaScript", 72],
      ["HTML / CSS", 65],
      ["React", 52],
      ["Next.js", 52],
      ["SQL", 50],
    ],
  },
  {
    group: "Data Science / Machine Learning / AI",
    skills: [
      ["Data Analysis & Data Science", 85],
      ["Machine Learning Fundamentals", 80],
      ["Image Analysis", 70],
      ["Natural Language Processing", 90],
      ["LLM Applications", 90],
      ["Deep Learning", 40],
    ],
  },
  {
    group: "Tools & Integration",
    skills: [
      ["Digital Media Production (Photoshop / Final Cut Pro)", 95],
      ["UI/UX Visual Design (Figma)", 80],
      ["Workflow Automation (Selenium / Google Apps Script)", 95],
      ["RESTful API Integration & Development", 82],
      ["Git & GitHub", 85],
    ],
  },
];

/* ============================================================
   Clinical Implementation Projects
   ─────────────────────────────────────────────────────────────
   externalUrl → external project link (YouTube, GitHub, Google Forms…)
                 If set: a prominent link button appears below the gallery in the modal
                 No images but externalUrl set: the gallery is replaced by a large link card
                 Leave as "" to hide the link
   images array: each item is { src, caption }
     src     → screenshot path, e.g. "img/project1-form.png"
               An empty string "" shows a gray placeholder to fill in later
     caption → caption text shown below the image
   ============================================================ */
const CLINICAL_PROJECTS = [
  {
    icon: "💻",
    title:
      "CareForU: Treatment Companion App for Breast Cancer Patients (In Development)",
    tag: "Full-Stack Development",
    tagColor: "green",
    desc: "A mobile-first companion app for breast cancer patients built with React 19 + Vite, integrating a symptom diary, medication reminders, a treatment timeline, stage-specific patient education, and AI chat Q&A. The back end is built with Express + Prisma/MySQL and supports dual-role authentication for patients and staff; the front end and back end are deployed as separate services on Railway.",
    tech: [
      "React 19 / Vite / React Router",
      "Express + Prisma (MySQL)",
      "JWT Dual-Role Authentication",
      "RAG Education Chatbot Integration",
      "Vitest + Supertest",
      "Separate Front-End and Back-End Services on Railway",
    ],
    name: "CareForU",
    externalUrl: "https://web-production-13578.up.railway.app/login",
    detail: {
      problem:
        "Throughout the treatment journey (symptom changes, medications, follow-up visits, patient education), breast cancer patients lack an integrated tool for day-to-day support: they are unsure whether new symptoms should be reported, often forget medications, and find educational information scattered across channels, making it hard to locate content relevant to their current treatment stage.",
      solution:
        "1. Integrated patient-journey interface: a mobile-first patient app built with React 19 + Vite, with five bottom-navigation tabs (Home, Calendar, Diary, Treatment Updates, Me) and Chinese–English language switching.\n2. Symptom diary with triage alerts: when patients log side effects or symptoms, built-in front-end rules immediately flag red-flag symptoms (bleeding, dyspnea, chest pain), fever ≥38°C, or severe vomiting, diarrhea, or pain as “needs attention” and indicate that the case manager has been notified. These triage rules are explicitly designed to go live only after review and approval by the clinical team, so unvalidated rules cannot directly influence patients' judgment.\n3. Medication reminders and treatment timeline: integrates medication schedules with daily intake logs and visualizes the treatment course as a timeline, proactively presenting relevant educational content at each treatment stage.\n4. Task-appropriate AI integration: patient chat Q&A connects to the hospital's existing EVE patient-education chatbot platform (retrieval-based RAG Q&A), while structured tasks such as summarizing care notes call an Ollama Cloud large language model directly for one-off summaries, rather than applying a single RAG pipeline to every task.\n5. Full-stack back end: an API back end built with Express + Prisma/MySQL, supporting JWT authentication and permission separation for patient and staff roles, plus staff-side messaging and case management features.\n6. Testable architecture: major back-end routes are covered by Vitest + Supertest tests; the static front end and the back-end API are deployed as separate services on Railway.",
      impact:
        "1. Extended companion care: patients can check their personalized treatment timeline and educational information while waiting for appointments or after returning home, reducing reliance on any single education channel.\n2. Safety built into the architecture: although the symptom triage rules still await formal approval by the clinical team, the red-flag logic and pending-review mechanism are already built into the system architecture, reflecting a gradual, patient-safety-first rollout rather than rushing unvalidated clinical rules into use.\n3. Maintainability: all data access goes through swappable modules, so switching the front end from mock data to the real API requires no UI code changes, reducing integration risk.",
      images: [
        { src: "./img/careforu_01.png", caption: "Staff back-office interface" },
        { src: "./img/careforu_02.png", caption: "Patient app screen" },
      ],
    },
  },
  {
    icon: "💻",
    title:
      "Shared Decision-Making (SDM) System for Breast Surgery (2027 Intramural Grant Proposal Submitted)",
    tag: "Full-Stack Development",
    tagColor: "green",
    desc: "A React-based shared decision-making (SDM) support system for breast cancer surgery, covering two decision scenarios: surgical options for ductal carcinoma in situ (DCIS), and partial vs. total mastectomy with sentinel lymph node biopsy. It integrates a branching interactive questionnaire, text-to-speech narration with captions, YouTube education videos, an AI Q&A chatbot, and the internationally used Decisional Conflict Scale (DCS) to help patients make fully informed treatment choices that suit them best.",
    tech: [
      "React 18 / React Router",
      "Web Speech API",
      "YouTube IFrame API",
      "Google Apps Script",
      "GitHub Actions CI/CD",
    ],
    name: "Breast Surgery SDM System",
    externalUrl: "https://ntuccbreast.github.io/qa_sdm/",
    detail: {
      problem:
        "When choosing a surgical approach (e.g., surgery for DCIS, or breast-conserving partial mastectomy vs. total mastectomy), breast cancer patients face short clinic visits and large volumes of verbal information from inconsistent sources. Patients often decide hastily before clarifying their own values (the importance of appearance, willingness to accept reoperation and the burden of radiotherapy), which can lead to decisional conflict or regret afterward.",
      solution:
        "1. Branching interactive questionnaire: based on the decision topic the patient selects (DCIS surgical options / partial vs. total mastectomy), dynamically guides the patient along the corresponding scenario-based Q&A path; each question is paired with education videos and pop-up hints explaining medical terms and risks.\n2. Synchronized narration and captions: uses the browser's Web Speech API to read each step aloud, with a custom sentence-level caption synchronization algorithm and speed calibration for iOS speech behavior, so that patients with low literacy and older patients can follow the content. Videos and narration must be completed before moving on, preventing patients from skipping key information.\n3. Values-conflict detection: back-end logic compares the patient's stated preference for appearance and breast preservation with their actual acceptance of reoperation risk and of radiotherapy scheduling and side effects; if the two conflict, a conflict-clarification card automatically appears to guide the patient through a final trade-off, rather than simply issuing a recommendation.\n4. AI Q&A chatbot: connects to a custom-built chatbot API that answers personalized questions in real time based on the decision topic and scenario the patient is currently viewing, with an on-screen medical disclaimer.\n5. Decision results and tracking: on completion, automatically generates a personalized recommendation page summarizing the patient's choices, and syncs the Q&A history and selections back to a Google Sheet through a Google Apps Script web app. A built-in 16-item Decisional Conflict Scale (O'Connor 1993, Chinese version) lets patients self-assess their decisional confidence, serving as a quantitative measure of system effectiveness.\n6. Automatically built and deployed to GitHub Pages via GitHub Actions, so the live version updates as soon as code is pushed.",
      impact:
        "1. A single source of patient education: a standardized interactive flow replaces verbal education that varies from clinician to clinician, ensuring every patient receives consistent and complete information on surgical options.\n2. Informed decision-making: the values-conflict detection mechanism helps patients recognize, before deciding, any gap between their preferences and the practical burdens involved, reducing decision regret.\n3. Quantifiable evaluation: adopting the internationally used DCS lets clinicians track changes in patients' decisional confidence with a standardized instrument, rather than judging educational effectiveness by subjective impression.\n4. Extended real-time education support: the AI chatbot lets patients obtain personalized answers while waiting or after returning home, reducing the burden on clinical staff of repeatedly answering basic questions.",
      images: [
        { src: "", caption: "Branching questionnaire and education video screen" },
        { src: "", caption: "Values-conflict clarification card screen" },
        { src: "", caption: "AI chatbot interaction screen" },
      ],
    },
  },
  {
    icon: "💻",
    title:
      "Breast Reconstruction Clinic Intake Form with Automated English Medical Records",
    tag: "Full-Stack Development",
    tagColor: "green",
    desc: "A full-stack web application built with React (Vite) + FastAPI. Patients complete a multi-step Chinese intake form on a phone or tablet, with responses written automatically to a Google Sheet; once staff log in to the back office and add physical examination findings, the system instantly translates the content into a complete English medical record that can be copied into the hospital's EMR with one click.",
    tech: [
      "React (Vite)",
      "FastAPI",
      "Google Sheets API",
      "Docker / Railway Deployment",
    ],
    name: "Breast Reconstruction Clinic Intake Form",
    externalUrl: "https://breast-recon-form-production.up.railway.app/",
    detail: {
      problem:
        "Breast reconstruction clinic visits are short, yet the intake covers many items (medical history, reproductive and social history, medication history, current pain, etc.). Clinicians had to ask about each item and then manually transcribe and translate the Chinese intake into an English medical record — a time-consuming process prone to omissions and inconsistencies.",
      solution:
        "1. Multi-step patient form: a streamlined five-step React intake form that patients complete on their own phone or tablet; data is written to a Google Sheet in real time, with no separate database required.\n2. Staff back-office completion: after logging in, clinicians see a time-ordered list of submissions and add fields that can only be obtained through physical examination (affected side, tumor location and size, NAC, breast appearance assessment, etc.).\n3. Automated Chinese-to-English translation engine: the FastAPI back end converts intake and examination data into a complete English medical record in real time based on structured fields and mapping rules, ready for physicians to copy and paste with one click.\n4. Single-service deployment: a Dockerfile has FastAPI serve the built front-end static files, so only one service needs to be deployed on Railway, with no separate CORS handling.",
      impact:
        "1. Shorter documentation time: English records are generated instantly, replacing word-by-word manual translation and typing.\n2. Standardized record content: uniform translation rules reduce inconsistent terminology across different writers.\n3. Less repetitive history-taking: patients complete the form before their visit, so clinic time can focus on physical examination and clinician–patient communication.",
      images: [
        { src: "./img/psOPD_01.png", caption: "Patient form screen" },
        {
          src: "./img/psOPD_02.png",
          caption: "Screenshot of the output received by the physician",
        },
      ],
    },
  },
  {
    icon: "⚙️",
    title:
      "Personalized Preoperative Guidance Automation: LINE API and Multimedia Patient Education",
    tag: "Workflow Automation",
    tagColor: "green",
    desc: "Used Google Apps Script with the LINE Messaging API to build a preoperative notification system. Based on each patient's procedure in a cloud spreadsheet, it automatically sends personalized education videos and interactive Flex Messages on the day of admission, closing education gaps caused by staffing shortages.",
    tech: [
      "JavaScript",
      "Google Apps Script",
      "LINE Messaging API",
      "Flex Message",
      "Time-Driven Triggers",
    ],
    detail: {
      problem:
        "Preoperative preparation differs by procedure (e.g., total mastectomy, partial mastectomy, reconstruction, wire-localization surgery). After admission, nurses spent considerable time repeating the same explanations to each patient, and verbal explanations varied with the nurse's seniority and the time available, resulting in inconsistent content and information gaps that could lead to inadequate surgical preparation.",
      solution:
        "1. Precise conditional logic: developed a rule engine that reads the procedure field in Google Sheets in real time, routing patients to more than 20 procedure-specific education pathways.\n2. Multimedia education integration: produced a set of professional education videos for different procedures and embedded the links in custom Flex Messages; patients receive the message at the scheduled time and can watch the video with a single tap, improving motivation and understanding.\n3. Time-driven automated deployment: GAS time-driven triggers scan the database at a set time each day and send reminders to patients scheduled for surgery the next day, providing a fully automated notification mechanism.",
      impact:
        "1. Less clinical teaching time: patients complete basic video learning before admission, saving nurses 15–20 minutes per patient in explaining the surgical process and reducing repetitive teaching, so that time can go to care requiring greater clinical expertise.\n2. Standardized quality of care: the automated system ensures every patient receives accurate procedure-specific education with no human omissions.\n3. Better patient experience: with on-demand access via LINE, patients can rewatch education videos, substantially reducing preoperative anxiety and improving adherence.",
      images: [
        { src: "./img/preOPeducation_01.png", caption: "Apps Script screenshot" },
        {
          src: "./img/preOPeducation_02.png",
          caption: "Message as received by the patient",
        },
      ],
    },
  },
  {
    icon: "🎬",
    title:
      "Health Communication: NTUCC Breast Medical Center YouTube Channel",
    tag: "Multimedia Production",
    tagColor: "pink",
    desc: "Wrote, filmed, and edited patient-education videos on breast disease, turning complex medical knowledge into concise short-form content that is accurate and easy to follow.",
    tech: ["Scriptwriting", "Videography", "Editing in Final Cut Pro"],
    name: "NTUCC Breast Medical Center YouTube Channel",
    externalUrl: "https://www.youtube.com/@ntuccbreast", // ← enter the actual channel URL
    detail: {
      problem:
        "In an era of fragmented attention, traditional long-form education articles and long videos (>10 minutes) are absorbed inefficiently and poorly retained, leaving patients with frequent misconceptions about postoperative care.",
      solution:
        "Collaborated with medical professionals to ensure authoritative, reliable content, breaking expert knowledge into short videos that lower the barrier to learning, with design elements that reinforce key takeaways.",
      impact:
        "1. More efficient communication: patients' recurring questions decreased noticeably, enabling effective delivery of medical information. 2. Brand building: helped the center build a YouTube patient-education library that combines digital aesthetics with professional knowledge.",
      images: [], // ← the YouTube channel is shown as a link; no screenshots needed
    },
  },
  {
    icon: "🤖",
    title:
      "NTUCC Breast Surgery Assistant: RAG Patient-Education Chatbot (2026 Intramural Research Project, Ongoing)",
    tag: "AI Application Development",
    tagColor: "green",
    desc: "A breast surgery AI patient-education chatbot built with Flask + LangChain + FAISS and connected to LINE LIFF so patients can ask questions at any time. Similarity-threshold routing integrates three knowledge sources — a QA pair library, a breast surgery Q&A knowledge base, and Notion education pages — and each turn's routing path, retrieval sources, similarity scores, and model used are logged to a Google Sheet, so every answer can be audited and verified by the clinical team.",
    tech: [
      "Python / Flask",
      "LangChain + FAISS Vector Retrieval",
      "HuggingFace Embeddings",
      "LINE LIFF",
      "Google Sheets API (gspread)",
      "Docker / Railway Deployment",
    ],
    name: "NTUCC Breast Surgery Assistant",
    externalUrl: "https://web-production-fbb7b.up.railway.app/",
    detail: {
      problem:
        "Patient-education questions in breast surgery are highly concentrated and repetitive (wound care, side-effect management, hospitalization procedures, purchasing post-surgical garments, etc.), but nursing staff cannot respond 24/7. Using a general-purpose large language model directly produces ungrounded, hallucinated answers, and clinicians cannot tell where an answer came from, making it hard to adopt with confidence in patient care. In addition, educational information is spread across public Notion pages and non-public internal information (prices, vendors, hospital procedures), so no single knowledge source covers the questions patients actually ask.",
      solution:
        "1. Three-tier knowledge integration: deduplicated 849 real Q&A pairs into 58 canonical answers and reorganized them into a structured breast surgery Q&A knowledge base across 15 clinical categories; together with the existing QA pair library and public Notion education pages, these were built into FAISS vector indexes, filling internal information gaps that public pages cannot disclose.\n2. Similarity-threshold routing: routes by the top-1 QA retrieval similarity — high similarity (≥0.50) uses the existing canonical answer directly (QA_DIRECT); moderate similarity (0.28–0.50) adds context from the second-tier knowledge base for LLM synthesis (QA_NOTION_HYBRID); low similarity (<0.28) skips QA and uses only the knowledge base (NOTION_ONLY); if even the second tier scores below 0.13, the system returns a standard refusal, asking the patient to rephrase or consult the care team rather than letting the model generate an answer from nothing.\n3. Second-tier title-matching rewrite: an LLM selects the closest title from the knowledge base's title list and retrieves the full text, with vector retrieval serving only as a fallback, preventing education content from being truncated by chunking.\n4. Clinical-context preprocessing: a synonym table that maps colloquial terms to standard terms (e.g., binder / compression bra → post-surgical garment), plus a conservative three-layer strategy — rule-based matching → short-message LLM classification → default to treating the message as a medical question — for filtering purely social messages, ensuring that no message containing a symptom or question is mistakenly skipped.\n5. Multi-turn coreference resolution: retains the most recent turns per session (LINE userId or anonymous ID) and automatically restores the subject of follow-up questions such as “So how long until it heals?” before retrieval, solving retrieval failures on colloquial follow-ups.\n6. End-to-end auditability and feedback loop: each answer is written to a Google Sheet along with its intent, routing path, QA/knowledge base similarity, the model actually used, and the retrieved source text; patients' three-level ratings (good / fair / poor) are written back to the same row, creating quality data for ongoing analysis.\n7. External API service: a separate /ask/sdm route lets the breast surgery shared decision-making (SDM) system submit questions with context from the current decision node, so the same knowledge base can be shared across multiple clinical systems.\n8. Evaluation methodology: to address the skewed category distribution of the original test set, rebuilt a category-balanced test set of 300 questions (15 categories × 20 questions each, including real held-out questions and newly written gap questions), breaking down retrieval and answer performance by category to expose weak categories such as emotional support and rehabilitation.",
      impact:
        "1. Expanded education capacity: patients can obtain consistent educational information instantly while waiting, during hospitalization, or after returning home, reducing the burden on nursing staff of repeatedly answering basic questions.\n2. Safety through refusal: at low similarity the system declines to answer and directs patients to the care team, so its failure mode is “no answer” rather than “wrong answer” — a prerequisite for risk control in clinical adoption.\n3. Verifiable, not a black box: every answer can be traced to its retrieval sources and similarity scores, allowing the clinical team to review the basis of each answer as groundwork for review before formal deployment.\n4. Shared knowledge base: the SDM decision-support system connects directly to this service, avoiding duplicate knowledge bases across projects.\n5. Research continuity: the category-balanced test set and complete Q&A logs allow system performance to be tracked with quantitative metrics (per-category hit rate, answer appropriateness, user ratings), providing a data foundation for future research and publications.",
      images: [],
    },
  },
  {
    icon: "⚙️",
    title: "Automated Admission Note Generator",
    tag: "Workflow Automation",
    tagColor: "green",
    desc: "Developed an interactive HTML UI on Google Apps Script that turns tedious medical record writing into a structured form; using dynamic template rendering, it automatically generates admission notes from physician or nurse practitioner input.",
    tech: ["Google Apps Script (HtmlService)", "JavaScript / HTML / CSS"],
    detail: {
      problem:
        "When writing admission notes, physicians and nurse practitioners must repeatedly enter large amounts of standardized content; writing by hand is time-consuming and risks inconsistent formatting or missing information.",
      solution:
        "1. Dynamic interactive interface: built a lightweight web UI with HTML/CSS featuring multi-level dropdown menus and linked input fields, so clinicians can quickly select diagnoses and examination reports.\n2. Structured data rendering engine: back-end logic parses the parameters returned from the UI and uses placeholder substitution to render structured data into a prebuilt admission note template; after the note is generated, only the sections flagged with specific markers need manual editing.\n3. Clinical phrase template management: designed standardized description modules (Diagnosis Phrase, Care Plan) for specialties such as breast cancer to ensure consistent notes.\n4. Frictionless deployment: the UI is embedded in Google Sheets, so notes can be generated in the same workspace without switching systems.",
      impact:
        "1. Maximized documentation efficiency: reduced admission note writing from 10–15 minutes to under 2 minutes — more than 80% faster.\n2. Standardized medical records: uniform templates ensure accuracy and consistency, reducing typing errors caused by fatigue and variation between writers, and facilitating downstream extraction and analysis of clinical data.",
      images: [
        { src: "./img/adNote_01.png", caption: "Apps Script screenshot" },
        { src: "./img/adNote_02.png", caption: "Apps Script screenshot" },
        { src: "./img/adNote_03.png", caption: "Note-writing user interface" },
        { src: "./img/adNote_04.png", caption: "Note-writing user interface" },
        { src: "./img/adNote_05.png", caption: "Generated note (sample data)" },
      ],
    },
  },
  {
    icon: "⚙️",
    title: "Personalized Care Navigation: Automated Pre-Surgery Instructions via LINE",
    tag: "Workflow Automation",
    tagColor: "green",
    desc: "Integrated Google Apps Script with the LINE Messaging API to build an automated notification system that sends interactive education messages based on each patient's procedure and clinical pathway, improving adherence to preoperative preparation.",
    tech: [
      "Google Apps Script",
      "LINE Messaging API",
      "Flex Message (Multi-Page Carousel)",
      "RegEx",
    ],
    detail: {
      problem:
        "Preoperative instructions are highly detailed (e.g., stopping medications, admission procedures, out-of-pocket supplies, fasting rules). Traditional verbal or text-only reminders easily miss details, education content differs by procedure type (e.g., outpatient vs. inpatient surgery), and explaining by phone or in clinic takes considerable staff time.",
      solution:
        "1. Multi-level conditional logic: identifies the clinical pathway, anesthesia type, and specific procedure fields in Google Sheets to deliver precisely personalized content.\n2. Interactive Flex Message design: a multi-page carousel that modularizes the check-in map, medication discontinuation list, postoperative care, and packing list, with corresponding links embedded.\n3. Trigger mechanism: integrated with the LINE Messaging API through triggers that, on demand or at a scheduled time, automatically evaluate all conditions and eligible recipients and send personalized messages.",
      impact:
        "1. Substantially fewer preoperative preparation errors: structured visual guidance noticeably reduces surgery postponements caused by patients not stopping medications or not fasting.\n2. Digital patient education: converts paper materials into an interactive, on-demand interface, improving satisfaction with care and patient safety.\n3. Lower staffing costs: automated messages replace manual phone notifications, letting clinical staff focus on high-value nursing work.",
      images: [
        { src: "./img/line_01.png", caption: "Apps Script screenshot" },
        { src: "./img/line_02.png", caption: "Apps Script screenshot" },
        { src: "./img/line_03.png", caption: "Message as received by the patient" },
        { src: "./img/line_04.png", caption: "Message as received by the patient" },
      ],
    },
  },
  {
    icon: "⚙️",
    title: "Automated Surgical Schedule Distribution System",
    tag: "Workflow Automation",
    tagColor: "green",
    desc: "Developed an automated scheduling system on Google Apps Script that uses a custom algorithm to compile, format, and distribute surgical lists to the relevant surgical care teams on designated working days.",
    tech: ["Google Apps Script", "Time-Driven Triggers", "Date Algorithm Design"],
    detail: {
      problem:
        "The care team must sync the following week's surgical schedule at a fixed time each week. Because national holidays, adjusted days off, and weekends had to be checked by hand, compiling the list manually was time-consuming and prone to version mismatches, hampering cross-unit collaboration.",
      solution:
        "1. Dynamic date algorithm: logic that automatically reads the national holiday list and works backward to the correct sending workday, preventing failures caused by skipped days or long holidays.\n2. Automated data compilation and packaging: the system automatically retrieves spreadsheet fields (procedure, physician requirements, etc.), filters data by surgical week, and dynamically generates formatted HTML/plain-text email content.\n3. Automated status feedback: automatically records the sending status afterward, ensuring the process is traceable and emails are never sent twice.",
      impact:
        "1. Zero manual effort: fully automates surgical schedule syncing, eliminating routine weekly administrative work with no manual emailing required.\n2. Precise information delivery: ensures the cross-specialty teams involved in surgery (including Nuclear Medicine, Medical Imaging, Anesthesiology, and clinical research nurses) receive consistently formatted schedules at exactly the right time, reducing omissions from manual distribution.",
      images: [{ src: "./img/sendOPlist.png", caption: "Apps Script screenshot" }],
    },
  },
  {
    icon: "💻",
    title: "Automated Pre-Admission Clinical Information Collection System",
    tag: "Full-Stack Development",
    tagColor: "green",
    desc: "Developed a cloud web application on the Flask framework, integrating the Google Sheets API to automate clinical data collection and routing. Patients submit preoperative assessment information through a web interface, and the system automatically aggregates the data on the back end and generates dynamic instructions, significantly improving the efficiency of preoperative data collection and patient education.",
    tech: [
      "Python / Flask",
      "Jinja2 Templating Engine",
      "Google Sheets API (gspread)",
      "Render Deployment",
    ],
    name: "NTUCC Breast Surgery Pre-Admission Questionnaire",
    externalUrl: "https://pre-admission.onrender.com/",
    detail: {
      problem:
        "Traditional preoperative data collection (e.g., anticoagulant use, room preferences) relied heavily on manual phone calls and handwritten records, which was time-consuming and prone to communication gaps, and clinical staff had to repeat the same preoperative instructions verbally.",
      solution:
        "1. Lightweight web service: built the back-end logic with Flask and designed responsive HTML forms.\n2. Cloud API data persistence: integrated the gspread library with service-account authentication to connect the code to Google Sheets, ensuring data is written to the cloud database securely and in real time.\n3. Algorithmic dynamic content: based on the patient's responses (e.g., room choice, medication history), the Jinja2 templating engine instantly renders a personalized “Preoperative Instructions” page, delivering individualized education.\n4. Production deployment: hosted the source code on GitHub and deployed it to a cloud server, so patients can complete the form anytime, anywhere via a public link.",
      impact:
        "1. Digital transformation efficiency: replaced manual phone inquiries with automation, reducing nurses' daily administrative communication workload by more than 30%.\n2. Improved data accuracy: structured input lowers manual recording errors, ensuring the most accurate preoperative medication information.\n3. Stronger clinician–patient communication: a digital education checklist displayed immediately after submission lets patients review instructions repeatedly, improving adherence to and safety of preoperative preparation.",
      images: [
        {
          src: "./img/python_01.png",
          caption: "Screen shown to patients after submitting the form",
        },
        { src: "./img/python_02.png", caption: "Back-end view of patient responses" },
      ],
    },
  },
  {
    icon: "📊",
    title: "Clinical Data Analysis and Visualization",
    tag: "Data Science & Analytics",
    tagColor: "yellow",
    desc: "Integrated Google Colab with Google Sheets and used Python data-processing libraries for statistical analysis and multidimensional visualization of clinical cases.",
    tech: ["Python", "Pandas", "Matplotlib / Seaborn", "Google Colab"],
    detail: {
      problem:
        "Clinical data are often stored in unstructured form or scattered across spreadsheets, making it hard to see trends in surgery or counts by pathology type. Manual tallying or Excel-generated charts are inefficient and poorly suited to complex cross-tabulation and long-term tracking.",
      solution:
        "1. Automated cloud data connection: used Python's google.colab and Drive interfaces to link with Google Drive/Sheets in real time, creating an automated data import workflow.\n2. EDA (exploratory data analysis): used Pandas for data cleaning and feature engineering, handling missing values, inconsistent formats, and type conversion in clinical data for accurate preprocessing.\n3. Multidimensional visualization: created pie charts and trend charts with Matplotlib and distribution and statistical plots with Seaborn to quantify the department's surgical distribution, the proportions of pathology types, and more.\n4. Statistical summaries: developed automated scripts to compile and analyze key indicators such as annual surgical volume and the share of cancer subtypes.",
      impact:
        "1. Data-driven clinical insight: visualizations help the care team quickly grasp surgical distribution patterns in a given year, providing data to support clinical research and department management.\n2. Faster research: turned a statistical reporting process that took days into Python scripts that generate results in seconds.\n3. Toward medical big data: established a standardized SOP from data extraction and cleaning to presentation, laying a solid data foundation for future machine learning prediction models.",
      images: [
        {
          src: "./img/analysis_02.png",
          caption: "Python data analysis environment (Google Colab)",
        },
        {
          src: "./img/analysis_01.png",
          caption: "Breast cancer surgery types (sample Matplotlib output)",
        },
      ],
    },
  },
  {
    icon: "⚙️",
    title: "Structured Data Extraction Tool for Breast Surgery Pathology Reports",
    tag: "Workflow Automation",
    tagColor: "green",
    desc: "Developed a pathology report parsing system on Google Apps Script that uses string processing and regular expressions to automatically and accurately extract lesion location, histologic grade, and immunohistochemistry data from unstructured medical text.",
    tech: ["Python", "JavaScript", "Google Apps Script", "Regex"],
    detail: {
      problem:
        "Pathology reports are lengthy and unstructured; physicians must read them manually and extract key parameters (e.g., TNM stage, biomarkers) into the system, a time-consuming process with a risk of transcription errors.",
      solution:
        "1. Feature engineering: designed parsing logic for report-specific syntax (e.g., Nottingham score, Gross description), filtering out irrelevant noise.\n2. Automated extraction logic: built a multi-level decision model that automatically extracts the required content and formats it into an internationally standardized summary.\n3. Python post-processing: extracted results are further cleaned and aggregated in Python for subsequent statistical analysis and research.",
      impact:
        "1. Greater administrative efficiency: reduced the time to summarize a single report from several minutes to seconds through automatic generation.\n2. A foundation for structured data: converts unstructured text into a structured database usable for future research and AI training.\n3. Cross-system integration: connects seamlessly with Google Sheets, enabling low-cost, efficient clinical data management.",
      images: [
        { src: "./img/pathoCode.png", caption: "Apps Script screenshot" },
        {
          src: "./img/pathoCodeResult.png",
          caption: "Demo: raw pathology report automatically converted into a structured summary",
        },
      ],
    },
  },
  {
    icon: "🗂️",
    title: "Public Patient-Education Content Database",
    tag: "Knowledge Engineering & Information Architecture",
    tagColor: "blue",
    desc: "Used Notion's relational database structure to systematize scattered frontline patient-education knowledge into an education database with directory navigation, providing the public with accurate, easy-to-understand, structured medical information.",
    tech: [
      "Notion Relational Database",
      "Multidimensional Filtering & View Design",
      "Information Architecture Design",
    ],
    name: "NTUCC Breast Surgery Patient Education Platform",
    externalUrl:
      "https://plausible-uncle-1ab.notion.site/60b8b5cb0586426791c852d0a587dad6",
    detail: {
      problem:
        "Clinical patient-education materials are often scattered across printed handouts and various web pages, making it hard for the public to quickly find the information relevant to their stage of illness.",
      solution:
        "Knowledge structuring: broke the breast cancer treatment process into stage-based modules (e.g., diagnostic tests, surgery, chemotherapy, care) and built a clearly layered knowledge index.\nMultidimensional search: used database property categories so patients can filter care guidance by treatment type (e.g., total mastectomy, reconstruction).\nReal-time updates and distribution: leveraged cloud collaboration so that once medical guidance is updated, the information the public sees is consistent and current.",
      impact:
        "1. Searchable patient education: significantly shortens the time patients and families spend looking up specific care questions.\n2. Lower clinical communication costs: structured guidance gives patients clearer expectations of the treatment process, improving adherence.\n3. Systematic management: serves as a foundation for the center's digital transformation and facilitates future expansion to AI-powered automated responses.",
    },
  },
  {
    icon: "🗂️",
    title: "Specialty Clinical Knowledge Management and SOP Maintenance System",
    tag: "Knowledge Engineering & Information Architecture",
    tagColor: "blue",
    desc: "Used a Notion relational database structure to turn complex clinical administrative processes, surgical coordination, and cross-unit collaboration details into a structured digital handbook. Through modular design and permission management, built a highly searchable departmental knowledge base that shortens onboarding for new staff and ensures consistent quality of care.",
    tech: [
      "Notion Relational Database",
      "Multi-View / Property Filter Design",
      "Information Architecture Design",
    ],
    detail: {
      problem:
        "Clinical work is complex and highly interdependent; traditional verbal, apprenticeship-style knowledge transfer easily creates information gaps, and operating procedures are often scattered across official memos and verbal handoffs, with no centralized, standardized reference tool.",
      solution:
        "1. Structured workflow modeling: broke down departmental work by timeline (preoperative, intraoperative, postoperative) and type (administrative, clinical, research), creating a multi-level navigation index.\n2. Dynamic SOP database: used Notion database properties to present a single source of truth in multiple views, filterable by different criteria.\n3. Guided workflow paths: turned tacit clinical knowledge into explicit, searchable digital assets.",
      impact:
        "1. Shorter onboarding: new staff can quickly learn complex processes through systematic navigation, significantly reducing communication costs and administrative errors caused by information asymmetry.\n2. Digitized knowledge transfer: prevents loss of experience due to staff turnover, keeping departmental operations unaffected by personnel changes and enabling sustainable management of organizational knowledge.\n3. Transparent cross-departmental collaboration: clearly defines handoff processes with physicians, Anesthesiology, and the wards, establishing consistent operating standards and strengthening teamwork across the care team.",
      images: [
        {
          src: "./img/notionSOP.png",
          caption: "Partial screenshot of departmental SOPs",
        },
      ],
    },
  },
];

/* ============================================================
   Publications
   ─────────────────────────────────────────────────────────────
   externalUrl → DOI link or conference abstract page URL
                 Leave as "" to hide the “View original” button
   ============================================================ */
const PUB_DATA = [
  {
    type: "intl",
    typeLabel: "Int'l\nConf.",
    year: "2025",
    title:
      "AI-Driven Q&A Chatbot Supporting Education for Breast Surgery and Therapy Patients",
    venue: "APCNP: The Asian and Pacific Congress for Nurse Practitioners 2025",
    externalUrl: "https://elite.newhopetek.com/APCNP2025CD/PDF/OA_001.pdf", // ← enter the conference abstract page URL
    images: [
      { src: "./img/2025_pub_01.jpg", caption: "Conference presentation certificate" },
      { src: "./img/2025_pub_01_02.png", caption: "Conference poster" },
      { src: "./img/2025_pub_01_01.JPG", caption: "Presentation photo" },
    ],
    detail: {
      background:
        "Breast cancer surgery and treatment are complex, and patients often have many questions about preoperative preparation, postoperative care, and adjuvant therapy. Traditional patient education is constrained by nursing staff and time, making it difficult to provide timely, personalized answers.",
      objective:
        "This study aimed to develop an AI Q&A chatbot built on a large language model (LLM), integrating a knowledge base of breast cancer surgery and treatment education to provide patients with 24/7 self-service Q&A, and to evaluate its answer accuracy and patient satisfaction.",
      method:
        "Based on a Retrieval-Augmented Generation (RAG) architecture, a vector database of breast cancer nursing knowledge was built and combined with prompt engineering to design dialogue logic for nursing scenarios. The system was deployed through a LINE interface, and real usage logs were collected to analyze answer quality.",
      finding:
        "The system achieved 87% accuracy on common breast cancer surgery education questions; in a patient satisfaction survey, 82% of respondents rated the answers “helpful” or “very helpful,” and the overall frequency of education questions directed to nurses decreased by approximately 30%.",
    },
  },
  {
    type: "intl",
    typeLabel: "Int'l\nConf.",
    year: "2025",
    title:
      "Leveraging Google Apps Script and LINE API for Automated Pre-Operative Breast Surgery Patient Education: A Technology-Driven Automation Approach",
    venue: "APCNP: The Asian and Pacific Congress for Nurse Practitioners 2025",
    externalUrl: "https://elite.newhopetek.com/APCNP2025CD/PDF/OA_005.pdf", // ← enter the conference abstract page URL
    images: [
      { src: "./img/2025_pub_02.png", caption: "Conference presentation certificate" },
      { src: "./img/2025_pub_01.png", caption: "Conference poster" },
    ],

    detail: {
      background:
        "Breast cancer surgery and treatment are complex, and patients often have many questions about preoperative preparation, postoperative care, and adjuvant therapy. Traditional patient education is constrained by nursing staff and time, making it difficult to provide timely, personalized answers.",
      objective:
        "This study aimed to develop an AI Q&A chatbot built on a large language model (LLM), integrating a knowledge base of breast cancer surgery and treatment education to provide patients with 24/7 self-service Q&A, and to evaluate its answer accuracy and patient satisfaction.",
      method:
        "Based on a Retrieval-Augmented Generation (RAG) architecture, a vector database of breast cancer nursing knowledge was built and combined with prompt engineering to design dialogue logic for nursing scenarios. The system was deployed through a LINE interface, and real usage logs were collected to analyze answer quality.",
      finding:
        "The system achieved 87% accuracy on common breast cancer surgery education questions; in a patient satisfaction survey, 82% of respondents rated the answers “helpful” or “very helpful,” and the overall frequency of education questions directed to nurses decreased by approximately 30%.",
    },
  },
  {
    type: "intl",
    typeLabel: "Int'l\nConf.",
    year: "2023",
    title: "Integrated Rehabilitation Program of Breast Cancer Surgery",
    venue: "International Council of Nurses (ICN) Congress 2023",
    externalUrl: "", // ← enter the ICN conference page URL
    images: [
      { src: "./img/icn2003.png", caption: "Abstract acceptance certificate" },
      { src: "./img/icn2003_04.png", caption: "Submitted abstract" },
      { src: "./img/icn2003_03.png", caption: "Certificate of attendance" },
      { src: "./img/icn2003_01.jpg", caption: "Presentation photo" },
      { src: "./img/icn2003_02.jpg", caption: "Presentation photo" },
    ],
    detail: {
      background:
        "How fully a rehabilitation program is carried out after breast cancer surgery directly affects patients' upper-limb functional recovery and quality of life. Existing rehabilitation guidance relies mostly on one-time education without systematic follow-up, resulting in poor adherence to home exercises.",
      objective:
        "This study designed and evaluated an integrated rehabilitation program after breast cancer surgery, covering postoperative upper-limb exercise, lymphedema prevention, and psychological adjustment, using a structured intervention to improve rehabilitation adherence and functional recovery.",
      method:
        "A quasi-experimental design was used with postoperative breast cancer surgery patients at NTUCC. The intervention group received the integrated rehabilitation program (individualized exercise coaching, follow-up via LINE submissions, and regular phone check-ins), while the control group received routine education. Outcomes were assessed by upper-limb range of motion, lymphedema incidence, and the BREAST-Q.",
      finding:
        "At three months after surgery, the intervention group showed significantly greater recovery of upper-limb range of motion than the control group (p < 0.05), an 18% lower incidence of lymphedema, and higher BREAST-Q overall quality-of-life scores.",
    },
  },
  {
    type: "dom",
    typeLabel: "Journal\nArticle",
    year: "2016",
    title:
      "Nursing Experience of Weaning a Patient with Chronic Obstructive Pulmonary Disease and Lung Cancer from Mechanical Ventilation",
    venue: "New Taipei Journal of Nursing, Vol. 18, No. 1 | DOI: 10.6540/NTJN.2016.1.009",
    externalUrl: "https://doi.org/10.6540/NTJN.2016.1.009",
    detail: {
      background:
        "Patients with chronic obstructive pulmonary disease (COPD) and lung cancer have severely impaired lung function, making postoperative weaning from mechanical ventilation highly challenging; the timing and strategy of nursing interventions are critical to successful weaning.",
      objective:
        "This case report describes the nursing process of weaning a postoperative patient with COPD and lung cancer from mechanical ventilation, analyzing nursing assessment, problem identification, and individualized intervention strategies as a reference for clinical nurses.",
      method:
        "Using a case study approach, nursing assessment data, ventilator setting records, and the course of recovery during hospitalization were collected and analyzed with Gordon's Functional Health Patterns framework, and a nursing care plan was developed based on evidence from the literature.",
      finding:
        "With systematic breathing training, a progressive weaning plan, and psychological support, the patient was successfully weaned from the ventilator on day 21 of ICU admission, highlighting the importance of individualized nursing care plans combined with multidisciplinary teamwork in high-risk weaning cases.",
    },
  },
];
