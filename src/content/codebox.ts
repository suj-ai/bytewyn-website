export type FeatureId =
  | "board"
  | "videos"
  | "live"
  | "interactive"
  | "sandbox"
  | "quiz"
  | "bot"
  | "inline"
  | "assist"
  | "community"
  | "monetise"
  | "analytics"
  | "languages";

type Feature = { id: FeatureId; name: string; text: string };

export const featureGroups: { title: string; features: Feature[] }[] = [
  {
    title: "Teach",
    features: [
      {
        id: "board",
        name: "ByteWyn Board",
        text: "A teaching workspace for slides, diagrams, images and annotations. Trigger a component mid-lesson and it opens on every learner's screen at that moment.",
      },
      { id: "videos", name: "Pre-recorded videos", text: "Structured lessons with animations and visual explanations." },
      { id: "live", name: "Live classes", text: "Classes, webinars and workshops run directly on the platform." },
    ],
  },
  {
    title: "Practise",
    features: [
      {
        id: "interactive",
        name: "Interactive Components",
        text: "Change inputs, parameters or settings and watch the outcome update in real time, inside a video, a live class or on its own.",
      },
      {
        id: "sandbox",
        name: "Coding Sandbox",
        text: "Notebook-style code beside the lesson, run locally through the desktop app with runtimes and packages managed for the learner.",
      },
      { id: "quiz", name: "Quizzes and assessments", text: "After each lesson, section or module. Results show where to improve." },
    ],
  },
  {
    title: "Get help",
    features: [
      {
        id: "bot",
        name: "ByteWyn BOT",
        text: "A learning assistant that knows which lesson or component the learner is on, and answers in English, Tamil or Hindi.",
      },
      {
        id: "inline",
        name: "Inline AI",
        text: "Highlight any piece of code in the sandbox and ask about its logic, its errors or what to try next. Desktop app.",
      },
      { id: "assist", name: "Live assistance", text: "Scheduled doubt-clearing with experts, weekly on ByteWyn courses." },
      { id: "community", name: "Community", text: "Q&A, forums, chat rooms, announcements and leaderboards." },
    ],
  },
  {
    title: "Run your courses",
    features: [
      {
        id: "monetise",
        name: "Course creation and monetisation",
        text: "Create, publish and sell self-paced, cohort-based, live and institutional courses, free or paid.",
      },
      {
        id: "analytics",
        name: "Learning analytics",
        text: "Participation, completion, assessment performance and progress, so educators see where learners need more guidance.",
      },
      { id: "languages", name: "Localisation", text: "English, Tamil and Hindi across the app and the BOT." },
    ],
  },
];

export const courseModels = [
  "Individual course purchases",
  "Self-paced programmes",
  "Cohort-based programmes",
  "Live instructor-led courses",
  "Institutional programmes",
  "Free and paid content",
];

export const apps = [
  {
    id: "creator",
    name: "Creator Console",
    who: "For educators, creators, coaching institutes and educational organisations.",
    capabilities: [
      "Organisation and team management",
      "Course creation and publishing",
      "Content and module management",
      "ByteWyn Board",
      "Interactive Component integration",
      "Live classes and webinars",
      "Learner and cohort management",
      "Quiz and assessment management",
      "Community management",
      "Learning analytics",
      "Course monetisation",
    ],
    web: "Content management, learner engagement, community, monitoring and everyday administration.",
    desktop:
      "Advanced content creation and teaching, including the Coding Sandbox, practical demonstrations and local code execution.",
    menu: ["Courses", "Cohorts", "Board", "Assessments", "Analytics", "Earnings"],
  },
  {
    id: "learner",
    name: "Learner Box",
    who: "For learners: study concepts, practise and get guidance.",
    capabilities: [
      "Video-based learning",
      "Live classes and assistance sessions",
      "Interactive Components",
      "ByteWyn BOT",
      "Quizzes and assessments",
      "Community participation",
      "Learning progress tracking",
      "Coding Sandbox",
      "Inline AI",
    ],
    web: "Watch lessons, explore Interactive Components, use ByteWyn BOT, take assessments and join the community.",
    desktop:
      "Everything on mobile and web, plus the Coding Sandbox, Inline AI, local code execution and supported AI model experimentation.",
    menu: ["Today", "My courses", "Live", "Sandbox", "Community", "Progress"],
  },
];

export const comparison = [
  ["Taking in a lesson", "Watch the video", "Watch a lesson built with animations"],
  ["Testing an idea", "Pause and imagine it", "Change the parameters and see the result"],
  ["Writing code", "Switch to another tool", "Run it in the sandbox beside the lesson"],
  ["Getting unstuck", "Search elsewhere", "Ask the BOT, which knows the lesson"],
];

export const codeboxFaq = [
  {
    q: "Which languages does CodeBox support?",
    a: "The application interface and ByteWyn BOT support English, Tamil and Hindi. Course content availability in each language depends on the educator and programme.",
  },
  {
    q: "Can we run our own courses on CodeBox?",
    a: "Yes. Coaching institutes, training organisations and independent educators can create, deliver and monetise their own courses through the Creator Console.",
  },
];
