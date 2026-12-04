import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./splitbill.css";

const APP_CTA =
  "https://splitbill.nrarivin.online/?utm_source=nrarivin&utm_medium=landing&utm_campaign=splitbill";
const CANONICAL = "https://nrarivin.online/splitbill";

const title = "Splitbill Online — Bagi Tagihan dari Foto Struk";
const description =
  "Splitbill online untuk bagi tagihan dari foto struk. OCR otomatis membaca item dan biaya, patungan makan jadi mudah, hasil bisa dishare. Gratis dengan kuota.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title,
    description,
    url: CANONICAL,
    siteName: "nrarivin.online",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0b0f0c",
};

const faqs = [
  {
    q: "Apa itu Splitbill?",
    a: "Splitbill adalah layanan bagi tagihan online dari foto struk. Sistem membaca item dan biaya, lalu kamu bisa membagi ke teman dan membagikan hasilnya.",
  },
  {
    q: "Apakah harus install aplikasi?",
    a: "Tidak. Splitbill berjalan di browser. Buka situs app, masuk, lalu mulai dari foto atau unggah struk.",
  },
  {
    q: "Bisa foto struk panjang?",
    a: "Bisa. Untuk struk yang panjang, kamu bisa mengunggah beberapa foto agar item terbaca lebih lengkap.",
  },
  {
    q: "Apakah Splitbill gratis?",
    a: "Ya, bisa dipakai gratis dengan kuota OCR bulanan. Kuota ada batasnya supaya pemakaian tetap wajar.",
  },
  {
    q: "Apakah data struk aman?",
    a: "Foto struk diproses untuk ekstraksi item dan biaya. Hindari mengunggah data sensitif yang tidak diperlukan. Jangan bagikan link hasil ke orang yang tidak relevan.",
  },
] as const;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Splitbill",
  url: CANONICAL,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web",
  description,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "IDR",
    description: "Gratis dengan kuota OCR bulanan",
  },
};

export default function SplitbillLandingPage() {
  return (
    <div className="splitbill-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />

      <div className="splitbill-shell">
        <nav className="splitbill-nav" aria-label="Navigasi">
          <Link href="/">nrarivin.online</Link>
          <a href={APP_CTA}>Buka app</a>
        </nav>

        <header className="splitbill-hero">
          <p className="splitbill-brand">Splitbill</p>
          <h1>Bagi tagihan online dari foto struk</h1>
          <p className="splitbill-lead">
            Foto struk restoran, biarkan OCR membaca itemnya, lalu patungan makan
            dengan teman lewat share link.
          </p>
          <div className="splitbill-cta-group">
            <a className="splitbill-btn splitbill-btn-primary" href={APP_CTA}>
              Coba Splitbill
            </a>
            <a className="splitbill-btn-secondary" href="#cara-kerja">
              Lihat cara kerja
            </a>
          </div>
        </header>

        <section id="cara-kerja" className="splitbill-section" aria-labelledby="cara-kerja-title">
          <h2 id="cara-kerja-title">Cara kerja</h2>
          <p className="splitbill-section-lead">
            Tiga langkah singkat untuk split bill struk restoran tanpa hitung manual.
          </p>
          <ol className="splitbill-steps">
            <li>
              <div>
                <h3>Foto struk</h3>
                <p>
                  Ambil foto atau unggah struk. Struk panjang bisa pakai beberapa
                  foto agar semua baris terbaca.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>AI ekstrak item + biaya</h3>
                <p>
                  OCR struk memisahkan item, pajak, dan biaya lain. Hasil bisa
                  dikoreksi sebelum dibagi.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>Bagi ke teman + share link</h3>
                <p>
                  Tentukan siapa bayar apa, termasuk barang patungan, lalu kirim
                  ringkasan ke teman.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section className="splitbill-section" aria-labelledby="fitur-title">
          <h2 id="fitur-title">Fitur singkat</h2>
          <p className="splitbill-section-lead">
            Fokus ke hal yang dibutuhkan saat patungan makan online.
          </p>
          <ul className="splitbill-features">
            <li>
              <h3>OCR struk</h3>
              <p>Baca item dan biaya dari foto struk untuk mulai bagi tagihan lebih cepat.</p>
            </li>
            <li>
              <h3>Multi-foto struk panjang</h3>
              <p>Struk lipat atau terlalu panjang? Unggah beberapa potongan sekaligus.</p>
            </li>
            <li>
              <h3>Share hasil</h3>
              <p>Kirim ringkasan pembagian supaya semua orang tahu berapa bagiannya.</p>
            </li>
            <li>
              <h3>Gratis dengan kuota</h3>
              <p>Bisa dicoba tanpa biaya, dengan kuota OCR bulanan yang terbatas.</p>
            </li>
          </ul>
        </section>

        <section className="splitbill-section" aria-labelledby="untuk-siapa-title">
          <h2 id="untuk-siapa-title">Untuk siapa</h2>
          <p className="splitbill-section-lead">
            Cocok untuk situasi di mana struk harus dibagi adil tanpa spreadsheet.
          </p>
          <ul className="splitbill-audience">
            <li>Teman makan di restoran atau kafe</li>
            <li>Trip bersama dengan banyak nota kecil</li>
            <li>Anak kos yang patungan belanja bulanan</li>
            <li>Tim kantor yang bagi tagihan makan siang</li>
          </ul>
        </section>

        <section className="splitbill-section" aria-labelledby="faq-title">
          <h2 id="faq-title">FAQ</h2>
          <p className="splitbill-section-lead">
            Pertanyaan umum tentang splitbill online dan bagi tagihan dari struk.
          </p>
          <div className="splitbill-faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="splitbill-closing" aria-labelledby="cta-title">
          <h2 id="cta-title">Siap bagi tagihan?</h2>
          <p>Buka Splitbill, foto struk, lalu bagi ke teman dalam beberapa menit.</p>
          <a className="splitbill-btn splitbill-btn-primary" href={APP_CTA}>
            Coba Splitbill
          </a>
        </section>

        <footer className="splitbill-footer">
          <span>Splitbill · nrarivin.online</span>
          <Link href="/">Kembali ke portfolio</Link>
        </footer>
      </div>
    </div>
  );
}
