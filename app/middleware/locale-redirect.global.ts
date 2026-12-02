// Sends visitors landing on "/" to the English home when their browser prefers English.
//
// Replaces @nuxtjs/i18n's `detectBrowserLanguage`, which stores the detected language
// in a cookie. Per the DPO review, a preference cookie decided by the site (not the user)
// needs consent, so detection here stores nothing: the `i18n_redirected` cookie is only
// written when the user picks a language in the menu (see MainMenu.vue), which makes it
// a technical cookie.
const LOCALE_COOKIE = "i18n_redirected";

const SUPPORTED = ["es", "en"] as const;
const FALLBACK = "es";

export default defineNuxtRouteMiddleware((to) => {
  if (to.path !== "/") return;

  const nuxtApp = useNuxtApp();
  // Only on the first page load: on the server for SSR, or on hydration if it wasn't
  // server-rendered. Client-side navigation to "/" is always a deliberate click.
  if (import.meta.client && !(nuxtApp.isHydrating && !nuxtApp.payload.serverRendered)) return;

  // "/" answers differently per browser language and saved choice: tell CDNs and
  // proxies not to serve one visitor's cached response (redirect or page) to another.
  if (import.meta.server) {
    const vary = useResponseHeader("Vary");
    vary.value = [vary.value, "Accept-Language, Cookie"].filter(Boolean).join(", ");
  }

  const chosen = useCookie(LOCALE_COOKIE).value;
  const locale = chosen && SUPPORTED.includes(chosen as never)
    ? chosen
    : preferredLocale(
        import.meta.server
          ? useRequestHeaders(["accept-language"])["accept-language"] ?? ""
          : navigator.languages.join(","),
      );

  if (locale !== FALLBACK) return navigateTo(`/${locale}`, { redirectCode: 302 });
});

// First supported language in an Accept-Language list, honouring q-values.
function preferredLocale(header: string): string {
  const ranked = header
    .split(",")
    .map((part, index) => {
      const [tag = "", ...params] = part.trim().toLowerCase().split(";");
      const q = Number(params.find((p) => p.trim().startsWith("q="))?.split("=")[1] ?? 1);
      return { lang: tag.split("-")[0], q: Number.isNaN(q) ? 0 : q, index };
    })
    .filter((entry) => entry.lang && entry.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  return ranked.find((entry) => SUPPORTED.includes(entry.lang as never))?.lang ?? FALLBACK;
}
