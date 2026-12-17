import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { mountPortfolio } from "@/portfolio/motion.js";
import { ProjectGallery } from "@/portfolio/ProjectGallery";
import stylesheet from "@/portfolio/portfolio.css?url";
import pencil from "@/assets/pencil.webp";
import clip from "@/assets/clip.webp";
import keyImage from "@/assets/key.webp";
import standing from "@/assets/standing.webp";
import sitting from "@/assets/sitting.webp";
import mirror from "@/assets/mirror.webp";
import hack from "@/assets/hack.webp";
import utdi from "@/assets/utdi.webp";
import utdiAwards from "@/assets/utdi-awards.webp";
import gayatama from "@/assets/gayatama.webp";
import nutri from "@/assets/p1.jpg";
import ruang from "@/assets/p2.jpg";
import autoSec from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ links: [{ rel: "stylesheet", href: stylesheet }] }),
  component: Index,
});

function Index() {
  const navigate = Route.useNavigate();
  useEffect(
    () =>
      mountPortfolio((hash) => {
        // The chapter timeline, not the start of its sticky container, sets the scroll target.
        void navigate({ hash, search: true, hashScrollIntoView: false, resetScroll: false });
      }),
    [navigate],
  );
  return (
    <>
      <Navigation />
      <main>
        <Intro />
        <Album />
        <Skills />
        <Experience />
        <Awards />
        <Competitions />
        <Projects />
        <ProjectGallery />
        <Resume />
      </main>
      <Contact />
    </>
  );
}
function Download({ className }: { className: "cv" | "pill" }) {
  return (
    <a href="/CV_Arrafi_Nur_Hafiz.pdf" download="CV_Arrafi_Nur_Hafiz.pdf" className={className}>
      <span data-id="Unduh CV">Download CV</span>
      <svg aria-hidden="true">
        <use href="#down" />
      </svg>
    </a>
  );
}

function Navigation() {
  return (
    <>
      <svg className="defs" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <symbol id="mark" viewBox="0 0 40 40">
            <path
              stroke="currentColor"
              strokeWidth="6"
              d="M20 0v40M0 20h40M10 2.68l20 34.64m-27.32-7.32 34.64-20M2.68 10l34.64 20M10 37.32l20-34.64"
            />
          </symbol>
          <symbol id="down" viewBox="0 0 24 24">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              d="M12 3v12M7 10l5 5 5-5M4 15v5h16v-5"
            />
          </symbol>
        </defs>
      </svg>
      <header>
        <a className="brand" href="#beranda">
          <svg>
            <use href="#mark" />
          </svg>
          Rapydev
        </a>
        <nav id="nav">
          <a href="#beranda" data-id="Beranda">
            Intro
          </a>
          <a href="#tentang" data-id="Profil">
            About
          </a>
          <a href="#keahlian" data-id="Keahlian">
            Skills
          </a>
          <a href="#pengalaman" data-id="Pengalaman">
            Experience
          </a>
          <a href="#prestasi" data-id="Prestasi">
            Awards
          </a>
          <a href="#proyek" data-id="Proyek">
            Projects
          </a>
          <a href="#kontak" data-id="Kontak">
            Contact
          </a>
        </nav>
        <div className="lang">
          <button lang="en" aria-label="English" aria-pressed="true">
            EN
          </button>
          <span>/</span>
          <button lang="id" aria-label="Bahasa Indonesia" aria-pressed="false">
            ID
          </button>
        </div>
        <button className="menu" aria-expanded="false" aria-controls="nav">
          <span>Menu</span>
          <span data-id="Tutup">Close</span>
        </button>
      </header>
    </>
  );
}

function Intro() {
  return (
    <section className="story" id="beranda">
      <div className="hero">
        <div className="stage-glow" aria-hidden="true"></div>
        <div className="scene" aria-hidden="true">
          <div className="mat">
            <canvas id="grid"></canvas>
          </div>
          <div className="lights"></div>
          <img className="pencil" src={pencil} alt="" />
          <img className="spare" src={clip} alt="" />
          <div className="grain"></div>
        </div>
        <div className="first-act">
          <div className="hero-title">
            <div className="micro availability" data-id="Terbuka untuk peluang kerja">
              Available for work
            </div>
            <h1>
              ARRAFI
              <br />
              NUR HAFIZ
            </h1>
          </div>
          <button className="key" aria-label="View projects" data-label="Lihat proyek">
            <img src={keyImage} alt="" draggable="false" fetchPriority="high" />
          </button>
          <div className="intro">
            <p data-id="Saya seorang software engineer di Yogyakarta yang membangun aplikasi web dan sistem otomasi AI.">
              I’m a software engineer based in Yogyakarta, building web apps and AI automation
              tools.
            </p>
            <div className="actions">
              <a href="#proyek" className="pill" data-id="Lihat proyek">
                View projects
              </a>
              <Download className="cv" />
            </div>
          </div>
          <a
            href="#tentang"
            className="polaroid"
            aria-label="About Arrafi Nur Hafiz"
            data-label="Tentang Arrafi Nur Hafiz"
          >
            <b>
              <img id="standing" src={standing} width="1536" height="2048" alt="Arrafi Nur Hafiz" />
            </b>
            <span>Arrafi Nur Hafiz</span>
            <i></i>
          </a>
          <a href="#engineering" className="scroll micro">
            <span className="mouse"></span>
            <span data-id="Gulir ke bawah">Scroll to explore</span>
          </a>
        </div>
        <div className="next-act" aria-hidden="true">
          <div className="pair">
            <h2 data-id="Aplikasi web">Full-stack web</h2>
            <p data-id="Saya membuat Nutri-Share untuk membantu bank makanan menentukan prioritas penyaluran pangan.">
              I built Nutri-Share to help food banks decide where to send surplus food.
            </p>
          </div>
          <div className="ai-head">
            <h2 data-id="AI &amp; Otomasi">AI &amp; Automation</h2>
            <svg>
              <use href="#mark" />
            </svg>
          </div>
          <div className="ai-note">
            <p data-id="Di KWaS, saya mengembangkan agen AI untuk memantau proses produksi dan pemeriksaan mutu.">
              At KWaS, I’m building an AI agent to track production and quality checks.
            </p>
          </div>
          <div className="hint micro" data-id="Gerakkan kursor di atas tangan">
            Hover over the hand
          </div>
        </div>
        <canvas className="world" aria-hidden="true"></canvas>
        <a className="skip micro" href="#tentang" data-id="Lewati intro">
          Skip intro
        </a>
      </div>
      <div id="engineering" aria-hidden="true"></div>
    </section>
  );
}

function Album() {
  return (
    <section id="tentang" className="chapter album paper">
      <div className="view">
        <div className="line micro">
          <span data-id="Tentang saya">About me</span>
          <span>Yogyakarta, ID</span>
        </div>
        <canvas className="bridge" aria-hidden="true"></canvas>
        <div className="album-body">
          <div className="profile">
            <h2 data-id="Di balik kode">Behind the code</h2>
            <p data-id="Saya Arrafi, mahasiswa Sistem Informasi di Universitas Teknologi Digital Indonesia (UTDI). Saya mengembangkan aplikasi web dari antarmuka hingga basis data, dengan perhatian khusus pada privasi dan keamanan.">
              I’m Arrafi, an Information Systems student at Universitas Teknologi Digital Indonesia
              (UTDI). I build web applications from the interface to the database, with a focus on
              privacy and security.
            </p>
            <p data-id="Saat ini saya mengembangkan agen AI untuk memantau produksi. Di luar pekerjaan, saya berbagi tutorial Linux dan pemrograman lewat RapyTech.">
              I’m currently building an AI agent to track manufacturing workflows. Outside work, I
              share Linux and programming tutorials on RapyTech.
            </p>
            <Download className="pill" />
          </div>
          <div className="photos">
            <button className="print" data-full="sitting">
              <img id="sitting" src={sitting} alt="Arrafi Nur Hafiz" width="1536" height="2048" />
            </button>
            <button className="print" data-full="mirror">
              <img id="mirror" src={mirror} alt="Arrafi Nur Hafiz" width="1536" height="2048" />
            </button>
            <button className="print" data-full="standing">
              <img src={standing} alt="Arrafi Nur Hafiz" width="1536" height="2048" />
            </button>
            <div className="photo-nav">
              <button aria-label="Previous portrait" data-label="Potret sebelumnya">
                ←
              </button>
              <span>Arrafi Nur Hafiz</span>
              <button aria-label="Next portrait" data-label="Potret berikutnya">
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <div id="keahlian" className="chapter studio">
      <div className="view">
        <div className="meter"></div>
        <div className="lathe" aria-hidden="true">
          <svg viewBox="0 0 500 500">
            <circle
              cx="250"
              cy="250"
              r="233"
              fill="none"
              stroke="currentColor"
              strokeDasharray="1 5.1"
              strokeWidth="14"
            />
            <circle
              cx="250"
              cy="250"
              r="208"
              fill="none"
              stroke="currentColor"
              strokeDasharray="80 10 10 10"
            />
          </svg>
        </div>
        <div className="prop-shadow"></div>
        <canvas className="prop" aria-hidden="true"></canvas>
        <section className="stack">
          <div className="line micro">
            <h2 data-id="Keahlian">Tech stack</h2>
            <span>01 / 04</span>
          </div>
          <div className="stack-list">
            <details open>
              <summary>Frontend</summary>
              <p>
                React, Next.js, TypeScript, JavaScript, Tailwind CSS, TanStack Query &amp; Router
              </p>
            </details>
            <details>
              <summary>Backend &amp; data</summary>
              <p>Node.js, Express.js, Python, FastAPI, PHP, Laravel, PostgreSQL, MySQL</p>
            </details>
            <details>
              <summary data-id="AI &amp; keamanan">AI &amp; security</summary>
              <p data-id="Agen AI, sistem multiagen, API LLM, zero-knowledge proofs, autentikasi, RBAC, Ed25519">
                AI agents, multi-agent systems, LLM APIs, zero-knowledge proofs, authentication,
                RBAC, Ed25519
              </p>
            </details>
            <details>
              <summary data-id="DevOps &amp; pengujian">DevOps &amp; testing</summary>
              <p>Linux, Shell, Docker, Compose, Git, GitHub, CI/CD, Playwright</p>
            </details>
          </div>
          <div className="chart" aria-hidden="true">
            <svg viewBox="0 0 600 180" preserveAspectRatio="none">
              <path
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                pathLength="1"
                d="M0 172 C130 172 140 39 230 40 S324 141 390 112 S475 5 600 5"
              />
            </svg>
            <span className="micro">Build</span>
            <span className="micro">Test</span>
            <span className="micro">Deploy</span>
          </div>
        </section>
        <section className="privacy">
          <div className="line micro">
            <span data-id="Privasi">Privacy</span>
            <span>Ruang Aman</span>
          </div>
          <div>
            <h2 data-id="Tanpa nama">No names</h2>
            <p data-id="Di Ruang Aman, pelapor bisa membuktikan keanggotaan tanpa menyebutkan nama.">
              In Ruang Aman, people can prove they belong to a group without sharing their names.
            </p>
            <label className="micro" htmlFor="legend" data-id="Tulisan tombol">
              Key label
            </label>
            <input
              id="legend"
              maxLength={10}
              defaultValue="ANON"
              autoComplete="off"
              spellCheck={false}
            />
            <button id="flip" className="pill">
              <span data-id="Balik tombol">Flip key</span> ⟳
            </button>
          </div>
          <output htmlFor="legend" aria-live="off"></output>
        </section>
        <section className="inspect">
          <div className="line micro">
            <span data-id="Detail antarmuka">Interface detail</span>
            <span>Nutri-Share</span>
          </div>
          <div className="loupe">
            <img src={nutri} alt="Nutri-Share" />
            <div aria-hidden="true">
              <img src={nutri} alt="" />
            </div>
          </div>
          <p className="micro" data-id="Geser kaca pembesar untuk melihat detail">
            Move the lens to inspect the details
          </p>
        </section>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section id="pengalaman" className="chapter career">
      <div className="view">
        <div className="loom" aria-hidden="true">
          <svg>
            <use href="#mark" />
          </svg>
        </div>
        <div className="path-title" aria-hidden="true" data-id="Karier">
          Career
        </div>
        <div className="record">
          <div className="line micro">
            <span data-id="Perjalanan karier">Career</span>
            <a href="#prestasi" data-id="Penghargaan">
              Awards
            </a>
          </div>
          <h2 data-id="Pengalaman">Experience</h2>
          <div className="rows">
            <article>
              <span className="micro" data-id="Agu 2026 – Kini">
                Aug 2026 – Present
              </span>
              <div>
                <h3 data-id="Magang Full-Stack Developer">Full-Stack Developer Intern</h3>
                <span>CV Karya Wahana Sentosa</span>
              </div>
              <p data-id="Saya mengembangkan aplikasi pendamping MRP dengan agen AI untuk memantau kebutuhan material, proses produksi, dan pemeriksaan mutu secara langsung.">
                I build an AI companion for material requirements planning, helping teams track
                supplies, production and quality checks in real time.
              </p>
            </article>
            <article>
              <span className="micro" data-id="2025 – Kini">
                2025 – Present
              </span>
              <div>
                <h3 data-id="Kreator konten teknologi">Tech Creator &amp; Educator</h3>
                <span>YouTube &amp; TikTok</span>
              </div>
              <p data-id="Saya membuat tutorial Linux, penyiapan lingkungan pengembangan, pemrograman web, dan otomasi AI.">
                I make tutorials on Linux, development environments, web engineering and AI
                automation.
              </p>
            </article>
            <article>
              <span className="micro" data-id="2024 – Kini">
                2024 – Present
              </span>
              <div>
                <h3 data-id="Mahasiswa Sistem Informasi">Information Systems Student</h3>
                <span>Universitas Teknologi Digital Indonesia</span>
              </div>
              <p data-id="Saya mempelajari rekayasa perangkat lunak, sistem pendukung keputusan, kriptografi terapan, dan basis data relasional.">
                I study software engineering, decision support systems, applied cryptography and
                relational databases.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function Awards() {
  return (
    <section id="prestasi" className="chapter honors paper">
      <div className="view">
        <div className="line micro">
          <span data-id="Kompetisi">Competitions</span>
          <a href="#dokumentasi" data-id="Lihat dokumentasi">
            View photos
          </a>
        </div>
        <h2 data-id="Penghargaan">Awards</h2>
        <div className="rows awards">
          <article>
            <span className="micro">2026</span>
            <h3>COMPSPHERE 12 — HACKSPHERE</h3>
            <p data-id="Nilai presentasi tertinggi · International Web3 Hackathon">
              Highest Pitching Score · International Web3 Hackathon
            </p>
          </article>
          <article>
            <span className="micro">2026</span>
            <h3>GAYATAMA</h3>
            <p data-id="Finalis Teknologi Web · Universitas Negeri Surabaya">
              Web Technology Finalist · Universitas Negeri Surabaya
            </p>
          </article>
          <article>
            <span className="micro">2026</span>
            <h3>IEEE YESIST12</h3>
            <p data-id="Finalis internasional · IEEE Indonesia Section &amp; UNM">
              International Finalist · IEEE Indonesia Section &amp; UNM
            </p>
          </article>
          <article>
            <span className="micro">2026</span>
            <h3>Indonesia–Singapore Essay</h3>
            <p data-id="Peringkat 100 dari 314 · Seamplified Media">
              Ranked 100 of 314 · Seamplified Media
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

const competitionPhotos = [
  {
    id: "hack",
    image: hack,
    width: 720,
    height: 1280,
    alt: "HackSphere team presenting ELISE",
    title: "CompSphere 12",
    event: "HackSphere",
    en: "Our team earned the highest pitching score at the International Web3 Hackathon.",
    indonesian: "Tim kami meraih nilai presentasi tertinggi di International Web3 Hackathon.",
  },
  {
    id: "utdi",
    image: utdi,
    width: 621,
    height: 784,
    alt: "Nutri-Share • ShareVolution • UTDI",
    title: "Nutri-Share",
    event: "IEEE YESIST12",
    en: "My team, ShareVolution, took Nutri-Share to the 2026 IEEE YESIST12 Grand Final.",
    indonesian:
      "Bersama tim ShareVolution, saya membawa Nutri-Share ke Grand Final IEEE YESIST12 2026.",
  },
  {
    id: "utdi-awards",
    image: utdiAwards,
    width: 627,
    height: 783,
    alt: "Nurul Layli & Arrafi Nur Hafiz • UTDI",
    title: "UTDI",
    event: "2 Silver · 1 Bronze",
    eventId: "2 Perak · 1 Perunggu",
    en: "Nurul Layli and I won silver for Nutri-Share and Ruang Aman, and bronze for SmartBank Syariah AI.",
    indonesian:
      "Bersama Nurul Layli, saya meraih perak untuk Nutri-Share dan Ruang Aman, serta perunggu untuk SmartBank Syariah AI.",
  },
  {
    id: "gayatama",
    image: gayatama,
    width: 624,
    height: 784,
    alt: "Tim Bismillah Menang • Grand Final GAYATAMA 5",
    title: "Ruang Aman",
    event: "GAYATAMA 5 · UNESA",
    en: "Our team, Bismillah Menang, reached the Grand Final of UNESA’s International Web Technology Competition with Ruang Aman.",
    indonesian:
      "Tim kami, Bismillah Menang, melaju ke Grand Final International Web Technology Competition UNESA dengan Ruang Aman.",
  },
];

function Competitions() {
  return (
    <section id="dokumentasi" className="chapter competition">
      <div className="view">
        <div className="line micro">
          <span data-id="Dokumentasi lomba">Competition photos</span>
          <span>2026</span>
        </div>
        <div className="strip">
          {competitionPhotos.map((photo, index) => (
            <article key={photo.id}>
              <div>
                <span className="micro">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(competitionPhotos.length).padStart(2, "0")}
                </span>
                <h2>{photo.title}</h2>
                <h3 data-id={photo.eventId}>{photo.event}</h3>
                <p data-id={photo.indonesian}>{photo.en}</p>
              </div>
              <button data-full={photo.id}>
                <img
                  id={photo.id}
                  src={photo.image}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                />
              </button>
            </article>
          ))}
        </div>
        <div className="strip-nav">
          <button aria-label="Previous photo" data-label="Foto sebelumnya">
            ←
          </button>
          <i></i>
          <button aria-label="Next photo" data-label="Foto berikutnya">
            →
          </button>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="proyek" className="project-track">
      <div className="projects">
        <div className="line micro">
          <span data-id="Proyek pilihan">Selected projects</span>
          <a href="#galeri">
            <span data-id="Galeri proyek">Project gallery</span> <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="showcase">
          <div className="choices" role="group" aria-label="Projects" data-label="Proyek">
            <button aria-pressed="true" aria-controls="nutri">
              Nutri-Share
            </button>
            <button aria-pressed="false" aria-controls="ruang">
              Ruang Aman
            </button>
            <button aria-pressed="false" aria-controls="autosec">
              AutoSec-Patch
            </button>
            <div className="key-stage" aria-hidden="true">
              <canvas></canvas>
            </div>
          </div>
          <div className="slides" aria-live="polite">
            <article id="nutri">
              <img
                id="nutri-interface"
                src={nutri}
                width="992"
                height="672"
                alt="Nutri-Share"
                loading="lazy"
              />
              <div>
                <h3 className="micro" data-id="Sistem pendukung keputusan">
                  Decision support system
                </h3>
                <p data-id="Nutri-Share membantu bank makanan menentukan prioritas penyaluran surplus pangan menggunakan metode Hybrid Entropy-TOPSIS.">
                  Nutri-Share helps food banks prioritize where surplus food goes using the Hybrid
                  Entropy-TOPSIS decision method.
                </p>
                <a href="https://nutrishare.web.id" className="pill" data-id="Buka proyek">
                  Open project
                </a>
              </div>
            </article>
            <article hidden id="ruang">
              <img src={ruang} width="992" height="672" alt="Ruang Aman" loading="lazy" />
              <div>
                <h3 className="micro" data-id="Privasi &amp; kriptografi">
                  Privacy &amp; cryptography
                </h3>
                <p data-id="Ruang Aman memungkinkan pengguna melaporkan perundungan secara anonim. Zero-knowledge proof dari Semaphore memverifikasi keanggotaan tanpa mengungkap identitas pelapor.">
                  Ruang Aman lets people report bullying anonymously. Semaphore’s zero-knowledge
                  proofs verify group membership while keeping the reporter’s identity private.
                </p>
                <a className="pill" href="https://ruang.rapsdev.web.id" data-id="Buka proyek">
                  Open project
                </a>
              </div>
            </article>
            <article hidden id="autosec">
              <img src={autoSec} width="1536" height="1024" alt="AutoSec-Patch" loading="lazy" />
              <div>
                <h3 className="micro" data-id="AI &amp; keamanan aplikasi">
                  AI &amp; application security
                </h3>
                <p data-id="AutoSec-Patch adalah proyek riset yang mempelajari cara sejumlah agen AI bekerja sama untuk menemukan dan memperbaiki masalah keamanan perangkat lunak.">
                  AutoSec-Patch is a research project exploring how multiple AI agents can work
                  together to identify and fix software security issues.
                </p>
                <a
                  className="pill"
                  href="https://github.com/ArrafiNurHafiz/AutoSec-Patch"
                  data-id="Lihat di GitHub"
                >
                  View on GitHub
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section id="resume" className="chapter resume paper">
      <div className="view">
        <div className="line micro">
          <span data-id="Riwayat hidup">Curriculum vitae</span>
          <span>PDF</span>
        </div>
        <div className="sheet">
          <span className="micro">Rapydev / CV</span>
          <h2>
            Arrafi
            <br />
            Nur Hafiz
          </h2>
          <p>
            Software Engineer
            <br />
            Yogyakarta, Indonesia
          </p>
          <Download className="pill" />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <>
      <footer id="kontak" className="chapter">
        <div className="view">
          <canvas className="dust" aria-hidden="true"></canvas>
          <div className="line micro">
            <span data-id="Kontak">Contact</span>
            <span className="availability" data-id="Terbuka untuk peluang kerja">
              Available for work
            </span>
          </div>
          <h2 data-id="Mari bekerja sama.">Let’s work together.</h2>
          <div className="reach">
            <a href="mailto:arrafinur3@gmail.com">arrafinur3@gmail.com</a>
            <a href="https://wa.me/6285927274835">WhatsApp</a>
            <button className="copy-email micro" data-id="Salin email">
              Copy email
            </button>
          </div>
          <div className="social micro">
            <a href="https://github.com/ArrafiNurHafiz">GitHub</a>
            <a href="https://www.linkedin.com/in/arrafinurhafiz">LinkedIn</a>
            <a href="https://www.youtube.com/@RapyTech">YouTube</a>
            <a href="https://www.instagram.com/affiizzz/">Instagram</a>
            <a href="https://www.tiktok.com/@arrafinurhz">TikTok</a>
          </div>
          <div className="line micro">
            <span>© 2026 Arrafi Nur Hafiz</span>
            <a href="#beranda" data-id="Kembali ke atas">
              Back to top
            </a>
          </div>
        </div>
      </footer>
      <dialog id="viewer" aria-label="Photo">
        <img alt="" />
        <form method="dialog">
          <button className="micro" data-id="Tutup ×">
            Close ×
          </button>
        </form>
      </dialog>
      <div className="reading" aria-hidden="true">
        <i></i>
      </div>
    </>
  );
}
