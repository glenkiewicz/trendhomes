import { notFound } from "next/navigation";
import { getPageBySlug, listPageSlugs } from "../lib/strapi";
import { toMetadata } from "../lib/seo";
import PageRenderer from "../components/blocks/PageRenderer";

// Ogólna trasa dla stron typu "Page" ze Strapi (np. strony lokalne
// /okna-drzwi-lesko). Strony z własnym katalogiem w app/ mają pierwszeństwo
// przed [slug], więc pomijamy je przy generowaniu statycznym.
const RESERVED_SLUGS = new Set([
  "api",
  "blog",
  "dziekujemy",
  "kontakt",
  "o-nas",
  "opinie",
  "polityka-cookies",
  "polityka-prywatnosci",
  "produkty",
  "realizacje",
  "regulamin",
  "rozwiazania-dla-ciebie",
  "stolarka-dla-biznesu",
]);

export async function generateStaticParams() {
  const pages = await listPageSlugs();
  return pages
    .filter((p) => !RESERVED_SLUGS.has(p.slug))
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  if (!page) return {};
  return toMetadata(page.seo, `/${page.slug}`, { fallbackImage: page.heroImage });
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  if (!page) notFound();
  return <PageRenderer page={page} />;
}
