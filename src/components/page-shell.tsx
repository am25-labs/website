import Header from "@/components/header";
import Footer from "@/components/footer";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { Locale } from "@/lib/i18n";

interface PageShellProps {
  children: React.ReactNode;
  locale: Locale;
}

export default function PageShell({
  children,
  locale,
}: PageShellProps) {
  return (
    <TooltipProvider>
      <div data-variant="light" className="group min-h-screen flex flex-col bg-background text-foreground">
        <Header locale={locale} />
        <main className="w-full flex-1 overflow-x-clip">{children}</main>
        <Footer locale={locale} />
      </div>
    </TooltipProvider>
  );
}
