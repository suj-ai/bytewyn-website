/**
 * Every static page on the site. Metadata, the sitemap, navigation, breadcrumbs, share images
 * and llms.txt all read from here, so a page is described once.
 */
export type SitePage = {
  path: string;
  /** Short name for navigation and breadcrumbs. */
  label: string;
  /** <title>. Searched words first, brand last, 60 characters at most. */
  title: string;
  /** Meta description, 70 to 160 characters. */
  description: string;
  /** Date the content last changed in a way readers would notice. Not the deploy date. */
  updated: string;
};

export const pages = {
  home: {
    path: "/",
    label: "Home",
    title: "AI Programmes for Colleges & Learning Platform | ByteWyn",
    description:
      "ByteWyn Academy runs a three-level AI programme for colleges in Tamil Nadu and builds CodeBox, an interactive platform to teach, practise and sell courses.",
    updated: "2026-12-20",
  },
  codebox: {
    path: "/codebox",
    label: "CodeBox",
    title: "Interactive Learning Platform with Coding Sandbox | CodeBox",
    description:
      "CodeBox puts video lessons, live classes, interactive components, a coding sandbox and an AI assistant in one platform, in English, Tamil and Hindi.",
    updated: "2026-12-20",
  },
  programme: {
    path: "/ai-programme",
    label: "AI programme",
    title: "AI Programme for Colleges in Chennai & Tamil Nadu | ByteWyn",
    description:
      "A managed three-level AI programme for colleges: AI Foundations, Applied AI and AI Engineering. It runs alongside your timetable, with no LMS or ERP changes.",
    updated: "2026-12-20",
  },
  institutions: {
    path: "/institutions",
    label: "For institutions",
    title: "Platform for Colleges & Coaching Institutes | ByteWyn",
    description:
      "Five ways to work with ByteWyn: managed AI programmes, CodeBox as your own teaching platform, a creator marketplace and jointly run courses.",
    updated: "2026-12-20",
  },
  about: {
    path: "/about",
    label: "About",
    title: "About ByteWyn Academy: Education and Technology Company",
    description:
      "ByteWyn Academy is a Chennai education company that delivers its own AI programmes and builds the platform they run on, ByteWyn CodeBox.",
    updated: "2026-12-20",
  },
  contact: {
    path: "/contact",
    label: "Contact",
    title: "Contact ByteWyn Academy in Chennai, Tamil Nadu",
    description:
      "Ask about the AI programme for your college or about running your own courses on CodeBox. Tell us about your learners and we will reply with a plan.",
    updated: "2026-12-20",
  },
  blog: {
    path: "/blog",
    label: "Blog",
    title: "Guides to AI and Interactive Teaching | ByteWyn Blog",
    description:
      "Plain explanations of how AI works and practical guides to interactive teaching, written by the ByteWyn Academy team for students and educators.",
    updated: "2026-12-20",
  },
} satisfies Record<string, SitePage>;

export type PageKey = keyof typeof pages;
export const pageKeys = Object.keys(pages) as PageKey[];
