/**
 * ─────────────────────────────────────────────────────────────────
 *  YOUR PROJECTS LIVE HERE — edit this file to update the site.
 *
 *  Each object below becomes:
 *    • a project card on the homepage
 *    • a detail page at /projects/<slug>
 *
 *  To replace a project image:
 *    1. Drop your screenshot into  public/projects/
 *    2. Either give it the same filename as the existing image
 *       (e.g. artist-website.png) — no code change needed —
 *       or update the `image` path below to match your new filename.
 *
 *  Recommended screenshot size: ~1600×1000 (16:10). Any size works;
 *  images are cropped to fit, never stretched.
 * ─────────────────────────────────────────────────────────────────
 */

export type Project = {
  /** Used in the URL: /projects/<slug>. Lowercase, hyphens, no spaces. */
  slug: string;
  title: string;
  /** Short description shown on the project card. */
  tagline: string;
  /** Path to the screenshot, relative to the public/ folder. */
  image: string;
  /** Describes the image for screen readers. */
  imageAlt: string;
  /**
   * Where the live app lives. Leave this field out entirely and the
   * button shows "Coming Soon!" instead of a link.
   */
  liveUrl?: string;
  /** Leave this field out to hide the GitHub link (e.g. private company code). */
  githubUrl?: string;
  technologies: string[];
  /** Longer content shown on the project's detail page. */
  details: {
    overview: string;
    problem: string;
    role: string;
    process: string;
    features: string[];
    challenges: { challenge: string; solution: string }[];
  };
};

export const projects: Project[] = [
  {
    slug: "artist-website",
    title: "Personal Artist Website",
    tagline:
      "A quiet, gallery-first home for my watercolor paintings, landscapes, interiors, and figures, with the focus kept on the work itself.",
    image: "/projects/artist-website.png",
    imageAlt:
      "Homepage of the artist website: 'Paintings in watercolor' heading above a gallery of three watercolor paintings",
    liveUrl: "https://artist-portfolio-pi-one.vercel.app/",
    githubUrl: "https://github.com/angelguajardo/artist-portfolio",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    details: {
      overview:
        "A personal website built to present my watercolor paintings in a clean gallery. The design deliberately stays out of the way: generous whitespace, restrained serif typography, and large images let the work speak for itself.",
      problem:
        "I wanted a single place to share my art with friends, galleries, and potential buyers, without relying on social media feeds where images get compressed and buried. The site needed to load fast, look great on phones, and be easy for me to update with new pieces.",
      role:
        "Solo designer and developer. I handled everything from the initial wireframes and visual design to the implementation, image optimization, and deployment.",
      process:
        "I started with sketches of the gallery layout, then prototyped a responsive image grid. Once the grid felt right, I built the site with statically generated pages so every page loads instantly, and set up an image pipeline that serves appropriately sized files for each device.",
      features: [
        "Gallery of selected works with lazy-loaded, optimized images",
        "Individual artwork pages with title, medium, and story",
        "Simple contact path for commission inquiries",
        "Statically generated pages for fast loads and easy hosting on Vercel",
      ],
      challenges: [
        {
          challenge:
            "High-resolution artwork scans were slowing page loads to a crawl on mobile connections.",
          solution:
            "Introduced automatic image resizing and modern formats (WebP/AVIF) with responsive srcsets, cutting page weight dramatically without visible quality loss.",
        },
        {
          challenge:
            "Paintings come in different aspect ratios, which broke the uniform grid layouts I tried first.",
          solution:
            "Settled on a consistent crop for the gallery grid with the full, uncropped piece shown on each artwork's own page, keeping the grid tidy without misrepresenting the work.",
        },
      ],
    },
  },
  {
    slug: "meddementia",
    title: "MedDementia",
    tagline:
      "A simple, compassionate app that helps dementia patients and elderly users stay on track with their medications, safely and independently.",
    image: "/projects/meddementia.png",
    imageAlt:
      "MedDementia 'Daily Experience' overview: a phone showing the medication check-in screen with a personalized greeting, pill photo, and large checkbox",
    // No liveUrl yet — the button shows "Coming Soon!" until you add one.
    githubUrl: "https://github.com/rahulnayanegali/med-d-ementia-hackathon",
    technologies: ["React Native", "Expo", "TypeScript", "React Navigation"],
    details: {
      overview:
        "MedDementia (styled 'Medementia') is a medication-tracking app for dementia care, built by a five-person hackathon team. Every screen is designed around one moment: a patient looks at their phone, sees a personalized greeting, a photo of the pill they need to take, and one large checkbox to tap when it's done, with a help button that connects them directly to their healthcare provider.",
      problem:
        "Forgetting medication is dangerous. Around 50% of elderly patients don't take their medications as prescribed, and medication non-adherence is linked to over 125,000 deaths every year. Dementia patients struggle to remember what to take, when to take it, and whether they already have, and caregivers can't always be present. Patients need a system that works for them.",
      role:
        "Developer and designer on the five-person team (with Ramya Yerramilli, Becky Berg, Rahul Nayanegali, and Jeffrey Lin). I worked on the patient-facing experience, from the initial wireframes through building the React Native prototype.",
      process:
        "We started from three design principles: radical simplification (high contrast, large text, one primary action per screen, no hidden menus), cognitive assistance (no animations, a permanent clock and orienting headers to reduce confusion), and safety & familiarity (a photo-based interface with curated content only). From there we wireframed the full journey, a nurse pre-configures the account, the patient receives a physical kit with a QR code, and scanning it sets the app up automatically, then built a working React Native prototype of the daily medication flow.",
      features: [
        "QR-code setup kit: a care provider scans a pre-loaded code and the account and medication schedule configure automatically",
        "Personalized greeting ('Welcome Sally!') with a permanent clock and date for orientation",
        "Clear medication prompts with a photo of each pill, what it's for, and expiration tracking",
        "One large checkbox to confirm a dose, every tap is logged with a timestamp, building an adherence history providers can review remotely",
        "One-tap 'Call for Help' button that connects directly to a healthcare professional",
        "Check-in prompts with large YES/NO buttons and a 'Thank you!' screen for reassurance",
      ],
      challenges: [
        {
          challenge:
            "Designing for users with cognitive impairment, conventional app patterns like menus, gestures, and dense screens simply don't work.",
          solution:
            "Adopted radical simplification as a hard rule: one primary action per screen, large written-out labels, high contrast, no animations, and no hidden navigation. The interface leans on photos of the actual pills for visual recognition.",
        },
        {
          challenge:
            "Account setup is far too complex to ask of the patient themselves.",
          solution:
            "Moved setup out of the app entirely: patients receive a physical kit with a QR code pre-loaded with their information, and their care provider scans it to link everything, the app arrives ready to use.",
        },
        {
          challenge:
            "Caregivers needed adherence records without burdening anyone with manual logging.",
          solution:
            "Every checkbox tap is recorded with a timestamp in the background, so healthcare providers can review missed doses and patterns of concern remotely, no record-keeping asked of patients or caregivers.",
        },
      ],
    },
  },
  {
    slug: "fidelity-mobile",
    title: "Fidelity Mobile App",
    tagline:
      "Fidelity's iOS investing app. During my internship I rebuilt the mobile interface in SwiftUI so it feels at home in the iOS ecosystem.",
    image: "/projects/fidelity-mobile.png",
    imageAlt:
      "Two iPhones showing the Fidelity app's planning and markets screens, with the Fidelity logo",
    liveUrl: "https://www.fidelity.com/mobile/overview",
    // No githubUrl — the code is private to the company.
    technologies: ["Swift", "SwiftUI", "iOS", "Xcode"],
    details: {
      overview:
        "An internship project at Fidelity Investments: rebuilding the mobile app's interface in SwiftUI. The app covers markets, portfolio value, and financial planning, screens millions of customers rely on daily. (The code is private to the company, so there's no public repository for this one.)",
      problem:
        "The previous UI had grown clunky, it didn't look or behave like a modern iOS app, and the interface patterns fought the platform instead of working with it. The goal was to make the app fit naturally into the iOS ecosystem: native navigation, typography, and interactions that feel immediately familiar to iPhone users.",
      role:
        "Software engineering intern on the iOS team. I redesigned and rebuilt the interface myself, end to end, using Swift and SwiftUI.",
      process:
        "I started by auditing the existing screens against Apple's Human Interface Guidelines to catalogue where the old UI fought the platform. Then I rebuilt the interface in SwiftUI, replacing custom one-off controls with native components, adopting standard iOS navigation patterns, and using SwiftUI's declarative layout to keep screens consistent, iterating with feedback from the team along the way.",
      features: [
        "Portfolio view with account value, daily change, and an interactive performance chart",
        "Markets overview with live index summaries (S&P 500, DOW, NASDAQ)",
        "Planning screens for net worth, savings goals, and retirement tracking",
        "Native iOS look and feel: standard navigation, system typography, and platform-consistent interactions",
      ],
      challenges: [
        {
          challenge:
            "Rebuilding a large, established app's interface without losing functionality customers depend on.",
          solution:
            "Worked screen by screen, treating the existing app as the functional spec: every feature was preserved while the presentation layer was rebuilt cleanly in SwiftUI.",
        },
        {
          challenge:
            "Making a dense financial product feel simple and native on a phone.",
          solution:
            "Leaned on iOS conventions instead of custom chrome, standard lists, headers, and charts, so complex information reads clearly and the app behaves the way iPhone users already expect.",
        },
      ],
    },
  },
];

/** Look up a single project by its URL slug. */
export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
