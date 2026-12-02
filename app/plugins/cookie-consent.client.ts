/**
 * Ties the cookie-control "analytics" category to its scripts (Google Analytics, Metricool).
 * Same approach as vinculante.ai: nothing is requested until the visitor
 * accepts, and Google Analytics only gets analytics storage (ads stay denied).
 */
export default defineNuxtPlugin(() => {
  const { gtagId, metricoolHash } = useRuntimeConfig().public as {
    gtagId: string;
    metricoolHash: string;
  };
  const { cookiesEnabledIds, isConsentGiven } = useCookieControl();

  // `cookiesEnabledIds` is read raw from the `ncc_e` cookie, while `isConsentGiven`
  // is only true if the stored consent matches the current cookie list. After the
  // list changes (or with a stale cookie) the banner is back but `ncc_e` may still
  // list the id, so both are required.
  const consented = computed(
    () => isConsentGiven.value === true && (cookiesEnabledIds.value?.includes("analytics") ?? false),
  );

  if (gtagId) {
    const { proxy } = useScriptGoogleAnalytics({
      id: gtagId,
      // Only reached after consent, so analytics can start as granted.
      defaultConsent: {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      },
      scriptOptions: {
        trigger: useScriptTriggerConsent({ consent: consented }),
      },
    });

    watch(consented, (value, previous) => {
      if (!previous || value) return;
      proxy.gtag("consent", "update", { analytics_storage: "denied" });
      removeAnalyticsCookies();
    });
  }

  if (metricoolHash) {
    useScript<{ beTracker: { t: (options: { hash: string }) => void } }>(
      {
        src: "https://tracker.metricool.com/resources/be.js",
        key: "metricool",
        // Metricool sends no CORS headers, so the @nuxt/scripts default
        // (`crossorigin="anonymous"`) makes the browser refuse to run it.
        crossorigin: false,
      },
      {
        trigger: useScriptTriggerConsent({ consent: consented }),
        use: () => ({ beTracker: (window as any).beTracker }),
      },
    ).onLoaded(({ beTracker }) => {
      beTracker.t({ hash: metricoolHash });
    });
    // Metricool has no consent API: on withdrawal it stops on the next page load,
    // since the script is no longer requested.
  }
});

// cookie-control deletes `targetCookieIds` only on the current host, but GA
// writes them on the registrable domain (`.politicalwatch.es`), so clear every level.
function removeAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0]!.trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const labels = location.hostname.split(".");
  const domains = labels.map((_, index) => labels.slice(index).join("."));

  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
  }
}
