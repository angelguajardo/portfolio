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
   * Optional silent demo video (an MP4 in public/projects/). When set, the
   * project's detail page autoplays it on loop in place of the large image.
   * The card still uses `image` as its thumbnail.
   */
  video?: string;
  /**
   * Where the live app lives. Leave this field out entirely and the
   * button shows "Coming Soon!" instead of a link.
   */
  liveUrl?: string;
  /** Optional custom label for the live button, e.g. "Watch Demo". */
  liveLabel?: string;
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
    slug: "retinaready",
    title: "RetinaReady",
    tagline:
      "A fully offline retinal-imaging assistant that catches ungradable fundus photos before the patient leaves, and helps clinicians prioritize review.",
    image: "/projects/retinaready.png",
    imageAlt:
      "RetinaReady web interface showing a captured fundus photograph beside the quality and review-priority workflow result",
    video: "/projects/retinaready.mp4",
    liveUrl: "https://youtu.be/3A94oyU019Q",
    liveLabel: "Watch Demo",
    githubUrl: "https://github.com/inevident/RetinaReady",
    technologies: ["Python", "Gemma", "LoRA", "llama.cpp", "JavaScript"],
    details: {
      overview:
        "RetinaReady is a fully offline, on-device retinal imaging assistant. It evaluates fundus photographs the moment they're captured, flagging unusable images for a retake while the patient is still in the room, and then helps clinicians prioritize which images to review first. Everything runs locally: no cloud APIs, no patient data ever leaving the machine. It's a research demonstration, not a clinically validated medical device.",
      problem:
        "More than 37 million Americans with diabetes need annual diabetic retinopathy screening, yet roughly 10% of fundus photographs turn out ungradable — an estimated 4 million failed captures a year. Those failures are usually discovered hours or days later, after the patient has already left, forcing repeat appointments, delaying diagnosis, and wasting an estimated $480 million annually. Worse, patients with ungradable images are disproportionately likely to have underlying pathology, making the delays especially harmful.",
      // TODO: adjust this to describe your specific part of the project.
      role:
        "Developer on a three-person research team, working across the capture workflow and the on-device inference pipeline.",
      process:
        "We deliberately split the system into two stages instead of building one unsafe 'AI diagnosis'. Stage one is a compact 33 MB Gemma-based vision model that checks technical quality — blur, illumination, glare, retinal coverage, framing — and returns READY, LIMITED, or RETAKE. Only READY images reach stage two, RetinaPriority: a Gemma model with a rank-16 LoRA adapter fine-tuned on the DeepDRiD dataset that routes images to routine or priority review, or abstains as uncertain. Everything runs locally through llama.cpp, and if any part of the pipeline can't be verified, the workflow fails closed instead of guessing.",
      features: [
        "Immediate quality feedback at capture time — unusable photos get a retake recommendation while the patient is still present",
        "Fully on-device inference: no cloud connectivity, no per-image costs, and no retinal images sent to third-party services",
        "Two-stage workflow separating technical image quality (READY / LIMITED / RETAKE) from review prioritization (ROUTINE / PRIORITY / UNCERTAIN)",
        "Live capture with a stability gate: five steady frames freeze a single JPEG, so only one still image is ever analyzed — video never leaves the browser",
        "Fail-closed design: if the model, LoRA adapter, image, or output format can't be verified, the system returns UNCERTAIN and defers to a human",
      ],
      challenges: [
        {
          challenge:
            "Finding high-quality, openly licensed retinal imaging datasets that were compliant for research use.",
          solution:
            "Built the prototype on the public DeepDRiD fundus dataset and scoped the system to retrospective conventional central-field color fundus photography.",
        },
        {
          challenge:
            "Combining image quality and clinical judgment in one model would have produced an unsafe 'AI diagnosis'.",
          solution:
            "Separated the pipeline into a quality gate and a review-priority stage with structured, workflow-routing outputs — labels that route work to clinicians rather than diagnose disease, with every result requiring clinician review.",
        },
        {
          challenge:
            "Running the full workflow offline without making it painfully slow.",
          solution:
            "Put a compact 33 MB quality model first so the larger review-priority model only ever runs on images worth reviewing, keeping the whole llama.cpp pipeline responsive on ordinary hardware.",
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
      "A simple, compassionate app that helps adults living with Alzheimer's and other dementias take their medications safely and independently.",
    image: "/projects/meddementia.png",
    imageAlt:
      "MedDementia 'Daily Experience' overview: a phone showing the medication check-in screen with a personalized greeting, pill photo, and large checkbox",
    video: "/projects/meddementia.mp4",
    // No liveUrl yet — the button shows "Coming Soon!" until you add one.
    githubUrl: "https://github.com/rahulnayanegali/med-d-ementia-hackathon",
    technologies: ["React Native", "Expo", "TypeScript", "React Navigation"],
    details: {
      overview:
        "MedDementia is a medication-support app for adults living with Alzheimer's disease and other forms of dementia. For them, remembering medication is one of the hardest parts of the day, so the app turns it into one gentle question at a time: a warm personalized greeting, a photo of the pill, and two large buttons, Yes or No, with the caregivers who matter kept in the loop.",
      problem:
        "Forgetting medication is dangerous. Around 50% of elderly patients don't take their medications as prescribed, and medication non-adherence is linked to over 125,000 deaths every year. Dementia gradually takes away the very skills medication routines depend on: remembering what to take, when to take it, and whether it's already been taken. Missed doses lead to health complications, hospitalizations, and lost independence, and caregivers can't always be there.",
      role:
        "Developer and designer on the five-person hackathon team. I worked on the patient-facing experience, from the initial wireframes through building the React Native prototype.",
      process:
        "MedDementia isn't a general reminder app with the volume turned up; every decision starts from what people living with dementia, and the people caring for them, actually need. We started from three design principles: radical simplification (high contrast, large text, one primary action per screen, no hidden menus), cognitive assistance (no animations, a permanent date and orienting headers to reduce confusion), and safety & familiarity (photo-based recognition of each pill). From there we built the daily flow: a welcome check-in, one medication at a time with a simple yes or no, a today view with the week's progress, and an add-medication flow where caregivers describe pills by shape and color.",
      features: [
        "Simplified reminders: one question about one medication at a time, with a photo of the pill and two large Yes / No buttons",
        "Reduced confusion: every screen shows the day and date, uses large high-contrast text, and offers a single primary action, with no hidden menus or gestures",
        "Caregiver support: every check-in is recorded automatically with a timestamp, building an adherence history caregivers and providers can review",
        "Caregivers add medications by shape and color, so pills are recognized on sight",
        "Today view with every dose checked off and the week's progress at a glance",
        "One-tap connection to a trusted caregiver or healthcare professional when something feels wrong",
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
];

/** Look up a single project by its URL slug. */
export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
