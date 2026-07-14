import Link from "next/link";

const variants = {
  primary: "bg-zinc-900 text-white hover:bg-zinc-700",
  secondary:
    "border border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50",
} as const;

type LinkButtonProps = {
  href: string;
  variant?: keyof typeof variants;
  /** Opens in a new tab (for live apps and GitHub links). */
  external?: boolean;
  className?: string;
  children: React.ReactNode;
};

export default function LinkButton({
  href,
  variant = "primary",
  external = false,
  className = "",
  children,
}: LinkButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
