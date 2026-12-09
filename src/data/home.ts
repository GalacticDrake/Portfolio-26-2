import type { ImageMetadata } from "astro";
import cuddlesCardThumb from "../assets/images/cs-001/card-thumb.png";
import haGreenCardThumb from "../assets/images/cs-002/card-thumb.png";
import osirisCardThumb from "../assets/images/dc-001/card-thumb.png";

export interface ContactLink {
  label: string;
  href: string;
  icon: "mail" | "linkedin";
  external?: boolean;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudySummary {
  slug: string;
  overline: string;
  title: string;
  tags: string[];
  summary: string;
  metrics?: CaseStudyMetric[];
  imageCaption: string;
  imageSizeLabel?: string;
  image?: ImageMetadata;
  imagePreview?: boolean;
}

export interface StrengthItem {
  title: string;
  description: string;
  iconSrc: string;
}

export const siteConfig = {
  brandName: "Laffey",
  footerTagline: "PRODUCT DESIGNER · Design Engineer",
  copyright: "© 2026 · Laffey",
  contactLinks: [
    {
      label: "lahhongwai@gmail.com",
      href: "mailto:lahhongwai@gmail.com",
      icon: "mail",
    },
    {
      label: "https://www.linkedin.com/in/lah-hong-wai/",
      href: "https://www.linkedin.com/in/lah-hong-wai/",
      icon: "linkedin",
      external: true,
    },
  ] satisfies ContactLink[],
};

export const heroData = {
  welcome: "Welcome! I'm Laffey",
  headlines: [
    "I am a product designer",
    "I turn user insights into clear, usable products",
    "I build across Figma, React and design systems",
    "I blend creativity, UX, and AI to ship better work faster",
  ],
};

export const caseStudiesSectionData = {
  eyebrow: "CASE STUDIES",
  heading: "What I have done",
  items: [
    {
      slug: "cuddles",
      overline: "CLAVIS DATA · SOLO UX AUDIT",
      title: "Cuddles: Auditing an AI-Built Couples App",
      tags: ["UX AUDIT", "MOBILE", "AI WORKFLOW"],
      summary:
        "Solo UX audit of Clavis Data's AI-built app for couples across 13 Android journeys, turning 81 observations into 15 prioritised findings and Figma flows.",
      imageSizeLabel: "IMAGE PLACEHOLDER",
      imageCaption: "Cuddles Android Audit Cover",
      image: cuddlesCardThumb,
    },
    {
      slug: "home-assistant-green",
      overline: "OPEN HOME FOUNDATION · DESIGN LEAD",
      title: "Home Assistant Green: Energy Awareness for Smart Homes",
      tags: ["USER RESEARCH", "PRODUCT DESIGN", "SMART HOME"],
      summary:
        "In an eight-person Open Home Foundation collaboration, I led the wireframe design team and supported user research across two energy-awareness dashboard concepts and an interactive calendar for OHF's roadmap.",
      metrics: [
        { value: "86", label: "SURVEY RESPONSES" },
        { value: "12", label: "CONTEXTUAL INQUIRIES" },
        { value: "2", label: "USABILITY ROUNDS" },
      ],
      imageSizeLabel: "IMAGE PLACEHOLDER",
      imageCaption: "Home Assistant Green Hardware & Energy Dashboard Concepts",
      image: haGreenCardThumb,
    },
    {
      slug: "osiris",
      overline: "PROTOTHON 2026 · TEAM PIXLAY · UI DESIGNER",
      title: "Osiris Enterprise Inventory",
      tags: ["DESIGN CHALLENGE", "ENTERPRISE", "AI WORKFLOW"],
      summary:
        "In a 28-hour hackathon, I refined AI-drafted layouts in Figma, natively designed the Osiris AI assistant, and wired an 18-screen enterprise inventory prototype—earning Team Pixlay 3rd Prize.",
      imageSizeLabel: "IMAGE PLACEHOLDER",
      imageCaption:
        "Osiris Enterprise Inventory Desktop UI & Osiris AI Prototype",
      image: osirisCardThumb,
    },
  ] satisfies CaseStudySummary[],
};

export const strengthsSectionData = {
  eyebrow: "WHY ME?",
  heading: "My Key Strengths",
  items: [
    {
      title: "UI & Visual Craft",
      description:
        "I craft clean typography, clear visual hierarchy, colour discipline, and polished component UI.",
      iconSrc: "/icons/strength-strategy.svg",
    },
    {
      title: "Design Systems",
      description:
        "I build tokens and component libraries across Material 3, Apple HIG, Fluent, MUI, Ant Design & Tailwind.",
      iconSrc: "/icons/strength-systems.svg",
    },
    {
      title: "Front-End Literacy",
      description:
        "I bridge design and code across React, JavaScript, Vue, Koa, ArangoDB, and MongoDB.",
      iconSrc: "/icons/strength-code.svg",
    },
    {
      title: "Research-Led UX",
      description:
        "I run mixed-methods discovery, heuristic audits, contextual inquiry, and usability testing.",
      iconSrc: "/icons/strength-research.svg",
    },
    {
      title: "AI-Augmented Workflows",
      description:
        "I pair human UX judgement with Antigravity, Codex, Claude Code, and Figma Make.",
      iconSrc: "/icons/strength-ai.svg",
    },
    {
      title: "Accessibility & Inclusive UX",
      description:
        "I design and audit to WCAG 2.1/2.2 AA standards for contrast, clarity, and usability.",
      iconSrc: "/icons/strength-accessibility.svg",
    },
  ] satisfies StrengthItem[],
};
