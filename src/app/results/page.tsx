"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { type Track, profileQuestions, scoringQuestions } from "@/lib/questions";
import { type TrackScore, type UserAnswers, calculateScores, extractProfile } from "@/lib/engine";
import { trackData, type TrackInfo } from "@/lib/tracks";
import { questions } from "@/lib/questions";
import { generatePersuasion } from "@/lib/persuasion";

interface QuizResult { answers: UserAnswers; scores: TrackScore[]; recommendedTrack: Track; }

const trackColors: Record<Track, string> = { ai_ml: "#8b5cf6", data_engineering: "#06b6d4", business_intelligence: "#10b981" };
const trackGradients: Record<Track, string> = { ai_ml: "linear-gradient(135deg,#8b5cf6,#a78bfa)", data_engineering: "linear-gradient(135deg,#06b6d4,#22d3ee)", business_intelligence: "linear-gradient(135deg,#10b981,#34d399)" };
const trackBadgeClass: Record<Track, string> = { ai_ml: "ai-ml", data_engineering: "data-engineering", business_intelligence: "business-intelligence" };

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [mounted, setMounted] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("quiz_result");
    if (!stored) { router.push("/quiz"); return; }
    setResult(JSON.parse(stored));
    setMounted(true);
    setTimeout(() => setShowDetails(true), 600);
  }, [router]);

  if (!result || !mounted) {
    return (<div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}><div className="animate-shimmer" style={{ padding: 40, fontSize: 18, color: "var(--text-secondary)" }}>Memuat hasil...</div></div>);
  }

  const mainTrack: TrackInfo = trackData[result.recommendedTrack];
  const scores = result.scores;
  const mainColor = trackColors[result.recommendedTrack];
  const profile = extractProfile(result.answers);
  const persuasion = generatePersuasion(result.answers, result.recommendedTrack);

  const handleRestart = () => { sessionStorage.removeItem("quiz_result"); router.push("/quiz"); };
  const handleExportPDF = () => { window.print(); };

  const profileItems = [
    { label: "Usia", value: profile.usia, icon: "🎂" },
    { label: "Kegiatan", value: profile.kegiatan, icon: "📌" },
    { label: "Asal Sekolah", value: profile.asalSekolah, icon: "🏫" },
    { label: "Pendidikan", value: profile.pendidikanTerakhir, icon: "🎓" },
    { label: "Domisili", value: profile.domisili, icon: "📍" },
    { label: "Motivasi", value: profile.motivasi, icon: "💪" },
  ];

  const scoringAnswers = scoringQuestions.map((q) => {
    const sel = q.options.find((o) => o.id === result.answers[q.id]);
    return { category: q.category, answer: sel?.label || "—", icon: sel?.icon || "—" };
  });

  return (
    <div style={{ minHeight: "100vh", padding: "24px", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Header */}
      <div style={{ width: "100%", maxWidth: 900, padding: "20px 0 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }} className="animate-fade-in">
        <button onClick={() => router.push("/")} style={{ background: "none", border: "none", color: "var(--text-secondary)", fontSize: 14, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }}>← Beranda</button>
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={handleExportPDF} className="btn-secondary" style={{ padding: "10px 20px", fontSize: 13 }}>📄 Ekspor PDF</button>
          <button onClick={handleRestart} className="btn-secondary" style={{ padding: "10px 20px", fontSize: 13 }}>🔄 Ulangi Kuis</button>
        </div>
      </div>

      {/* Hero Result */}
      <div className="card-glass animate-scale-in" style={{ width: "100%", maxWidth: 900, padding: "48px 40px", textAlign: "center", marginBottom: 32, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, left: "50%", transform: "translateX(-50%)", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle,${mainColor}20,transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <span style={{ fontSize: 64, display: "block", marginBottom: 16 }}>{mainTrack.icon}</span>
          <div className={`track-badge ${trackBadgeClass[result.recommendedTrack]}`} style={{ marginBottom: 16, display: "inline-flex" }}>Track yang Direkomendasikan</div>
          <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, marginBottom: 12, background: trackGradients[result.recommendedTrack], WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "-0.03em" }}>{mainTrack.name}</h1>
          <p style={{ fontSize: 17, color: "var(--text-secondary)", maxWidth: 500, margin: "0 auto", lineHeight: 1.6 }}>{mainTrack.tagline}</p>
        </div>
      </div>

      {/* Profil & Skor */}
      <div style={{ width: "100%", maxWidth: 900, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(400px,1fr))", gap: 24, marginBottom: 24 }}>
        {/* Profil Pengguna */}
        <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ padding: "32px 36px", opacity: showDetails ? 1 : 0 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>👤 Profil Kamu</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {profileItems.map((item, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: i < profileItems.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
                <span style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}><span>{item.icon}</span>{item.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skor */}
        <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ padding: "32px 36px", opacity: showDetails ? 1 : 0 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>📊 Skor Kecocokan Track</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {scores.map((s) => (
              <div key={s.track}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 20 }}>{trackData[s.track].icon}</span>
                    <span style={{ fontWeight: 600, fontSize: 14, color: s.track === result.recommendedTrack ? trackColors[s.track] : "var(--text-primary)" }}>{s.label}</span>
                    {s.track === result.recommendedTrack && (<span style={{ fontSize: 11, background: `${trackColors[s.track]}20`, color: trackColors[s.track], padding: "2px 8px", borderRadius: "var(--radius-full)", fontWeight: 600 }}>PALING COCOK</span>)}
                  </div>
                  <span style={{ fontWeight: 700, fontSize: 16, color: trackColors[s.track] }}>{s.percentage}%</span>
                </div>
                <div className="score-bar"><div style={{ height: "100%", borderRadius: "var(--radius-full)", width: showDetails ? `${s.percentage}%` : "0%", background: trackGradients[s.track], transition: "width 1s cubic-bezier(0.4,0,0.2,1)" }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ========= PESAN PERSUASIF ========= */}
      <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ width: "100%", maxWidth: 900, padding: "36px 40px", marginBottom: 24, opacity: showDetails ? 1 : 0, border: `1px solid ${mainColor}30` }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 28 }}>🌟</span>
          <span style={{ background: trackGradients[result.recommendedTrack], WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{persuasion.headline}</span>
        </h2>
        <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 20 }}>{persuasion.personalMessage}</p>
        
        {/* Jawaban Kekhawatiran */}
        <div style={{ padding: "20px 24px", background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)", borderRadius: "var(--radius-md)", marginBottom: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8, color: "#34d399" }}>Menjawab Kekhawatiranmu</h3>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7 }}>{persuasion.concernResponse}</p>
        </div>

        {/* Statistik */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 20 }}>
          {persuasion.statistics.map((stat) => (
            <div key={stat.label} style={{ padding: "16px 20px", background: "var(--bg-card)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)", textAlign: "center" }}>
              <span style={{ fontSize: 24 }}>{stat.icon}</span>
              <div style={{ fontSize: 22, fontWeight: 800, color: mainColor, marginTop: 4 }}>{stat.value}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500, marginTop: 2 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mengapa Data Science */}
      <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ width: "100%", maxWidth: 900, padding: "32px 36px", marginBottom: 24, opacity: showDetails ? 1 : 0 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>🚀 Mengapa Harus Data Science?</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {persuasion.whyDataScience.map((point, i) => (
            <div key={i} style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, paddingLeft: 8, borderLeft: `3px solid ${mainColor}40`, paddingBottom: 4, paddingTop: 4 }}>{point}</div>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ width: "100%", maxWidth: 900, padding: "32px 36px", marginBottom: 24, opacity: showDetails ? 1 : 0 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>💬 Cerita Sukses</h2>
        <div style={{ padding: "24px 28px", background: `${mainColor}08`, borderRadius: "var(--radius-md)", border: `1px solid ${mainColor}15`, position: "relative" }}>
          <span style={{ fontSize: 48, position: "absolute", top: -8, left: 16, opacity: 0.15, color: mainColor }}>&ldquo;</span>
          <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8, fontStyle: "italic", marginBottom: 16, position: "relative", zIndex: 1 }}>{persuasion.testimonial.quote}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: trackGradients[result.recommendedTrack], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>👤</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{persuasion.testimonial.name}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{persuasion.testimonial.role}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Deskripsi Track & Jawaban */}
      <div style={{ width: "100%", maxWidth: 900, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(400px,1fr))", gap: 24, marginBottom: 24 }}>
        <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ padding: "32px 36px", opacity: showDetails ? 1 : 0 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>🎯 Tentang Track Ini</h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.8 }}>{mainTrack.description}</p>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginTop: 24, marginBottom: 12 }}>Jalur Karir</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {mainTrack.careerPaths.map((cp) => (<span key={cp} style={{ padding: "6px 14px", background: "var(--bg-elevated)", borderRadius: "var(--radius-full)", fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", border: "1px solid var(--border-subtle)" }}>{cp}</span>))}
          </div>
        </div>
        <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ padding: "32px 36px", opacity: showDetails ? 1 : 0 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>📋 Jawaban Penilaianmu</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {scoringAnswers.map((a, i) => (<div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 12, borderBottom: i < scoringAnswers.length - 1 ? "1px solid var(--border-subtle)" : "none" }}><span style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 500 }}>{a.category}</span><span style={{ fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}><span>{a.icon}</span>{a.answer}</span></div>))}
          </div>
        </div>
      </div>

      {/* Mata Kuliah */}
      <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ width: "100%", maxWidth: 900, padding: "32px 36px", marginBottom: 24, opacity: showDetails ? 1 : 0 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>📚 Mata Kuliah yang Direkomendasikan</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 12 }}>
          {mainTrack.courses.map((course, i) => (
            <div key={course} className="card" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 32, height: 32, borderRadius: "var(--radius-sm)", background: `${mainColor}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: mainColor, flexShrink: 0 }}>{i + 1}</span>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{course}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tools & Keahlian */}
      <div style={{ width: "100%", maxWidth: 900, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(400px,1fr))", gap: 24, marginBottom: 24 }}>
        <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ padding: "32px 36px", opacity: showDetails ? 1 : 0 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>🛠 Tools yang Perlu Dipelajari</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {mainTrack.tools.map((tool) => (<div key={tool.name} className="tool-chip"><span style={{ fontSize: 18 }}>{tool.icon}</span><span style={{ fontWeight: 500 }}>{tool.name}</span></div>))}
          </div>
        </div>
        <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ padding: "32px 36px", opacity: showDetails ? 1 : 0 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>💡 Keahlian yang Akan Dikembangkan</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {mainTrack.skills.map((skill) => (<span key={skill} style={{ padding: "8px 16px", background: `${mainColor}10`, border: `1px solid ${mainColor}25`, borderRadius: "var(--radius-full)", fontSize: 13, fontWeight: 600, color: mainColor }}>{skill}</span>))}
          </div>
        </div>
      </div>

      {/* Roadmap */}
      <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ width: "100%", maxWidth: 900, padding: "32px 36px", marginBottom: 24, opacity: showDetails ? 1 : 0 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 28, display: "flex", alignItems: "center", gap: 8 }}>🗺️ Roadmap Belajar</h2>
        <div className="roadmap-timeline">
          {mainTrack.roadmap.map((step, i) => {
            const dotColors = ["#8b5cf6", "#a78bfa", "#06b6d4", "#10b981", "#f59e0b"];
            return (
              <div className="roadmap-item" key={step.step}>
                <div className="roadmap-dot" style={{ background: dotColors[i % dotColors.length] }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
                  <div>
                    <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{step.title}</h4>
                    <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.5 }}>{step.description}</p>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", background: "var(--bg-elevated)", padding: "4px 12px", borderRadius: "var(--radius-full)", whiteSpace: "nowrap", flexShrink: 0 }}>{step.semester}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Langkah Selanjutnya */}
      <div className={`card-glass ${showDetails ? "animate-fade-in-up" : ""}`} style={{ width: "100%", maxWidth: 900, padding: "36px 40px", marginBottom: 24, opacity: showDetails ? 1 : 0, border: `1px solid ${mainColor}25`, background: `linear-gradient(135deg, ${mainColor}08, transparent)` }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 24 }}>🎯</span> Langkah Selanjutnya
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {persuasion.nextSteps.map((step, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 18px", background: "var(--bg-card)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: trackGradients[result.recommendedTrack], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "white", flexShrink: 0 }}>{i + 1}</span>
              <span style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, paddingTop: 3 }}>{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className={`${showDetails ? "animate-fade-in-up" : ""}`} style={{ width: "100%", maxWidth: 900, textAlign: "center", padding: "40px 0 60px", opacity: showDetails ? 1 : 0 }}>
        <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12, letterSpacing: "-0.02em" }}>Jangan Ragu, Mulai Sekarang! 🚀</h3>
        <p style={{ color: "var(--text-secondary)", marginBottom: 12, fontSize: 16, maxWidth: 600, margin: "0 auto 28px", lineHeight: 1.7 }}>
          Setiap ahli Data Science pernah memulai dari nol. Yang membedakan adalah keberanian untuk mengambil langkah pertama. Kamu sudah selangkah lebih dekat — jangan berhenti di sini!
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" style={{ fontSize: 16, padding: "16px 48px", background: trackGradients[result.recommendedTrack] }}>🚀 Daftar Sekarang</button>
          <button onClick={handleRestart} className="btn-secondary" style={{ fontSize: 15 }}>🔄 Ulangi Asesmen</button>
        </div>
      </div>

      <footer style={{ width: "100%", borderTop: "1px solid var(--border-subtle)", padding: "24px", textAlign: "center", color: "var(--text-muted)", fontSize: 13 }}>
        Sistem Rekomendasi Jalur Data Science • Mesin Berbasis Aturan • {new Date().getFullYear()}
      </footer>
    </div>
  );
}
