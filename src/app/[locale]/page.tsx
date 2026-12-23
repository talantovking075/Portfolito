import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { About } from "@/sections/about";
import { Contact } from "@/sections/contact";
import { Hero } from "@/sections/hero";
import { Invite } from "@/sections/invite";
import { Projects } from "@/sections/projects";
import { Services } from "@/sections/services";
import { Skills } from "@/sections/skills";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = getDictionary(locale).meta;
  return pageMetadata({ locale, path: "", title, description });
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const home = `/${locale}`;
  return (
    <>
      <JsonLd locale={locale} dict={dict} />
      <Hero dict={dict} home={home} />
      <About dict={dict} />
      <Skills dict={dict} locale={locale} />
      <Projects dict={dict} locale={locale} />
      <Services dict={dict} locale={locale} />
      <Invite dict={dict} home={home} />
      <Contact dict={dict} locale={locale} />
    </>
  );
}
