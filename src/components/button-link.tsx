import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const styles = {
  primary: "bg-cobalt-500 text-white shadow-[4px_4px_0_var(--brand-sky)] hover:bg-cobalt-600 hover:shadow-[6px_6px_0_var(--brand-sky)]",
  secondary: "border border-border-strong bg-card text-foreground hover:border-foreground",
  /** For navy sections. */
  white: "bg-white text-navy shadow-[4px_4px_0_var(--cobalt-700)] hover:bg-ice",
};

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-12 w-fit items-center gap-2 rounded-lg px-5 text-[15px] font-semibold",
        "transition-[background-color,box-shadow,scale,border-color] duration-base ease-out-quint active:scale-[0.98]",
        styles[variant],
        className,
      )}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-base ease-out-quint group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
