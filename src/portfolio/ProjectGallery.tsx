import design from "@/assets/gallery/referensi-design.webp";
import elise from "@/assets/gallery/elise.webp";
import alkimia from "@/assets/gallery/alkimia.webp";
import veritas from "@/assets/gallery/veritas.webp";
import news from "@/assets/gallery/raps-news.webp";
import shop from "@/assets/gallery/rapyshop.webp";
import planner from "@/assets/gallery/planner.webp";

const github = "https://github.com/ArrafiNurHafiz";
const demos = [
  {
    title: "Referensi Design",
    repo: "Referensi-design",
    url: "https://design.rapydev.my.id/",
    image: design,
    en: "Browse web designs, try interactive previews and download the HTML to study how they work.",
    id: "Jelajahi koleksi desain web, coba pratinjau interaktif, dan unduh HTML untuk mempelajari cara kerjanya.",
  },
  {
    title: "ELISE",
    url: "https://elise.utdi.me/",
    image: elise,
    en: "Verify grades and diplomas in your browser. Students choose which courses to share.",
    id: "Periksa keaslian nilai dan ijazah di peramban. Mahasiswa memilih mata kuliah yang ingin dibagikan.",
  },
  {
    title: "Alkimia",
    repo: "alkimia",
    url: "https://arrafinurhafiz.github.io/alkimia/",
    image: alkimia,
    en: "Step into a 3D chemistry lab and run guided experiments in your browser.",
    id: "Masuk ke laboratorium kimia 3D dan ikuti panduan praktikum langsung di peramban.",
  },
  {
    title: "VERITAS AI",
    repo: "Veritas-Ai",
    url: "https://frontend-iota-smoky-20.vercel.app/",
    image: veritas,
    en: "Review actions proposed by AI agents against policy rules before approving them.",
    id: "Periksa apakah tindakan yang diusulkan agen AI sesuai kebijakan sebelum menyetujuinya.",
  },
  {
    title: "Raps News",
    repo: "news-soocer",
    url: "https://fb-three-swart.vercel.app/",
    image: news,
    en: "Follow football news, fixtures and league tables across Indonesia and Europe.",
    id: "Ikuti berita sepak bola, jadwal pertandingan, dan klasemen liga Indonesia dan Eropa.",
  },
  {
    title: "RapyShop",
    repo: "bot-affiliate",
    url: "https://shop-beta-seven-56.vercel.app/",
    image: shop,
    en: "Search a curated Shopee catalog by category. A Telegram bot handles product updates.",
    id: "Cari produk pilihan Shopee berdasarkan kategori. Pengelola memperbarui katalog lewat bot Telegram.",
  },
  {
    title: "Read Aloud Planner",
    repo: "Read-Aloud-Planner",
    url: "https://taskforge-sooty.vercel.app/",
    image: planner,
    en: "Listen to your daily schedule and manage tasks with a keyboard or screen reader.",
    id: "Dengarkan jadwal harian dan kelola tugas dengan papan ketik atau pembaca layar.",
  },
];

const repositories = [
  {
    title: "Netrava",
    repo: "Netrava",
    en: "Obstacle alerts through sound and vibration",
    id: "Peringatan rintangan lewat suara dan getaran",
  },
  {
    title: "MediLens AI",
    repo: "MediLens-AI",
    en: "Medicine scanner with spoken instructions",
    id: "Pemindai obat dengan panduan suara",
  },
  {
    title: "NotchPulse",
    repo: "NotchPulse",
    en: "Desktop wellness reminders using on-device vision",
    id: "Pengingat kesehatan dengan pemrosesan visual di laptop",
  },
  {
    title: "FireChain AI",
    repo: "FireChain-AI",
    en: "Early warnings for peatland fires",
    id: "Peringatan dini kebakaran lahan gambut",
  },
  {
    title: "EchoGrid",
    repo: "EchoGrid",
    en: "Block puzzle on an 8 × 8 grid",
    id: "Permainan teka-teki balok di papan 8 × 8",
  },
];

export function ProjectGallery() {
  return (
    <section id="galeri" className="paper project-gallery" aria-labelledby="gallery-title">
      <div className="reel">
        <div className="reel-view">
          <div className="reel-head">
            <h2 id="gallery-title" data-id="Galeri proyek">
              Project gallery
            </h2>
            <div className="reel-controls">
              <button type="button" aria-label="Previous project" data-label="Proyek sebelumnya">
                ←
              </button>
              <span className="micro">
                <b>01</b> / {String(demos.length).padStart(2, "0")}
              </span>
              <button type="button" aria-label="Next project" data-label="Proyek berikutnya">
                →
              </button>
            </div>
          </div>
          <div className="reel-stage" aria-hidden="true">
            <canvas />
            <a tabIndex={-1} target="_blank" rel="noopener noreferrer" />
          </div>
          <div className="demo-grid" aria-live="polite">
            {demos.map(({ title, repo, url, image, en, id }) => (
              <article key={image}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <img src={image} alt="" width="1120" height="700" loading="lazy" />
                  <h3>
                    {title} <span aria-hidden="true">↗</span>
                  </h3>
                </a>
                <p data-id={id}>{en}</p>
                <a
                  href={repo ? `${github}/${repo}` : url}
                  className="micro"
                  aria-label={repo ? `${title} · GitHub` : undefined}
                  data-id={repo ? undefined : "Kunjungi situs"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {repo ? "GitHub" : "Visit site"}
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="repo-index">
        <div className="repo-heading">
          <h3 data-id="Proyek lain di GitHub">More on GitHub</h3>
          <canvas aria-hidden="true" />
        </div>
        <div className="repo-list">
          {repositories.map(({ title, repo, en, id }) => (
            <a
              key={repo}
              href={`${github}/${repo}`}
              className="repo-row"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>{title}</strong>
              <span data-id={id}>{en}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
          <a className="pill" href={`${github}?tab=repositories`} data-id="Semua repositori">
            All repositories
          </a>
        </div>
      </div>
    </section>
  );
}
