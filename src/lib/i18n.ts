export type Lang = "en" | "id";

export interface TranslationContent {
  ticker: string;
  nav: {
    beranda: string;
    tentang: string;
    keahlian: string;
    proyek: string;
    pengalaman: string;
    prestasi: string;
    kontak: string;
  };
  header: {
    contactCta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    status: string;
    roleBadge: string;
    bio: string;
    location: string;
    viewProjects: string;
    downloadCv: string;
    available: string;
  };
  pillars: {
    title: string;
    desc: string;
  }[];
  about: {
    sectionTitle: string;
    sectionNote: string;
    headline: string;
    p1: string;
    p2: string;
    eduLabel: string;
    eduValue: string;
    roleLabel: string;
  };
  skills: {
    sectionTitle: string;
    sectionNote: string;
    categories: {
      category: string;
      items: string[];
    }[];
  };
  projects: {
    sectionTitle: string;
    sectionNote: string;
    cta: string;
    items: {
      title: string;
      tag: string;
      desc: string;
    }[];
  };
  experience: {
    sectionTitle: string;
    sectionNote: string;
    items: {
      period: string;
      value: string;
      role: string;
      place: string;
      detail: string;
      highlights?: string[];
    }[];
  };
  achievements: {
    sectionTitle: string;
    sectionNote: string;
    items: {
      year: string;
      title: string;
      role: string;
      org: string;
    }[];
  };
  contact: {
    sectionTitle: string;
    sectionNote: string;
    headline: string;
    desc: string;
    sendEmail: string;
    whatsapp: string;
    downloadResume: string;
  };
  footer: {
    copyright: string;
  };
}

export const translations: Record<Lang, TranslationContent> = {
  en: {
    ticker:
      "FULL-STACK DEVELOPMENT ✳ APPLICATION SECURITY ✳ AI & AUTOMATION ✳ FULL-STACK DEVELOPMENT ✳ APPLICATION SECURITY ✳ AI & AUTOMATION ✳\u00a0",
    nav: {
      beranda: "Home",
      tentang: "About",
      keahlian: "Skills",
      proyek: "Projects",
      pengalaman: "Experience",
      prestasi: "Awards",
      kontak: "Contact",
    },
    header: {
      contactCta: "Contact",
      openMenu: "Open navigation",
      closeMenu: "Close navigation",
    },
    hero: {
      status: "STATUS: OPEN FOR WORK",
      roleBadge: "Software Engineer / Full-Stack Developer / AI Engineer",
      bio: "Information Systems undergraduate at UTDI — Software Engineer, Full-Stack Developer, & AI Engineer. Focused on modern web architecture, decentralized system security, Zero-Knowledge Proofs, and AI-driven automation.",
      location: "Yogyakarta, Indonesia · Universitas Teknologi Digital Indonesia (UTDI)",
      viewProjects: "View Work & Projects",
      downloadCv: "Download CV",
      available: "Available",
    },
    pillars: [
      {
        title: "Full-Stack Web",
        desc: "Modern React & Next.js frontend architecture, resilient RESTful APIs, and relational databases.",
      },
      {
        title: "Application Security",
        desc: "Verified AppSec defenses, Zero-Knowledge Proofs (Semaphore), and RBAC access control.",
      },
      {
        title: "AI & Automation",
        desc: "Multi-agent AI swarms, decision support systems (TOPSIS), and automated operational workflows.",
      },
      {
        title: "Linux & DevOps",
        desc: "Daily development in pure Linux environments, Docker containerization, and server management.",
      },
    ],
    about: {
      sectionTitle: "About Me",
      sectionNote: "BIO & BACKGROUND",
      headline: "Engineering software systems that are secure, reliable, and impactful.",
      p1: "I am an Information Systems undergraduate at Universitas Teknologi Digital Indonesia (UTDI) focused on end-to-end modern web engineering.",
      p2: "My exploration covers application security defenses, decentralized Zero-Knowledge cryptography, and applied artificial intelligence systems. I also actively share technical tutorials through digital content.",
      eduLabel: "[ Education ]",
      eduValue: "B.S. Information Systems, UTDI",
      roleLabel: "[ Role ]",
    },
    skills: {
      sectionTitle: "Skills & Tech Stack",
      sectionNote: "TECH STACK & TOOLS",
      categories: [
        {
          category: "Frontend Architecture",
          items: [
            "React & Next.js",
            "TypeScript & JavaScript",
            "Tailwind CSS",
            "TanStack Query / Router",
          ],
        },
        {
          category: "Backend & Data",
          items: [
            "Node.js & Express.js",
            "Python & FastAPI",
            "PHP & Laravel",
            "PostgreSQL & MySQL",
          ],
        },
        {
          category: "AI & Security",
          items: [
            "AI Agents & Multi-Agent Swarms",
            "LLM APIs & Agent Governance",
            "Zero-Knowledge Proofs (ZKP)",
            "Auth, RBAC & Ed25519",
          ],
        },
        {
          category: "DevOps & Quality",
          items: [
            "Linux OS & Shell",
            "Docker & Compose",
            "Git, GitHub & CI/CD",
            "Playwright E2E & Testing",
          ],
        },
      ],
    },
    projects: {
      sectionTitle: "Featured Projects",
      sectionNote: "DEPLOYMENTS & RESEARCH",
      cta: "Open Project",
      items: [
        {
          title: "Nutri-Share",
          tag: "Decision Support System",
          desc: "Web-based decision support system for surplus food & foodbank distribution powered by Hybrid Entropy-TOPSIS.",
        },
        {
          title: "RUANG AMAN",
          tag: "Zero-Knowledge Proof",
          desc: "Anonymous anti-bullying whistleblowing platform using Semaphore ZKP cryptography without revealing reporter identity.",
        },
        {
          title: "AutoSec-Patch",
          tag: "Autonomous AI Swarm",
          desc: "Adversarial Co-Evolution Multi-Agent Swarm for autonomous vulnerability discovery and security patching.",
        },
      ],
    },
    experience: {
      sectionTitle: "Experience & Track Record",
      sectionNote: "CAREER & ROLES",
      items: [
        {
          period: "Aug 2026 – Present",
          value: "2026-08",
          role: "Full-Stack Developer Intern",
          place: "CV Karya Wahana Sentosa (KWaS)",
          detail:
            "Designing and building an automated Material Requirements Planning (MRP) companion system powered by an AI Agent for end-to-end production tracking and Quality Control (QC).",
          highlights: [
            "Build an automated MRP companion system with an AI Agent to monitor production workflows, material requirements, and Quality Control (QC) inspections in real time.",
            "Develop responsive frontend interfaces, structured backend APIs, and end-to-end system integration to accelerate manufacturing execution.",
            "Guide stakeholders on MRP concepts, system workflows, and standardized digital production tracking & QC.",
          ],
        },
        {
          period: "2024 – Present",
          value: "2024",
          role: "Information Systems Undergraduate",
          place: "Universitas Teknologi Digital Indonesia (UTDI)",
          detail:
            "Studying software systems engineering, decision support computing, applied cryptography, and relational database administration.",
        },
        {
          period: "2025 – Present",
          value: "2025",
          role: "Tech Content Creator & Educator",
          place: "YouTube @RapyTech & TikTok",
          detail:
            "Sharing educational content on the Linux ecosystem, development environment setup, web engineering, and AI automation.",
        },
      ],
    },
    achievements: {
      sectionTitle: "Awards & Achievements",
      sectionNote: "HONORS & CITATIONS",
      items: [
        {
          year: "2026",
          title: "COMPSPHERE 12 — HACKSPHERE",
          role: "Highest Pitching Score",
          org: "International Web3 Hackathon (Devpost)",
        },
        {
          year: "2026",
          title: "GAYATAMA 2026",
          role: "Web Technology Finalist",
          org: "Universitas Negeri Surabaya",
        },
        {
          year: "2026",
          title: "IEEE YESIST12 2026",
          role: "International Finalist",
          org: "IEEE Indonesia Section & UNM",
        },
        {
          year: "2026",
          title: "Indonesia–Singapore Essay",
          role: "Rank 100 / 314",
          org: "Seamplified Media Pte. Ltd.",
        },
      ],
    },
    contact: {
      sectionTitle: "Contact & Discussion",
      sectionNote: "GET IN TOUCH",
      headline: "Let’s discuss your next idea and collaboration.",
      desc: "Open to software engineering opportunities, web application security exploration, automation research, and educational content collaborations.",
      sendEmail: "Send Email Message",
      whatsapp: "Direct WhatsApp",
      downloadResume: "Download Resume (PDF)",
    },
    footer: {
      copyright: "© 2026 · Built with modern web architecture · Sheet 01 / 01",
    },
  },
  id: {
    ticker:
      "FULL-STACK DEVELOPMENT ✳ APPLICATION SECURITY ✳ AI & OTOMASI ✳ FULL-STACK DEVELOPMENT ✳ APPLICATION SECURITY ✳ AI & OTOMASI ✳\u00a0",
    nav: {
      beranda: "Beranda",
      tentang: "Tentang",
      keahlian: "Keahlian",
      proyek: "Proyek",
      pengalaman: "Pengalaman",
      prestasi: "Prestasi",
      kontak: "Kontak",
    },
    header: {
      contactCta: "Hubungi",
      openMenu: "Buka navigasi",
      closeMenu: "Tutup navigasi",
    },
    hero: {
      status: "STATUS: OPEN FOR WORK",
      roleBadge: "Software Engineer / Full-Stack Developer / AI Engineer",
      bio: "Mahasiswa Sistem Informasi UTDI — Software Engineer, Full-Stack Developer, & AI Engineer. Berfokus pada rekayasa modern web architecture, keamanan sistem terdesentralisasi, Zero-Knowledge Proofs, dan otomasi berbasis AI.",
      location: "Yogyakarta, Indonesia · Universitas Teknologi Digital Indonesia (UTDI)",
      viewProjects: "Lihat Karya & Proyek",
      downloadCv: "Download CV",
      available: "Available",
    },
    pillars: [
      {
        title: "Full-Stack Web",
        desc: "Arsitektur frontend modern React & Next.js, API RESTful tangguh, dan database relasional.",
      },
      {
        title: "Application Security",
        desc: "Penerapan pertahanan AppSec terverifikasi, Zero-Knowledge Proof (Semaphore), dan kontrol RBAC.",
      },
      {
        title: "AI & Otomasi",
        desc: "Eksplorasi multi-agent AI swarm, sistem pendukung keputusan (TOPSIS), dan workflow otomasi.",
      },
      {
        title: "Linux & DevOps",
        desc: "Pengembangan harian di lingkungan Linux murni, containerisasi Docker, dan manajemen server.",
      },
    ],
    about: {
      sectionTitle: "Tentang Saya",
      sectionNote: "BIO & LATAR BELAKANG",
      headline: "Mengembangkan sistem perangkat lunak yang aman, andal, dan bermanfaat nyata.",
      p1: "Saya adalah mahasiswa Sistem Informasi di Universitas Teknologi Digital Indonesia (UTDI) yang berfokus pada rekayasa web modern dari hulu ke hilir.",
      p2: "Fokus eksplorasi saya meliputi pertahanan keamanan aplikasi, kriptografi desentralisasi Zero-Knowledge, dan sistem kecerdasan buatan terapan. Selain itu, saya aktif membagikan tutorial teknis melalui konten digital.",
      eduLabel: "[ Pendidikan ]",
      eduValue: "S1 Sistem Informasi, UTDI",
      roleLabel: "[ Peran ]",
    },
    skills: {
      sectionTitle: "Keahlian & Teknologi",
      sectionNote: "TECH STACK & TOOLS",
      categories: [
        {
          category: "Frontend Architecture",
          items: [
            "React & Next.js",
            "TypeScript & JavaScript",
            "Tailwind CSS",
            "TanStack Query / Router",
          ],
        },
        {
          category: "Backend & Data",
          items: [
            "Node.js & Express.js",
            "Python & FastAPI",
            "PHP & Laravel",
            "PostgreSQL & MySQL",
          ],
        },
        {
          category: "AI & Security",
          items: [
            "AI Agents & Multi-Agent Swarms",
            "LLM APIs & Agent Governance",
            "Zero-Knowledge Proofs (ZKP)",
            "Auth, RBAC & Ed25519",
          ],
        },
        {
          category: "DevOps & Quality",
          items: [
            "Linux OS & Shell",
            "Docker & Compose",
            "Git, GitHub & CI/CD",
            "Playwright E2E & Testing",
          ],
        },
      ],
    },
    projects: {
      sectionTitle: "Proyek Unggulan",
      sectionNote: "DEPLOYMENTS & RESEARCH",
      cta: "Buka Proyek",
      items: [
        {
          title: "Nutri-Share",
          tag: "Decision Support System",
          desc: "Sistem pendukung keputusan berbasis web untuk distribusi makanan surplus & foodbank dengan metode Hybrid Entropy-TOPSIS.",
        },
        {
          title: "RUANG AMAN",
          tag: "Zero-Knowledge Proof",
          desc: "Platform whistleblowing pelaporan perundungan anonim dengan verifikasi kriptografi Semaphore ZKP tanpa mengungkap identitas pelapor.",
        },
        {
          title: "AutoSec-Patch",
          tag: "Autonomous AI Swarm",
          desc: "Adversarial Co-Evolution Multi-Agent Swarm untuk penemuan kerentanan kode dan penambalan patch keamanan secara mandiri.",
        },
      ],
    },
    experience: {
      sectionTitle: "Pengalaman & Rekam Jejak",
      sectionNote: "CAREER & ROLES",
      items: [
        {
          period: "Agu 2026 – Sekarang",
          value: "2026-08",
          role: "Full-Stack Developer Intern",
          place: "CV Karya Wahana Sentosa (KWaS)",
          detail:
            "Merancang dan membangun sistem pendamping Material Requirements Planning (MRP) berbasis otomasi dan AI Agent untuk pelacakan produksi (production tracking) serta Quality Control (QC) secara end-to-end.",
          highlights: [
            "Membangun sistem pendamping MRP terotomasi dengan AI Agent untuk memantau alur produksi, kebutuhan material, dan inspeksi Quality Control (QC) secara real-time.",
            "Mengembangkan antarmuka frontend, backend API, dan integrasi sistem end-to-end guna mempercepat perencanaan serta eksekusi manufaktur.",
            "Mendampingi stakeholder dalam memahami konsep MRP, alur kerja sistem, dan standarisasi pelacakan produksi serta QC digital.",
          ],
        },
        {
          period: "2024 – Sekarang",
          value: "2024",
          role: "Mahasiswa S1 Sistem Informasi",
          place: "Universitas Teknologi Digital Indonesia (UTDI)",
          detail:
            "Mendalami rekayasa sistem perangkat lunak, komputasi pendukung keputusan, kriptografi terapan, dan administrasi basis data relasional.",
        },
        {
          period: "2025 – Sekarang",
          value: "2025",
          role: "Tech Content Creator & Educator",
          place: "YouTube @RapyTech & TikTok",
          detail:
            "Membagikan materi edukatif seputar ekosistem Linux, konfigurasi development environment, web engineering, dan otomasi kecerdasan buatan.",
        },
      ],
    },
    achievements: {
      sectionTitle: "Prestasi & Penghargaan",
      sectionNote: "HONORS & CITATIONS",
      items: [
        {
          year: "2026",
          title: "COMPSPHERE 12 — HACKSPHERE",
          role: "Highest Pitching Score",
          org: "International Web3 Hackathon (Devpost)",
        },
        {
          year: "2026",
          title: "GAYATAMA 2026",
          role: "Finalis Web Technology",
          org: "Universitas Negeri Surabaya",
        },
        {
          year: "2026",
          title: "IEEE YESIST12 2026",
          role: "International Finalist",
          org: "IEEE Indonesia Section & UNM",
        },
        {
          year: "2026",
          title: "Indonesia–Singapore Essay",
          role: "Peringkat 100 / 314",
          org: "Seamplified Media Pte. Ltd.",
        },
      ],
    },
    contact: {
      sectionTitle: "Kontak & Diskusi",
      sectionNote: "GET IN TOUCH",
      headline: "Mari diskusikan ide dan kolaborasi berikutnya.",
      desc: "Terbuka untuk kesempatan rekayasa perangkat lunak, eksplorasi keamanan aplikasi web, riset otomasi, maupun kolaborasi konten edukatif.",
      sendEmail: "Kirim Pesan Email",
      whatsapp: "WhatsApp Langsung",
      downloadResume: "Download Resume (PDF)",
    },
    footer: {
      copyright: "© 2026 · Built with modern web architecture · Sheet 01 / 01",
    },
  },
};
