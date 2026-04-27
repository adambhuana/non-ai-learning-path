"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const tracks = [
  {
    icon: "🤖",
    name: "AI & Machine Learning",
    desc: "Bangun model cerdas yang belajar dan memprediksi",
    color: "#8b5cf6",
  },
  {
    icon: "⚙️",
    name: "Data Engineering",
    desc: "Rancang pipeline data yang skalabel",
    color: "#06b6d4",
  },
  {
    icon: "📈",
    name: "Business Intelligence",
    desc: "Ubah data menjadi keputusan bisnis",
    color: "#10b981",
  },
];

const features = [
  {
    icon: "🎯",
    title: "13 Pertanyaan Terpandu",
    desc: "Pertanyaan profil dan preferensi yang dirancang cermat untuk memetakan minatmu ke jalur yang tepat",
  },
  {
    icon: "⚡",
    title: "Hasil Instan",
    desc: "Mesin skor berbasis aturan memberikan rekomendasi dalam hitungan detik",
  },
  {
    icon: "📚",
    title: "Terhubung dengan Kurikulum",
    desc: "Hasil langsung dipetakan ke mata kuliah, tools, dan jalur karir",
  },
  {
    icon: "🗺️",
    title: "Roadmap Belajar",
    desc: "Dapatkan rencana per semester yang disesuaikan dengan track rekomendasimu",
  },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Bagian Hero */}
      <section
        style={{
          width: "100%",
          maxWidth: 900,
          padding: "80px 24px 60px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
        className={mounted ? "animate-fade-in-up" : ""}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 18px",
            background: "rgba(139, 92, 246, 0.1)",
            border: "1px solid rgba(139, 92, 246, 0.2)",
            borderRadius: "var(--radius-full)",
            fontSize: 13,
            fontWeight: 600,
            color: "#a78bfa",
            marginBottom: 32,
            letterSpacing: "0.02em",
          }}
        >
          <span style={{ fontSize: 16 }}>✨</span>
          Berbasis Aturan • Tanpa AI
        </div>

        {/* Judul */}
        <h1
          style={{
            fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: 20,
            background:
              "linear-gradient(135deg, #f0f0f5 0%, #a78bfa 50%, #22d3ee 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "-0.03em",
          }}
        >
          Temukan Jalur
          <br />
          Data Science-mu
        </h1>

        {/* Sub judul */}
        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            color: "var(--text-secondary)",
            maxWidth: 560,
            marginBottom: 40,
            lineHeight: 1.7,
          }}
        >
          Jawab beberapa pertanyaan sederhana dan temukan track Data Science yang
          paling cocok dengan tujuan, keahlian, dan minatmu. Dapatkan
          rekomendasi kurikulum, roadmap belajar, dan panduan yang dipersonalisasi.
        </p>

        {/* Tombol Utama */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/quiz" className="btn-primary" style={{ fontSize: 16, padding: "16px 40px" }}>
            Mulai Asesmen
            <span style={{ fontSize: 18 }}>→</span>
          </Link>
        </div>

        {/* Info tambahan */}
        <div
          style={{
            display: "flex",
            gap: 32,
            marginTop: 32,
            color: "var(--text-muted)",
            fontSize: 14,
          }}
        >
          <span>⏱ Sekitar 5 menit</span>
          <span>🔒 Data tidak disimpan</span>
          <span>📊 3 track tersedia</span>
        </div>
      </section>

      {/* Pratinjau Track */}
      <section
        style={{
          width: "100%",
          maxWidth: 900,
          padding: "40px 24px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 20,
          }}
          className={mounted ? "stagger-children" : ""}
        >
          {tracks.map((track) => (
            <div
              key={track.name}
              className="card"
              style={{
                padding: 28,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <span style={{ fontSize: 36 }}>{track.icon}</span>
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: track.color,
                }}
              >
                {track.name}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                {track.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Fitur */}
      <section
        style={{
          width: "100%",
          maxWidth: 900,
          padding: "60px 24px 80px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 700,
            marginBottom: 12,
            letterSpacing: "-0.02em",
          }}
        >
          Cara Kerjanya
        </h2>
        <p
          style={{
            textAlign: "center",
            color: "var(--text-secondary)",
            marginBottom: 48,
            fontSize: 16,
          }}
        >
          Proses rekomendasi yang terstruktur dan transparan
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 20,
          }}
          className={mounted ? "stagger-children" : ""}
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="card"
              style={{
                padding: 28,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <span style={{ fontSize: 28 }}>{f.icon}</span>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>{f.title}</h3>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Tombol bawah */}
        <div style={{ textAlign: "center", marginTop: 60 }}>
          <Link
            href="/quiz"
            className="btn-primary"
            style={{ fontSize: 16, padding: "16px 48px" }}
          >
            Mulai Perjalananmu
            <span style={{ fontSize: 18 }}>🚀</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          width: "100%",
          borderTop: "1px solid var(--border-subtle)",
          padding: "24px",
          textAlign: "center",
          color: "var(--text-muted)",
          fontSize: 13,
        }}
      >
        Sistem Rekomendasi Jalur Data Science • Mesin Berbasis Aturan •{" "}
        {new Date().getFullYear()}
      </footer>
    </div>
  );
}
