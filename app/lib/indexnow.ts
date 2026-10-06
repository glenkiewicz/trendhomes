/**
 * IndexNow — powiadamia Bing (a przez niego Copilota / ChatGPT search) i inne
 * wyszukiwarki o zmienionych adresach. Klucz jest publiczny z założenia:
 * leży w public/<klucz>.txt, a wyszukiwarka sprawdza go przed przyjęciem pinga.
 */
const INDEXNOW_KEY = "b0c5121c208a19204502ac4ba6270429";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://trendhomes.pl";

export async function pingIndexNow(paths: string[]): Promise<void> {
  // Tylko produkcja — preview/dev nie powinny zgłaszać adresów produkcyjnych.
  if (process.env.VERCEL_ENV !== "production") return;

  const urlList = [...new Set(paths)].map((p) => new URL(p, SITE_URL).toString());
  if (urlList.length === 0) return;

  try {
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
    });
    if (!res.ok) {
      console.error(`[indexnow] ${res.status} ${await res.text()}`);
    }
  } catch (err) {
    console.error("[indexnow] ping failed", err);
  }
}
