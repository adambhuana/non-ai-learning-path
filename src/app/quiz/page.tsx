"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { questions, type Question, profileQuestions, scoringQuestions } from "@/lib/questions";
import { calculateScores, type UserAnswers } from "@/lib/engine";

export default function QuizPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const totalSteps = questions.length;
  const currentQuestion: Question = questions[currentStep];
  const progress = ((currentStep) / totalSteps) * 100;
  const isProfile = currentQuestion?.type === "profile";
  const profileCount = profileQuestions.length;

  const handleSelect = useCallback((optionId: string) => {
    if (isAnimating) return;
    setSelectedOption(optionId);
    setTimeout(() => {
      const newAnswers = { ...answers, [currentQuestion.id]: optionId };
      setAnswers(newAnswers);
      if (currentStep < totalSteps - 1) {
        setDirection("forward");
        setIsAnimating(true);
        setTimeout(() => { setCurrentStep((p) => p + 1); setSelectedOption(null); setIsAnimating(false); }, 300);
      } else {
        const scores = calculateScores(newAnswers);
        sessionStorage.setItem("quiz_result", JSON.stringify({ answers: newAnswers, scores, recommendedTrack: scores[0].track }));
        router.push("/results");
      }
    }, 350);
  }, [answers, currentQuestion, currentStep, isAnimating, totalSteps, router]);

  const handleBack = useCallback(() => {
    if (currentStep === 0 || isAnimating) return;
    setDirection("backward");
    setIsAnimating(true);
    setTimeout(() => { setCurrentStep((p) => p - 1); setSelectedOption(null); setIsAnimating(false); }, 250);
  }, [currentStep, isAnimating]);

  const currentAnswer = answers[currentQuestion?.id] || selectedOption;
  if (!mounted) return null;

  // Section badge colors
  const badgeBg = isProfile ? "rgba(6,182,212,0.1)" : "rgba(139,92,246,0.1)";
  const badgeBorder = isProfile ? "rgba(6,182,212,0.15)" : "rgba(139,92,246,0.15)";
  const badgeColor = isProfile ? "#22d3ee" : "#a78bfa";
  const sectionLabel = isProfile ? "PROFIL" : "PENILAIAN";

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      {/* Bar Atas */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, padding: "16px 24px", background: "rgba(10,11,15,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border-subtle)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button onClick={() => router.push("/")} style={{ background: "none", border: "none", color: "var(--text-secondary)", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" }}>← Kembali ke Beranda</button>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: "var(--radius-full)", background: badgeBg, color: badgeColor, fontWeight: 600, border: `1px solid ${badgeBorder}` }}>
                {isProfile ? `Profil ${currentStep + 1}/${profileCount}` : `Penilaian ${currentStep + 1 - profileCount}/${scoringQuestions.length}`}
              </span>
              <span style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 500 }}>{currentStep + 1} dari {totalSteps}</span>
            </div>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: `${progress}%`, background: isProfile ? "linear-gradient(135deg,#06b6d4,#22d3ee)" : undefined }} />
          </div>
        </div>
      </div>

      {/* Transition between sections */}
      {currentStep === profileCount && (
        <div className="animate-fade-in" style={{ position: "fixed", top: 90, left: "50%", transform: "translateX(-50%)", padding: "8px 20px", background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.25)", borderRadius: "var(--radius-full)", fontSize: 13, fontWeight: 600, color: "#a78bfa", zIndex: 40 }}>
          ✨ Bagus! Sekarang mari tentukan track yang cocok untukmu
        </div>
      )}

      {/* Kartu Pertanyaan */}
      <div key={currentStep} className={direction === "forward" ? "animate-slide-right" : "animate-slide-left"} style={{ width: "100%", maxWidth: 640, marginTop: 80 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", background: badgeBg, border: `1px solid ${badgeBorder}`, borderRadius: "var(--radius-full)", fontSize: 12, fontWeight: 600, color: badgeColor, marginBottom: 20, letterSpacing: "0.04em", textTransform: "uppercase" }}>
          {sectionLabel} • Langkah {currentQuestion.step} • {currentQuestion.category}
        </div>

        <h2 style={{ fontSize: "clamp(1.4rem,3vw,1.8rem)", fontWeight: 700, marginBottom: 8, letterSpacing: "-0.02em", lineHeight: 1.3 }}>{currentQuestion.question}</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: 15, marginBottom: 36, lineHeight: 1.6 }}>{currentQuestion.subtitle}</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }} className="stagger-children">
          {currentQuestion.options.map((option) => {
            const isSelected = currentAnswer === option.id;
            const accentColor = isProfile ? "#06b6d4" : "#8b5cf6";
            return (
              <button key={option.id} className={`option-card ${isSelected ? "selected" : ""}`} onClick={() => handleSelect(option.id)} aria-pressed={isSelected} id={`option-${option.id}`}
                style={isSelected ? { background: `${accentColor}12`, borderColor: accentColor, boxShadow: `0 0 40px ${accentColor}15` } : undefined}>
                <div className="option-radio" style={isSelected ? { borderColor: accentColor, background: accentColor } : undefined} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontSize: 20 }}>{option.icon}</span>
                    <span style={{ fontWeight: 600, fontSize: 15, color: isSelected ? accentColor : "var(--text-primary)", fontFamily: "inherit" }}>{option.label}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, paddingLeft: 30, fontFamily: "inherit" }}>{option.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigasi */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 40 }}>
          <button onClick={handleBack} disabled={currentStep === 0} style={{ background: "none", border: "none", color: currentStep === 0 ? "var(--text-muted)" : "var(--text-secondary)", fontSize: 14, cursor: currentStep === 0 ? "default" : "pointer", display: "flex", alignItems: "center", gap: 6, fontWeight: 500, opacity: currentStep === 0 ? 0.4 : 1, fontFamily: "inherit" }}>← Sebelumnya</button>
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {questions.map((q, i) => {
              const isPro = q.type === "profile";
              const dotColor = i < currentStep ? (isPro ? "#06b6d4" : "#8b5cf6") : i === currentStep ? (isPro ? "rgba(6,182,212,0.5)" : "rgba(139,92,246,0.5)") : "var(--bg-elevated)";
              return <div key={i} style={{ width: i === currentStep ? 20 : 6, height: 6, borderRadius: 3, background: dotColor, transition: "all 0.3s ease" }} />;
            })}
          </div>
          <span style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 500 }}>{Math.round(progress)}% selesai</span>
        </div>
      </div>
    </div>
  );
}
