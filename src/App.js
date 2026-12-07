import React, { useEffect, useMemo, useState } from "react";

import "./App.css";

const normalize = (v) => v.toLowerCase().replace(/[.$]/g, "").trim();

const QUESTIONS = [
  { question: "What code did Tim hide in the mines?", answer: "ilovegoose" },
  {
    question: "What car was Kappy driving?",
    isValid: (v) => ["octane"].every((w) => v.includes(w)),
  },
  { question: "Who stole Florene's Jimmy John's sandwhich?", answer: "jenny" },
  {
    question: "What powerball number did Clare pick?",
    answer: "7",
  },
  {
    question: "What hidden word did Harriet discover in the picture?",
    answer: "belugas",
  },
  {
    question: "What store did Jess stop at?",
    answer: "ikea",
  },
  {
    question: "How much does the magical spell cost?",
    isValid: (v) => ["142.50"].every((w) => v.includes(normalize(w))),
  },
  {
    question:
      "Based on the hotline recording, who should Rob invite to Red Rocks?",
    answer: "clare",
  },
  {
    question: "What does Rob do that annoys Marlo the most?",
    isValid: (v) =>
      [
        "recorder",
        "talk",
        "breathe",
        "eat",
        "sleep",
        "anything",
        "live",
        "drink",
        "sit",
        "close",
        "chew",
        "yell",
        "walk",
        "phone",
        "snore",
        "sleep",
        "screen",
        "friend",
        "music",
        "play",
        "drive",
        "noise",
      ].some((w) => v.includes(w)),
  },
  {
    question: "Can you guess TK's vault password?",
    isValid: (v) => ["1970", "thielen", "458"].every((w) => v.includes(w)),
  },
].map((q) => ({
  ...q,
  isValid: q.isValid || ((v) => v === normalize(q.answer)),
}));

const FINAL_TEXT = "Here is your final question to reveal the code...";
const FINAL_QUESTION = "What does everyone say on the slide?";
const CONFETTI = ["🎉", "✨", "🎊", "⭐", "💥", "🔥"];

const TITLE = "The Sameera Times";

const Splash = () => (
  <div className="splash">
    <div className="splash-paper">📰</div>
    <div className="splash-title" aria-label={TITLE}>
      {TITLE.split("").map((ch, i) => (
        <span key={i} style={{ animationDelay: `${0.5 + i * 0.07}s` }}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </div>
    <div className="splash-sub">Extra! Extra! Solve all about it!</div>
  </div>
);

const App = () => {
  const [values, setValues] = useState(() => QUESTIONS.map(() => ""));
  const [splash, setSplash] = useState(true);
  const [phase, setPhase] = useState("playing"); // playing | drama | blackout | final | question

  const solved = values.map((v, i) => QUESTIONS[i].isValid(normalize(v)));
  const solvedCount = solved.filter(Boolean).length;
  const allSolved = solvedCount === QUESTIONS.length;

  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 5800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!allSolved) return undefined;
    if (document.activeElement instanceof HTMLInputElement) {
      document.activeElement.blur();
    }
    const timers = [
      setTimeout(() => setPhase("drama"), 1200),
      setTimeout(() => setPhase("blackout"), 1200 + 3800),
      setTimeout(() => setPhase("final"), 1200 + 3800 + 1500),
      setTimeout(() => setPhase("question"), 1200 + 3800 + 1500 + 6000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [allSolved]);

  const confetti = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        emoji: CONFETTI[i % CONFETTI.length],
        left: Math.random() * 100,
        delay: Math.random() * 1.5,
        duration: 1.5 + Math.random() * 2,
      })),
    [],
  );

  if (phase === "blackout" || phase === "final" || phase === "question") {
    return (
      <div className="final-screen">
        {phase === "final" && <h1 className="final-text">{FINAL_TEXT}</h1>}
        {phase === "question" && (
          <h1 className="final-text final-question">{FINAL_QUESTION}</h1>
        )}
      </div>
    );
  }

  if (splash) return <Splash />;

  return (
    <div
      className={`app ${allSolved ? "app-complete" : ""} ${
        phase === "drama" ? "app-drama" : ""
      }`}
    >
      <h1 className="title">{TITLE}</h1>
      <div className="progress" aria-label="progress">
        <div
          className="progress-fill"
          style={{ width: `${(solvedCount / QUESTIONS.length) * 100}%` }}
        />
        <span className="progress-label">
          {solvedCount} / {QUESTIONS.length}
        </span>
      </div>

      <div className="qa-list">
        {QUESTIONS.map((q, i) => (
          <label
            key={i}
            className={`qa ${solved[i] ? "qa-solved" : ""}`}
            style={{ "--hue": `${i * 36}deg` }}
          >
            <span className="qa-body">
              <span className="qa-question">{q.question}</span>
              <input
                className="qa-input"
                type="text"
                value={values[i]}
                readOnly={solved[i]}
                placeholder="Type your answer…"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                enterKeyHint="next"
                onChange={(e) =>
                  setValues((prev) =>
                    prev.map((v, j) => (j === i ? e.target.value : v)),
                  )
                }
              />
            </span>
          </label>
        ))}
      </div>

      {phase === "drama" && (
        <div className="drama" aria-hidden="true">
          <div className="drama-flash" />
          <div className="drama-ring" />
          <div className="drama-text">SOLVED!</div>
          {confetti.map((c) => (
            <span
              key={c.id}
              className="confetti"
              style={{
                left: `${c.left}%`,
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.duration}s`,
              }}
            >
              {c.emoji}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
