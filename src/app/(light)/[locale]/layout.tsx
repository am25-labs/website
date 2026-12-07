import { notFound } from "next/navigation";
import PageShell from "@/components/page-shell";
import { isLocale, locales } from "@/lib/i18n";
import { getBaseMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return getBaseMetadata(isLocale(locale) ? locale : "es");
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PageShell locale={locale}>{children}</PageShell>;
}
