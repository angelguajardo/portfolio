import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-zinc-500 sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <a
          href="#"
          className="font-medium text-zinc-600 transition-colors hover:text-zinc-900"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
