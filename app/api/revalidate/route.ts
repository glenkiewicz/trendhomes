import { NextRequest, NextResponse, after } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { pingIndexNow } from "../../lib/indexnow";

type StrapiWebhookPayload = {
  event: string;
  model: string;
  entry?: {
    id?: number;
    documentId?: string;
    slug?: string;
    productType?: string;
  };
};

/** Next.js 16 requires a CacheLife profile on revalidateTag. */
const CACHE_PROFILE = "default";

function invalidateTag(tag: string) {
  revalidateTag(tag, CACHE_PROFILE);
}

/** Zdarzenia, przy których publiczna treść faktycznie się zmienia (bez zapisów szkiców). */
const INDEXNOW_EVENTS = new Set(["entry.publish", "entry.unpublish", "entry.delete"]);

export async function POST(req: NextRequest) {
  const secret =
    req.headers.get("x-strapi-secret") ||
    req.headers.get("X-Strapi-Secret") ||
    new URL(req.url).searchParams.get("secret");

  if (!process.env.STRAPI_REVALIDATE_SECRET) {
    return NextResponse.json(
      { ok: false, error: "STRAPI_REVALIDATE_SECRET not configured" },
      { status: 500 }
    );
  }
  if (secret !== process.env.STRAPI_REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false, error: "invalid secret" }, { status: 401 });
  }

  let body: StrapiWebhookPayload;
  try {
    body = (await req.json()) as StrapiWebhookPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }

  const slug = body.entry?.slug;
  const model = body.model;

  // Publiczne strony zmienione tym zdarzeniem — trafiają też do IndexNow.
  const changedPaths: string[] = [];
  const revalidatePage = (path: string) => {
    revalidatePath(path);
    changedPaths.push(path);
  };

  switch (model) {
    case "article":
      invalidateTag("articles");
      revalidatePage("/blog");
      if (slug) {
        invalidateTag(`article:${slug}`);
        revalidatePage(`/blog/${slug}`);
      }
      break;

    case "category":
      invalidateTag("articles");
      revalidatePage("/blog");
      break;

    case "product-system": {
      invalidateTag("products");
      const base = body.entry?.productType === "wooden"
        ? "/produkty/okna-drewniane"
        : "/produkty/okna";
      revalidatePage(base);
      if (slug) {
        invalidateTag(`product:${slug}`);
        revalidatePage(`${base}/${slug}`);
      }
      break;
    }

    case "realization":
      invalidateTag("realizations");
      revalidatePage("/realizacje");
      break;

    case "review":
      invalidateTag("reviews");
      revalidatePage("/opinie");
      revalidatePage("/");
      break;

    case "home-page":
      invalidateTag("home");
      revalidatePage("/");
      break;

    case "global-settings":
    case "navigation":
      invalidateTag("global");
      revalidatePath("/", "layout");
      break;

    case "page":
      if (slug) revalidatePage(`/${slug}`);
      break;

    case "product-category-page":
      if (slug) revalidatePage(`/produkty/${slug}`);
      break;

    default:
      invalidateTag("global");
  }

  revalidatePath("/sitemap.xml");

  if (INDEXNOW_EVENTS.has(body.event)) {
    after(() => pingIndexNow(changedPaths));
  }

  return NextResponse.json({
    ok: true,
    model,
    slug: slug ?? null,
    revalidatedAt: new Date().toISOString(),
  });
}
