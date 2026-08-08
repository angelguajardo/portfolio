import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LinkButton from "@/components/LinkButton";
import { ArrowLeftIcon, ExternalLinkIcon, GitHubIcon } from "@/components/icons";

type PageParams = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  // "meddementia" has its own dedicated page at app/projects/meddementia/page.tsx
  return projects
    .filter((project) => project.slug !== "meddementia")
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${site.name}`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: PageParams) {
  const { slug } = await params;
  // "meddementia" is served by its own dedicated page (app/projects/meddementia/page.tsx).
  if (slug === "meddementia") notFound();
  const project = getProject(slug);
  if (!project) notFound();

  const { details } = project;

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
        >
          <ArrowLeftIcon className="size-4" />
          All projects
        </Link>

        <header className="mt-8">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600">
            {project.tagline}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <LinkButton href={project.liveUrl} external>
                {project.liveLabel ?? "View Live App"}
                <ExternalLinkIcon className="size-3.5" />
              </LinkButton>
            ) : (
              <span className="inline-flex cursor-default items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-500">
                Coming Soon!
              </span>
            )}
            {project.githubUrl && (
              <LinkButton href={project.githubUrl} external variant="secondary">
                <GitHubIcon className="size-4" />
                View on GitHub
              </LinkButton>
            )}
          </div>
        </header>

        <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 shadow-sm">
          {project.video ? (
            <video
              src={project.video}
              autoPlay
              muted
              loop
              playsInline
              poster={project.image}
              aria-label={project.imageAlt}
              className="absolute inset-0 size-full object-contain"
            />
          ) : (
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_280px]">
          <article className="max-w-2xl space-y-12">
            <section aria-labelledby="overview">
              <h2 id="overview" className="text-xl font-semibold tracking-tight text-zinc-900">
                Overview
              </h2>
              <p className="mt-3 leading-relaxed text-zinc-600">{details.overview}</p>
            </section>

            <section aria-labelledby="problem">
              <h2 id="problem" className="text-xl font-semibold tracking-tight text-zinc-900">
                The Problem
              </h2>
              <p className="mt-3 leading-relaxed text-zinc-600">{details.problem}</p>
            </section>

            <section aria-labelledby="role">
              <h2 id="role" className="text-xl font-semibold tracking-tight text-zinc-900">
                My Role
              </h2>
              <p className="mt-3 leading-relaxed text-zinc-600">{details.role}</p>
            </section>

            <section aria-labelledby="process">
              <h2 id="process" className="text-xl font-semibold tracking-tight text-zinc-900">
                Development Process
              </h2>
              <p className="mt-3 leading-relaxed text-zinc-600">{details.process}</p>
            </section>

            <section aria-labelledby="features">
              <h2 id="features" className="text-xl font-semibold tracking-tight text-zinc-900">
                Key Features
              </h2>
              <ul className="mt-3 space-y-2.5">
                {details.features.map((feature) => (
                  <li key={feature} className="flex gap-3 leading-relaxed text-zinc-600">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-zinc-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="challenges">
              <h2 id="challenges" className="text-xl font-semibold tracking-tight text-zinc-900">
                Challenges &amp; Solutions
              </h2>
              <div className="mt-4 space-y-6">
                {details.challenges.map((item) => (
                  <div
                    key={item.challenge}
                    className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
                  >
                    <h3 className="font-medium leading-relaxed text-zinc-900">
                      {item.challenge}
                    </h3>
                    <p className="mt-2 leading-relaxed text-zinc-600">{item.solution}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          <aside className="space-y-8 lg:pt-1">
            <div>
              <h2 className="text-sm font-semibold tracking-widest text-zinc-500 uppercase">
                Technologies
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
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
            <div>
              <h2 className="text-sm font-semibold tracking-widest text-zinc-500 uppercase">
                Links
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-zinc-700 transition-colors hover:text-zinc-900"
                    >
                      <ExternalLinkIcon className="size-4 text-zinc-500" />
                      {project.liveLabel ?? "Live application"}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 font-medium text-zinc-500">
                      <ExternalLinkIcon className="size-4 text-zinc-400" />
                      Live app coming soon
                    </span>
                  )}
                </li>
                {project.githubUrl && (
                  <li>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-zinc-700 transition-colors hover:text-zinc-900"
                    >
                      <GitHubIcon className="size-4 text-zinc-500" />
                      Source on GitHub
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
