import { site } from "@/data/site";

/**
 * TODO: Replace the placeholder paragraphs below with your own story.
 * Keep it short — two or three paragraphs is plenty.
 */
export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-zinc-200 bg-white">
      <div className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">About</h2>
        <div className="mt-6 max-w-2xl space-y-5 leading-relaxed text-zinc-600">
          <p>
            I&apos;m {site.name}, a software engineer with a background in building web
            applications end to end, from designing the interface people see to the
            APIs and data models underneath it.
          </p>
          <p>
            I care about the details, accessibility, performance, and the
            small interactions that make an application feel considered rather than
            assembled.
          </p>
          <p>
            When I&apos;m not writing code, I&apos;m usually making art, which is probably
            why I can&apos;t help sweating the visual details in everything I build.
          </p>
        </div>
      </div>
    </section>
  );
}
