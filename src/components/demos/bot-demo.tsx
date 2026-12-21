"use client";

import { BookOpen, Bot } from "lucide-react";
import { useEffect, useState } from "react";
import { Window } from "@/components/brand/window";
import { PillTabs } from "./pill-tabs";

const LANGUAGES = [
  { value: "en", label: "English", lang: "en" },
  { value: "ta", label: "தமிழ்", lang: "ta" },
  { value: "hi", label: "हिंदी", lang: "hi" },
];

const SCRIPT: { question: string; answers: Record<string, string> }[] = [
  {
    question: "Why did “mat” win at low temperature?",
    answers: {
      en: "Dividing the scores by a small temperature stretches the gaps between them. After softmax, the top word takes almost all the probability, so “mat” is picked nearly every time.",
      ta: "குறைந்த வெப்பநிலையால் மதிப்பெண்களைப் பிரிக்கும்போது அவற்றுக்கிடையிலான இடைவெளி பெரிதாகிறது. அதனால் அதிக மதிப்பெண் பெற்ற “mat” கிட்டத்தட்ட எப்போதும் தேர்ந்தெடுக்கப்படுகிறது.",
      hi: "छोटे तापमान से स्कोर को भाग देने पर उनके बीच का अंतर बढ़ जाता है। सॉफ्टमैक्स के बाद सबसे ऊपर वाला शब्द लगभग पूरी संभावना ले लेता है, इसलिए “mat” लगभग हर बार चुना जाता है।",
    },
  },
  {
    question: "Explain softmax more simply",
    answers: {
      en: "Softmax turns any list of scores into percentages that add up to 100. Bigger scores get bigger shares. Move the temperature slider and watch the shares change.",
      ta: "Softmax எந்த மதிப்பெண் பட்டியலையும் மொத்தம் 100 வரும் சதவீதங்களாக மாற்றுகிறது. பெரிய மதிப்பெண்ணுக்கு பெரிய பங்கு கிடைக்கும்.",
      hi: "सॉफ्टमैक्स किसी भी स्कोर की सूची को ऐसे प्रतिशत में बदलता है जिनका योग 100 होता है। बड़े स्कोर को बड़ा हिस्सा मिलता है।",
    },
  },
  {
    question: "When should I use a high temperature?",
    answers: {
      en: "Use it when you want variety, such as brainstorming names or stories. For factual answers or code, keep it low so the output stays predictable.",
      ta: "பெயர்கள் அல்லது கதைகள் போன்ற பலவகை தேவைப்படும்போது பயன்படுத்துங்கள். உண்மைத் தகவல் அல்லது குறியீட்டுக்கு குறைவாக வைத்திருங்கள்.",
      hi: "जब आपको विविधता चाहिए, जैसे नाम या कहानियाँ सोचना, तब इसका उपयोग करें। तथ्यात्मक उत्तर या कोड के लिए इसे कम रखें।",
    },
  },
];

export function BotDemo() {
  const [language, setLanguage] = useState("en");
  const [active, setActive] = useState(0);
  // The first answer is in the HTML in full. Typing starts once someone asks for another one.
  const [typing, setTyping] = useState(false);
  const { question, answers } = SCRIPT[active];

  return (
    <Window
      title="ByteWyn BOT"
      status={
        <PillTabs
          label="Answer language"
          items={LANGUAGES}
          tone="navy"
          value={language}
          onValueChange={(value) => {
            setTyping(true);
            setLanguage(value);
          }}
          listClassName="h-9 [&_button]:px-1.5 [&_button]:text-xs sm:[&_button]:px-2"
        />
      }
    >
      <div className="p-5">
        <p className="inline-flex items-center gap-2 rounded-sm border bg-secondary px-2.5 py-1.5 font-mono text-[11px]">
          <BookOpen aria-hidden="true" className="size-3.5 shrink-0 text-cobalt-500" />
          Context: Lesson 2.3 · Softmax and temperature
        </p>
        <div className="mt-5 space-y-4 text-sm">
          <p className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-xs bg-navy px-4 py-3 text-white">{question}</p>
          <div className="flex gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-sm bg-cobalt-500">
              <Bot aria-hidden="true" className="size-4 text-white" />
            </span>
            <div
              lang={language}
              aria-live="polite"
              className="min-h-36 flex-1 rounded-xl rounded-tl-xs border bg-background px-4 py-3 leading-[1.65]"
            >
              <Answer key={`${active}-${language}`} text={answers[language]} language={language} typing={typing} />
            </div>
          </div>
        </div>
        <p className="label-mono mt-6 text-muted-foreground">Scripted demo · try a question</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SCRIPT.map((entry, i) => (
            <button
              key={entry.question}
              type="button"
              aria-pressed={active === i}
              onClick={() => {
                setTyping(true);
                setActive(i);
              }}
              className="min-h-10 rounded-md border px-3 py-2 text-left text-[13px] text-muted-foreground transition-colors duration-fast hover:border-foreground hover:text-foreground aria-pressed:border-cobalt-500 aria-pressed:bg-secondary aria-pressed:text-foreground"
            >
              {entry.question}
            </button>
          ))}
        </div>
      </div>
    </Window>
  );
}

/** Types over an invisible copy of the full text, so the box never changes height. */
function Answer({ text, language, typing }: { text: string; language: string; typing: boolean }) {
  // Whole characters, so Tamil and Hindi vowel signs are never split from their letters.
  const [letters] = useState(() =>
    typing ? Array.from(new Intl.Segmenter(language).segment(text), ({ segment }) => segment) : [],
  );
  const [shown, setShown] = useState(0);
  const done = shown >= letters.length;

  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => setShown((count) => count + 2), 18);
    return () => clearInterval(timer);
  }, [done]);

  if (done) return <p>{text}</p>;
  return (
    <p className="relative">
      <span className="opacity-0">{text}</span>
      <span aria-hidden="true" className="absolute inset-0">
        {letters.slice(0, shown).join("")}
        <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-blink bg-cobalt-500" />
      </span>
    </p>
  );
}
