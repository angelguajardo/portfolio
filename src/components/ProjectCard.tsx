import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import LinkButton from "@/components/LinkButton";
import { GitHubIcon, ExternalLinkIcon } from "@/components/icons";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View details for ${project.title}`}
        className="group relative block aspect-[16/10] overflow-hidden border-b border-zinc-100 bg-zinc-100"
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1024px) 480px, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-zinc-900">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-zinc-600"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.tagline}</p>
        </div>

        <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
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
          <LinkButton href={`/projects/${project.slug}`} variant="secondary">
            Learn More
          </LinkButton>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 rounded-md px-1 py-1 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
