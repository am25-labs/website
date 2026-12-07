import type { CSSProperties } from "react";

export const navigationLinkClasses =
  "flex h-full min-w-0 flex-col items-center justify-center gap-4 px-6 py-8 text-center text-sm font-bold uppercase tracking-widest transition-colors hover:bg-plot-soft";

interface BannerProps {
  logoSrc: string;
  label: string;
  link: string;
}

export function BannerPoweredBy({
  logoSrc,
  label,
  link,
}: BannerProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener"
      className={navigationLinkClasses}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="size-10 bg-current [mask:var(--logo-url)_center/contain_no-repeat]"
        style={{ "--logo-url": `url("${logoSrc}")` } as CSSProperties}
      />
    </a>
  );
}
