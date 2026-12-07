import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";
import { BannerPoweredBy, navigationLinkClasses } from "@/components/powered-by";
import { Separator } from "@/components/ui/separator";

const horizontalSeparatorClasses =
  "relative left-1/2 -translate-x-1/2 data-[orientation=horizontal]:w-screen";

interface ContentNavigationProps {
  href: string;
  label: string;
  plankLabel: string;
}

export default function ContentNavigation({ href, label, plankLabel }: ContentNavigationProps) {
  return (
    <div className="pt-4">
      <Separator className={horizontalSeparatorClasses} />
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] gap-4 py-4">
        <Link href={href} className={navigationLinkClasses}>
          <span>{label}</span>
          <ChevronLeftIcon className="size-10" aria-hidden="true" />
        </Link>
        <Separator className={`${horizontalSeparatorClasses} md:hidden`} />
        <Separator
          orientation="vertical"
          className="-my-4 hidden md:block data-[orientation=vertical]:h-auto"
        />
        <BannerPoweredBy
          logoSrc="/plank-logo-w.svg"
          label={plankLabel}
          link="https://plank-cms.com"
        />
      </div>
    </div>
  );
}
