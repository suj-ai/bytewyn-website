"use client";

import { BarChart3, Bot, ListChecks, Play, Users } from "lucide-react";
import { useState } from "react";

const LANGUAGES = [
  {
    id: "en", label: "English", title: "How models make predictions", resume: "Continue lesson", ask: "Ask ByteWyn BOT",
    quiz: "Quiz", community: "Community", progress: "Progress", next: "Live assistance · Saturday",
  },
  {
    id: "ta", label: "தமிழ்", title: "மாதிரிகள் எவ்வாறு கணிக்கின்றன", resume: "பாடத்தைத் தொடரவும்", ask: "ByteWyn BOT-இடம் கேளுங்கள்",
    quiz: "வினாடி வினா", community: "சமூகம்", progress: "முன்னேற்றம்", next: "நேரடி உதவி · சனிக்கிழமை",
  },
  {
    id: "hi", label: "हिंदी", title: "मॉडल भविष्यवाणी कैसे करते हैं", resume: "पाठ जारी रखें", ask: "ByteWyn BOT से पूछें",
    quiz: "क्विज़", community: "समुदाय", progress: "प्रगति", next: "लाइव सहायता · शनिवार",
  },
];

export function LangDemo() {
  const [id, setId] = useState("ta");
  const text = LANGUAGES.find((language) => language.id === id)!;
  const actions = [
    { Icon: Play, label: text.resume },
    { Icon: Bot, label: text.ask },
    { Icon: ListChecks, label: text.quiz },
    { Icon: Users, label: text.community },
  ];

  return (
    <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
      <div role="group" aria-label="Interface language" className="flex gap-2 md:flex-col">
        {LANGUAGES.map((language) => (
          <button
            key={language.id}
            type="button"
            lang={language.id}
            aria-pressed={id === language.id}
            onClick={() => setId(language.id)}
            className="h-14 min-w-[104px] flex-1 rounded-lg border bg-card px-4 text-left text-lg font-semibold md:flex-none text-muted-foreground transition-colors duration-base hover:border-foreground aria-pressed:border-cobalt-500 aria-pressed:bg-secondary aria-pressed:text-foreground"
          >
            {language.label}
          </button>
        ))}
      </div>
      <div
        key={id}
        lang={id}
        className="animate-in rounded-2xl border bg-card p-5 shadow-xl duration-300 ease-out-quint fade-in-50 slide-in-from-bottom-2"
      >
        <p lang="en" className="label-mono text-cobalt-600">
          Level 1 · Module 2
        </p>
        <p className="mt-2 text-xl font-bold">{text.title}</p>
        <div aria-hidden="true" className="mt-4 h-2 rounded-full bg-skeleton">
          <div className="h-2 w-[46%] rounded-full bg-cobalt-500" />
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-2 text-[13px] leading-tight font-semibold">
          {actions.map(({ Icon, label }, i) => (
            <li
              key={label}
              className={`flex items-center gap-2 rounded-lg px-3 py-3 ${i === 0 ? "bg-cobalt-500 text-white" : "border"}`}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 wrap-break-word">{label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[13px] text-muted-foreground">
          <span>{text.next}</span>
          <span className="flex items-center gap-1.5">
            <BarChart3 aria-hidden="true" className="size-4" />
            {text.progress} 46%
          </span>
        </div>
      </div>
    </div>
  );
}
