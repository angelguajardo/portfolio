import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LinkButton from "@/components/LinkButton";
import { ArrowLeftIcon, CheckIcon, GitHubIcon } from "@/components/icons";

const project = getProject("meddementia")!;

export const metadata: Metadata = {
  title: `${project.title} — ${site.name}`,
  description: project.tagline,
};

/** Phone screenshots for the walkthrough — files live in public/projects/meddementia/. */
const screens = [
  {
    src: "/projects/meddementia/welcome.png",
    alt: "MedDementia welcome screen: 'Welcome back, Angel! It's time to take your meds' with one large 'Tap here to start' button",
    caption: "A warm, familiar welcome — one big button, nothing else to figure out.",
  },
  {
    src: "/projects/meddementia/check-in.png",
    alt: "Medication check-in screen showing a photo of a blue pill, the name Metformin Hydrochloride, the 8:00 AM time, and large Yes / No buttons under 'Did you take this?'",
    caption: "One medication at a time, with a picture of the pill and a simple yes or no.",
  },
  {
    src: "/projects/meddementia/today.png",
    alt: "Daily overview screen listing today's medications, each marked with a green checkmark, above a weekly calendar and progress section",
    caption: "Today at a glance — every dose checked off, with the week's progress below.",
  },
  {
    src: "/projects/meddementia/add-med.png",
    alt: "Add Medication screen where a caregiver enters the medication name and picks the pill's shape and color",
    caption: "Caregivers add medications by shape and color, so pills are recognized on sight.",
  },
];

const supports = [
  {
    title: "Simplified reminders",
    body: "No lists to manage or menus to search. When it's time, the app asks one question about one medication — with a photo of the pill and two large buttons: Yes or No.",
  },
  {
    title: "Reduced confusion",
    body: "Every screen shows the day and date, uses large high-contrast text, and offers a single primary action. No hidden gestures, no animations, nothing unexpected.",
  },
  {
    title: "Caregiver support",
    body: "Every check-in is recorded automatically with a timestamp, building an adherence history caregivers and providers can review — no paper logs, no guesswork between shifts.",
  },
  {
    title: "Accessible by design",
    body: "Built for aging eyes and changing memory: big touch targets, written-out labels, photo-based recognition, and a one-tap connection to a trusted caregiver when something feels wrong.",
  },
];

export default function MedDementiaPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* ── Back link + hero ─────────────────────────────────── */}
        <section className="border-b border-zinc-200 bg-white">
          <div className="mx-auto w-full max-w-5xl px-4 pt-12 sm:px-6 sm:pt-16">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
            >
              <ArrowLeftIcon className="size-4" />
              All projects
            </Link>
          </div>
          <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-medium tracking-widest text-green-700 uppercase">
                Medication support for dementia care
              </p>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-600">
                Calm, clear medication support for people living with dementia. For
                adults with Alzheimer&apos;s disease and other forms of dementia,
                remembering medication is one of the hardest parts of the day —
                MedDementia turns it into one gentle question at a time, and keeps
                the caregivers who matter in the loop.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="inline-flex cursor-default items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-500">
                  Coming Soon!
                </span>
                {project.githubUrl && (
                  <LinkButton href={project.githubUrl} external variant="secondary">
                    <GitHubIcon className="size-4" />
                    View on GitHub
                  </LinkButton>
                )}
              </div>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mx-auto w-48 sm:w-56">
              <Image
                src={screens[0].src}
                alt={screens[0].alt}
                width={640}
                height={1387}
                priority
                className="rounded-3xl border border-zinc-200 shadow-md"
              />
            </div>
          </div>
        </section>

        {/* ── Why ──────────────────────────────────────────────── */}
        <section>
          <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              Forgetting medication is dangerous
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600">
              Dementia gradually takes away the very skills medication routines
              depend on: remembering what to take, when to take it, and whether
              it&apos;s already been taken. Missed doses lead to health complications,
              hospitalizations, and lost independence — and caregivers can&apos;t
              always be there.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <p className="text-4xl font-semibold tracking-tight text-green-700">50%</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  of elderly patients don&apos;t take their medications as prescribed
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <p className="text-4xl font-semibold tracking-tight text-green-700">125K+</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  deaths every year are linked to medication non-adherence
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── How it supports ─────────────────────────────────── */}
        <section className="border-y border-zinc-200 bg-zinc-50">
          <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              Designed around how dementia changes daily life
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600">
              MedDementia isn&apos;t a general reminder app with the volume turned up.
              Every decision starts from what people living with Alzheimer&apos;s and
              other dementias — and the people caring for them — actually need.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {supports.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="inline-flex items-center gap-2.5 font-semibold text-zinc-900">
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                      <CheckIcon className="size-3.5" />
                    </span>
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── App walkthrough ─────────────────────────────────── */}
        <section>
          <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              A calm daily experience
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600">
              The whole app fits in four screens. That&apos;s the point.
            </p>
            <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {screens.map((screen, i) => (
                <li key={screen.src} className="flex flex-col items-center text-center">
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={640}
                    height={1387}
                    className="w-40 rounded-2xl border border-zinc-200 shadow-sm sm:w-44"
                  />
                  <p className="mt-4 max-w-[15rem] text-sm leading-relaxed text-zinc-600">
                    <span className="font-semibold text-green-700">{i + 1}.</span>{" "}
                    {screen.caption}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Demo video ──────────────────────────────────────── */}
        <section className="border-y border-zinc-200 bg-zinc-50">
          <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                See it in action
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-zinc-600">
                A real run-through of the daily flow: the welcome check-in, one
                medication at a time with a photo of each pill, and the day&apos;s
                progress — every step recorded automatically for caregivers.
              </p>
              <p className="mt-3 text-sm text-zinc-500">
                The recording plays silently and loops on its own.
              </p>
            </div>
            <div className="mx-auto w-52 sm:w-60">
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <video
                src={project.video}
                autoPlay
                muted
                loop
                playsInline
                aria-label="Screen recording of the MedDementia app: checking off the day's medications one at a time"
                className="rounded-3xl border border-zinc-200 shadow-md"
              />
            </div>
          </div>
        </section>

        {/* ── About the project ───────────────────────────────── */}
        <section>
          <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              About the project
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600">
              MedDementia started as a hackathon project built by a five-person
              team, and grew out of conversations about how much of dementia care
              falls on family members. I worked on the patient-facing experience,
              from the initial wireframes through building the React Native
              prototype.
            </p>
            <div className="mt-10">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                >
                  <GitHubIcon className="size-4" />
                  View the source on GitHub
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
