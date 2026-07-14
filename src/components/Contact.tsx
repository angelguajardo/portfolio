import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";

/**
 * Contact links come from src/data/site.ts — update your email,
 * GitHub, and LinkedIn URLs there.
 */
const contacts = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: MailIcon,
    external: false,
  },
  {
    label: "GitHub",
    value: site.github.replace("https://", ""),
    href: site.github,
    icon: GitHubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    value: site.linkedin.replace("https://", ""),
    href: site.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">Contact</h2>
        <p className="mt-3 max-w-xl text-zinc-600">
          I&apos;m always happy to talk about interesting projects or opportunities.
          The best way to reach me is by email.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {contacts.map((contact) => (
            <li key={contact.label}>
              <a
                href={contact.href}
                {...(contact.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex h-full flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
              >
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
                  <contact.icon className="size-4 text-zinc-500 transition-colors group-hover:text-zinc-900" />
                  {contact.label}
                </span>
                <span className="text-sm break-all text-zinc-600">{contact.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
