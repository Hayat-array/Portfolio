// Centralized Certificate & Academic Data Source
// Mapped directly from the 26 folders in /public/certificates/

export const CERTIFICATE_CATEGORIES = [
  'All',
  'AI & Cloud',
  'Internships & Corporate',
  'Hackathons & Contests',
  'Programming & Development',
  'Workshops & Training',
  'Research & Publications',
  'Social & Community',
];

export const certificates = [
  // 1. Adobe
  {
    id: 'adobe-hackathon',
    folder: 'adobe',
    title: 'Adobe India Hackathon - Round 1',
    issuer: 'Adobe & Unstop',
    description: 'Qualified and participated in Round 1 Online MCQ Assessment + Coding of Adobe India Hackathon.',
    image: '/certificates/adobe/adobe_hackathon.png',
    category: 'Hackathons & Contests',
    badge: 'Hackathon',
  },

  // 2. Agentforce (Both Image & PDF Priority)
  {
    id: 'agentforce-champion',
    folder: 'agentforce',
    title: 'Agentforce Champion & Innovator',
    issuer: 'Salesforce',
    description: 'Certified in Agentforce concepts, autonomous AI agents, and implementing scalable business automation workflows.',
    image: '/certificates/agentforce/agentforce.jpg',
    pdf: '/certificates/agentforce/Agentblazer_Certificate_Hayat.pdf',
    category: 'AI & Cloud',
    badge: 'Dual Format (PNG + PDF)',
  },
  {
    id: 'salesforce-trailblazer',
    folder: 'agentforce',
    title: 'Salesforce Trailhead Ranger & Innovator',
    issuer: 'Salesforce Trailblazer Community',
    description: 'Achieved Ranger Rank with 146+ badges, 52,825 points, 16 completed trails, and Agentblazer Innovator \'26 recognition.',
    image: '/certificates/agentforce/Salseforce.jpg',
    category: 'AI & Cloud',
    badge: 'Ranger Rank',
  },

  // 3. BCG (Both Image & PDF Priority)
  {
    id: 'bcg-datascience',
    folder: 'bcg',
    title: 'Data Science Job Simulation - BCG',
    issuer: 'Boston Consulting Group & Forage',
    description: 'Completed the BCG Data Science virtual experience program covering exploratory data analysis, feature engineering, predictive modeling, and executive communication.',
    image: '/certificates/bcg/data_science_from_bcg.png',
    pdf: '/certificates/bcg/data_science_from_bcg.pdf',
    category: 'Internships & Corporate',
    badge: 'Dual Format (PNG + PDF)',
  },

  // 4. Blood
  {
    id: 'blood-relife',
    folder: 'blood',
    title: 'Voluntary Blood Donation - Re Life Blood Center',
    issuer: 'Re Life Blood Center',
    description: 'Recognized for contributing to life-saving voluntary blood donation drives at Re Life Blood Center.',
    image: '/certificates/blood/blood.jpg',
    category: 'Social & Community',
    badge: 'Life Saver',
  },
  {
    id: 'blood-aashayein',
    folder: 'blood',
    title: 'Blood Donation - Aashayein Mega Camp (JECRC)',
    issuer: 'Aashayein - The Life Saviours / JECRC',
    description: 'Certificate of Appreciation for participating and donating blood at the Aashayein Mega Blood Donation Camp at JECRC, Nov 2024.',
    image: '/certificates/blood/blood_donation.jpg',
    category: 'Social & Community',
    badge: 'Social Impact',
  },

  // 5. C
  {
    id: 'c-hardware-basics',
    folder: 'c',
    title: 'Computer Hardware Basics Workshop',
    issuer: 'JECRC Foundation (CSE Dept.)',
    description: 'Participated in the "Inside the Machine: Exploring Computer Hardware Basics" hardware workshop conducted by CSE Dept., JECRC Jaipur.',
    image: '/certificates/c/image.png',
    category: 'Workshops & Training',
    badge: 'Workshop',
  },

  // 6. Claude AI
  {
    id: 'claude-101',
    folder: 'Claude AI',
    title: 'Claude 101 - Certificate of Completion',
    issuer: 'Anthropic',
    description: 'Completed the foundational Claude 101 certification by Anthropic, focusing on prompt engineering, reasoning workflows, and model architecture.',
    image: '/certificates/Claude AI/Claude-1.jpg',
    category: 'AI & Cloud',
    badge: 'Official Anthropic',
  },
  {
    id: 'claude-code-101',
    folder: 'Claude AI',
    title: 'Claude Code 101 - Developer Certification',
    issuer: 'Anthropic',
    description: 'Certified in Claude Code 101 by Anthropic, demonstrating mastery of agentic coding, command-line AI workflows, and software synthesis.',
    image: '/certificates/Claude AI/Claude-2.jpg',
    category: 'AI & Cloud',
    badge: 'Official Anthropic',
  },
  {
    id: 'claude-ai-fluency',
    folder: 'Claude AI',
    title: 'AI Fluency for Creative Work',
    issuer: 'Anthropic (with UCC & Ringling College)',
    description: 'Awarded certification for mastering AI tools and generative workflows for creative design and modern technological solutions.',
    image: '/certificates/Claude AI/Claude-3.jpg',
    category: 'AI & Cloud',
    badge: 'Anthropic Certified',
  },

  // 7. Coding Ninjas
  {
    id: 'coding-ninjas-contest',
    folder: 'coding_ninjas',
    title: '10X Online Coding Contest - JECRC & Coding Ninjas',
    issuer: '10X Club JECRC & Coding Ninjas',
    description: 'Participated in the 10X Online Coding Contest testing advanced problem-solving, algorithms, and data structures under timed constraints.',
    image: '/certificates/coding_ninjas/code.png',
    category: 'Programming & Development',
    badge: 'Coding Contest',
  },
  {
    id: 'coding-ninjas-github',
    folder: 'coding_ninjas',
    title: 'GitHub & Open Source Workshop',
    issuer: '10X Club - Coding Ninjas',
    description: 'Participated in a comprehensive hands-on workshop on Git version control, GitHub collaboration, and open-source contribution workflows.',
    image: '/certificates/coding_ninjas/coding_ninjas_github.png',
    category: 'Programming & Development',
    badge: 'Workshop',
  },

  // 8. Copado AI
  {
    id: 'copado-ai',
    folder: 'Copado_AI',
    title: 'Copado Certified: Copado AI',
    issuer: 'Copado (Cert ID: 073332)',
    description: 'Certified in Copado AI for achieving excellence in Salesforce DevOps automation, intelligent testing, and release pipeline orchestration.',
    image: '/certificates/Copado_AI/Copado_Ai.jpg',
    category: 'AI & Cloud',
    badge: 'DevOps & AI',
  },

  // 9. Data Science Intern
  {
    id: 'celebal-data-science',
    folder: 'Data_Science_Intern',
    title: 'Data Science Internship - Celebal Technologies',
    issuer: 'Celebal Technologies (ID: CT_CSI_DS_454)',
    description: 'Successfully completed the 2-month Celebal Excellence Internship 2026 in Data Science, applying machine learning algorithms to real-world datasets.',
    image: '/certificates/Data_Science_Intern/Data_Science.jpg',
    category: 'Internships & Corporate',
    badge: 'Industry Internship',
  },

  // 10. Deloitte (Both Image & PDF Priority)
  {
    id: 'deloitte-tech',
    folder: 'deloitte',
    title: 'Technology Strategy & Innovation - Deloitte',
    issuer: 'Deloitte & Forage',
    description: 'Completed the Deloitte Technology Strategy & Innovation Job Simulation, focusing on cloud transformation, technology infrastructure, and business optimization.',
    image: '/certificates/deloitte/deloitte_mockup.png',
    pdf: '/certificates/deloitte/Deloitte_Hayat.pdf',
    category: 'Internships & Corporate',
    badge: 'Dual Format (PNG + PDF)',
  },

  // 11. Devtown
  {
    id: 'devtown-appreciation',
    folder: 'Devtown',
    title: 'Community Appreciation Certificate - DevTown',
    issuer: 'DevTown (#startupindia, MSME)',
    description: 'Certificate of appreciation in grateful recognition of continuing support to help grow the DevTown developer learning community.',
    image: '/certificates/Devtown/Devtown.jpg',
    category: 'Social & Community',
    badge: 'Community',
  },
  {
    id: 'devtown-math-aptitude',
    folder: 'Devtown',
    title: 'Mathematical Aptitude Workshop & Test',
    issuer: 'JECRC Foundation',
    description: 'Certificate of participation in the intensive "Mathematical Aptitude Workshop and Test" conducted by the First Year Dept., JECRC.',
    image: '/certificates/Devtown/partiception.jpg',
    category: 'Workshops & Training',
    badge: 'Workshop',
  },
  {
    id: 'devtown-virtual-labs',
    folder: 'Devtown',
    title: 'Virtual Labs Workshop - IIT Delhi & JECRC',
    issuer: 'IIT Delhi & JECRC (MoE Govt. of India)',
    description: 'Attended an online workshop on "Virtual Labs" jointly organized by IIT Delhi and JECRC Jaipur under the Ministry of Education initiative.',
    image: '/certificates/Devtown/Virtual_lab.jpg',
    category: 'Workshops & Training',
    badge: 'IIT Delhi',
  },

  // 12. DKMS
  {
    id: 'dkms-donor',
    folder: 'dkms',
    title: 'DKMS BMST Blood Stem Cell Donor',
    issuer: 'DKMS BMST Foundation India',
    description: 'Registered as a potential blood stem cell donor with DKMS BMST Foundation India to help delete blood cancer and give patients a second chance at life.',
    image: '/certificates/dkms/dkms_donor.png',
    category: 'Social & Community',
    badge: 'Donor Pledge',
  },

  // 13. Epilipsy (Hack Arya Verse 2.0)
  {
    id: 'epilipsy-hack-runner-up',
    folder: 'epilipsy',
    title: 'Hack Arya Verse 2.0 - 2nd Runner Up (3rd Position)',
    issuer: 'Arya College of Engineering & I.T. / Bug Smashers',
    description: 'Secured 3rd position (2nd Runner Up) in the 24-Hour In-Person National Hackathon "Hack Arya Verse 2.0" presenting NeuroGuard AI.',
    image: '/certificates/epilipsy/arya certificate.jpg',
    category: 'Hackathons & Contests',
    badge: '🏆 2nd Runner Up',
  },
  {
    id: 'epilipsy-trophy',
    folder: 'epilipsy',
    title: 'Hack Arya Verse 2.0 - Trophy Presentation',
    issuer: 'Arya College of Engineering & I.T.',
    description: 'Honored on stage with the 2nd Runner Up trophy at Hack Arya Verse 2.0.',
    image: '/certificates/epilipsy/hayat.jpg',
    category: 'Hackathons & Contests',
    badge: 'Award Ceremony',
  },
  {
    id: 'epilipsy-badge',
    folder: 'epilipsy',
    title: 'Hack Arya Verse 2.0 - Participant Credential',
    issuer: 'Azure Developer Community & Lincom GDG',
    description: 'Official verified participant badge for the 24-Hour Hack Arya Verse 2.0 hackathon held at Arya Old Campus, Kukas, Jaipur.',
    image: '/certificates/epilipsy/arya id.jpg',
    category: 'Hackathons & Contests',
    badge: 'Badge & Pass',
  },

  // 14. GitHub
  {
    id: 'github-yolo',
    folder: 'Github',
    title: 'GitHub Achievement - YOLO Badge',
    issuer: 'GitHub',
    description: 'Unlocked the prestigious YOLO badge on GitHub, showcasing 40+ active repositories, 100+ contributions, and rapid shipping culture.',
    image: '/certificates/Github/Github.jpeg',
    category: 'Programming & Development',
    badge: 'GitHub Milestone',
  },

  // 15. Jecrc Cloud Submit
  {
    id: 'jecrc-cloud-summit',
    folder: 'Jecrc_cloud_submit',
    title: 'JECRC Cloud Summit 2026',
    issuer: 'JECRC Foundation & JMCH',
    description: 'Certificate of Participation for attending the JECRC Cloud Summit 2026 Rajasthan Community Conference on modern cloud infrastructure.',
    image: '/certificates/Jecrc_cloud_submit/Jecrc_claude.jpg',
    category: 'Workshops & Training',
    badge: 'Cloud Summit',
  },

  // 16. LeetCode
  {
    id: 'leetcode-milestone',
    folder: 'leetcode',
    title: 'LeetCode Milestone - 1,000+ Problems Solved',
    issuer: 'LeetCode',
    description: 'Achieved 1,013+ total submissions, 374+ solved problems, 100 Days Badge 2026, and continuous monthly Daily Coding Challenge badges.',
    image: '/certificates/leetcode/leetcode.png',
    category: 'Programming & Development',
    badge: '1,000+ Submissions',
  },

  // 17. ML
  {
    id: 'ml-springboard',
    folder: 'ML',
    title: 'Machine Learning - Infosys Springboard',
    issuer: 'Infosys Springboard',
    description: 'Completed a comprehensive certified curriculum in Machine Learning covering regression, classification, clustering, and data science frameworks.',
    image: '/certificates/ML/Machine-Learning.png',
    category: 'AI & Cloud',
    badge: 'Infosys Certified',
  },
  {
    id: 'algo-trading-infosys',
    folder: 'ML',
    title: 'Algorithmic Trading with Python, ML & AWS',
    issuer: 'Infosys Springboard',
    description: 'Completed advanced certification in Algorithmic Trading A-Z combining Python quantitative analysis, machine learning models, and AWS deployment.',
    image: '/certificates/ML/infosys.png',
    category: 'AI & Cloud',
    badge: 'Infosys Certified',
  },

  // 18. Oracle (Both Image & PDF Priority)
  {
    id: 'oracle-cloud',
    folder: 'oracle',
    title: 'Oracle Cloud Infrastructure 2025 Certified',
    issuer: 'Oracle University',
    description: 'Oracle Certified Professional with proven expertise in OCI cloud infrastructure, enterprise security, and AI foundation architectures.',
    image: '/certificates/oracle/oracle_v2.png',
    pdf: '/certificates/oracle/oracle_certificate.pdf',
    category: 'AI & Cloud',
    badge: 'Dual Format (PNG + PDF)',
  },

  // 19. Other
  {
    id: 'nbc-anti-drug',
    folder: 'other',
    title: 'National Narcotics Control Bureau - "Say No to Drugs"',
    issuer: 'Narcotics Control Bureau (Govt. of India)',
    description: 'Certified participant in the national anti-drug campaign and pledge by the Government of India promoting healthy youth leadership.',
    image: '/certificates/other/NBC.png',
    category: 'Social & Community',
    badge: 'Govt. of India',
  },
  {
    id: 'tobacco-awareness',
    folder: 'other',
    title: 'Say No To Tobacco Awareness Initiative',
    issuer: 'Ministry of Health & Family Welfare (Govt. of India)',
    description: 'Certified participant in national public health education on tobacco prevention and wellness advocacy.',
    image: '/certificates/other/No-tobaco.png',
    category: 'Social & Community',
    badge: 'Public Health',
  },

  // 20. Paper (Deduplicated: revid.jpg high-res chosen, ReviewPaper.png deduplicated)
  {
    id: 'paper-publication-hbrp',
    folder: 'Paper',
    title: 'Research Paper Publication - HBRP Publication',
    issuer: 'HBRP Publication (Advancement & Research in Instrumentation Engg)',
    description: 'Published peer-reviewed research manuscript entitled "Designing a Power Model for NAND Flash Memory" in Volume 07, Issue 02 (Year 2024).',
    image: '/certificates/Paper/revid.jpg',
    category: 'Research & Publications',
    badge: 'Published Paper',
  },

  // 21. PHP
  {
    id: 'php-mysql-dev',
    folder: 'php',
    title: 'PHP & MySQL Full-Stack Development',
    issuer: 'Professional Training & Certification',
    description: 'Certified in backend database programming, relational schema design, dynamic server rendering, and security best practices with PHP & MySQL.',
    image: '/certificates/php/php.jpg',
    category: 'Programming & Development',
    badge: 'Backend Dev',
  },

  // 22. Rcat
  {
    id: 'rcat-admission',
    folder: 'Rcat',
    title: 'R-CAT Advanced Technology Program (RHCSA)',
    issuer: 'Rajasthan Centre of Advanced Technology',
    description: 'Selected and enrolled at Rajasthan Centre of Advanced Technology (Govt. of Rajasthan) for Red Hat Certified System Administrator (RHCSA).',
    image: '/certificates/Rcat/rcat_admit.png',
    category: 'Workshops & Training',
    badge: 'RHCSA Program',
  },
  {
    id: 'rcat-id-card',
    folder: 'Rcat',
    title: 'R-CAT Student Credential & ID Card',
    issuer: 'Rajasthan Centre of Advanced Technology',
    description: 'Official student identity credential for the RHCSA professional training batch at Sochna Kendra, SMS Hospital Road, Jaipur.',
    image: '/certificates/Rcat/rcat_id_card.jpg',
    category: 'Workshops & Training',
    badge: 'ID Credential',
  },

  // 23. Reasoning (Deduplicated: full LRC.jpg chosen, replacing cropped fragments)
  {
    id: 'cursa-stanford-logical',
    folder: 'Reasonning',
    title: 'Technology Entrepreneurship (Stanford) & Logical Reasoning',
    issuer: 'Stanford & CareerRide (Cursa Platform)',
    description: 'Certified in Stanford Technology Entrepreneurship (07h 19m) and Logical Reasoning by CareerRide (11h 02m) via Cursa educational platform.',
    image: '/certificates/Reasonning/LRC.jpg',
    category: 'Workshops & Training',
    badge: 'Dual Curriculum',
  },
  {
    id: 'cursa-public-speaking-skills',
    folder: 'Reasonning',
    title: 'Public Speaking and Presentation Skills',
    issuer: 'Cursa Educational Platform',
    description: 'Completed 8-hour comprehensive professional course in stage presence, speech structuring, vocal modulation, and audience persuasion.',
    image: '/certificates/Reasonning/Public Speaking.jpg',
    category: 'Workshops & Training',
    badge: 'Communication',
  },
  {
    id: 'cursa-mindvalley-public-speaking',
    folder: 'Reasonning',
    title: 'How To Become A Master In Public Speaking',
    issuer: 'Mindvalley Talks (Cursa)',
    description: 'Completed specialized masterclass course by Mindvalley Talks on impactful storytelling and high-stakes speaking techniques.',
    image: '/certificates/Reasonning/Public speaking how to.jpg',
    category: 'Workshops & Training',
    badge: 'Masterclass',
  },

  // 24. Scaller
  {
    id: 'scaler-dsa',
    folder: 'scaller',
    title: 'DSA with C++ - Scaler Academy',
    issuer: 'Scaler Academy',
    description: 'Mastered in-depth Data Structures & Algorithms using C++, covering linked lists, trees, dynamic programming, and algorithm optimization.',
    image: '/certificates/scaller/dsaScaller.png',
    category: 'Programming & Development',
    badge: 'DSA Mastery',
  },

  // 25. Skit Hackathon
  {
    id: 'skit-innovicion',
    folder: 'skit_hackthon',
    title: 'Innovicion Hackathon - ICI FEST 25',
    issuer: 'Swami Keshvanand Institute of Technology (SKIT)',
    description: 'Participated in the Innovicion Hackathon during ICI FEST 25 at SKIT Jaipur, engineering functional prototypes in an intense competitive environment.',
    image: '/certificates/skit_hackthon/ici_fest_hackathon.png',
    category: 'Hackathons & Contests',
    badge: 'Hackathon',
  },

  // 26. Tech Probe
  {
    id: 'tech-probe-web',
    folder: 'tech_probe',
    title: 'Web Development Workshop - Tech Probe',
    issuer: 'Tech Probe',
    description: 'Attended intensive hands-on workshop on modern HTML5, CSS3, JavaScript, and React component architectures.',
    image: '/certificates/tech_probe/Tech_probe.png',
    category: 'Workshops & Training',
    badge: 'Web Workshop',
  },
  {
    id: 'tata-crucible-quiz',
    folder: 'tech_probe',
    title: 'Tata Crucible Campus Quiz 2025',
    issuer: 'Tata Sons / Tata Crucible',
    description: 'Competed in Prelims Level 1 of India\'s largest and most prestigious national campus business quiz.',
    image: '/certificates/tech_probe/tata_crucible.png',
    category: 'Hackathons & Contests',
    badge: 'National Quiz',
  },
];

// Academic Studies & Marksheets
export const academicRecords = [
  {
    title: 'B.Tech 3rd Year 6th Semester Result',
    description: 'RTU Kota VI Semester — Computer Science & Engineering. SGPA: 9.28, cumulative CGPA: 9.11.',
    sgpa: '9.28',
    cgpa: '9.11',
    grade: 'SGPA 9.28 · CGPA 9.11',
    category: 'Academic',
    institution: 'RTU Kota / JECRC',
  },
  {
    title: 'B.Tech 3rd Year 5th Semester Result',
    description: 'RTU Kota V Semester Exam 2025 — Computer Science & Engineering. Cumulative CGPA on this marksheet: 9.08.',
    cgpa: '9.08',
    image: '/study/RTU-5TH SEM.jpeg',
    category: 'Academic',
    institution: 'RTU Kota / JECRC',
  },
  {
    title: 'B.Tech 2nd Year 4th Semester Result',
    description: 'RTU Kota IV Semester Exam 2025 — Computer Science & Engg. SGPA: 8.40, CGPA: 9.03. Subjects: DBMS, TOC, Computer Networks, Microprocessor & more.',
    image: '/study/rtu_4th_sem_result.png',
    category: 'Academic',
    institution: 'RTU Kota / JECRC',
  },
  {
    title: 'B.Tech 2nd Year 3rd Semester Result',
    description: 'RTU Kota III Semester Exam 2024 — Foundational data structures, discrete mathematics, and digital electronics.',
    image: '/study/RTU-3RD_SEM.jpeg',
    category: 'Academic',
    institution: 'RTU Kota / JECRC',
  },
  {
    title: 'B.Tech 1st Year 2nd Semester Result',
    description: 'Successful completion of the second semester with engineering physics, chemistry, and programming fundamentals.',
    image: '/study/RTU_2nd_Sem_Result.png',
    category: 'Academic',
    institution: 'RTU Kota / JECRC',
  },
  {
    title: 'B.Tech 1st Year 1st Semester Result',
    description: 'Initial academic performance establishing core principles of engineering mathematics and basic electronics.',
    image: '/study/Rtu_1st.jpg',
    category: 'Academic',
    institution: 'RTU Kota / JECRC',
  },
  {
    title: 'JEE Main Score Card',
    description: 'Rank and performance in the Joint Entrance Examination (Main) for national engineering admissions.',
    image: '/study/jeemain.png',
    category: 'Academic',
    institution: 'National Testing Agency (NTA)',
  },
  {
    title: '12th Grade - Rajasthan Board Education (RBSE)',
    description: 'Higher Secondary School Certificate examination passed with an outstanding 94.2% distinction in Science & Mathematics stream.',
    image: '/study/12th.png',
    category: 'Academic',
    institution: 'Board of Secondary Education Rajasthan',
  },
  {
    title: '10th Grade - Rajasthan Board Education (RBSE)',
    description: 'Secondary School examination passed with excellent distinction across all subjects from RBSE Ajmer.',
    image: '/study/10th.png',
    category: 'Academic',
    institution: 'Board of Secondary Education Rajasthan',
  },
];
