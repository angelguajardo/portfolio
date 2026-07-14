import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">Projects</h2>
        <p className="mt-3 max-w-xl text-zinc-600">
          A selection of things I&apos;ve designed and built. Each one has a full
          write-up — click Learn More for the details.
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
