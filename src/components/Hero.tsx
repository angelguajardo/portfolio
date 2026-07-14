import { site } from "@/data/site";
import { ArrowDownIcon } from "@/components/icons";

export default function Hero() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-24 sm:px-6 sm:py-32">
      <p className="text-sm font-medium tracking-widest text-zinc-500 uppercase">
        {site.title}
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
        Hi, I&apos;m {site.name}.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">
        {site.description}
      </p>
      <a
        href="#projects"
        className="mt-10 inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
      >
        View my projects
        <ArrowDownIcon className="size-4" />
      </a>
    </section>
  );
}
