import svgLoader from "vite-svg-loader";

// GA4 measurement ID. Read at build time too: the cookie-control config below
// needs it to name the `_ga_<id>` cookie.
const gtagId = process.env.NUXT_PUBLIC_GTAG_ID ?? "";

// Public site URL (no trailing slash).
const siteUrl = (process.env.NUXT_PUBLIC_BASE_URL || "https://politicalwatch.es").replace(/\/$/, "");

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: true },
  compatibilityDate: "2024-07-05",
  runtimeConfig: {
    public: {
      baseURL: siteUrl,
      // Google Analytics 4 measurement ID (`G-...`). Loaded only after consent.
      gtagId,
      // Metricool tracker hash. Loaded only after consent.
      metricoolHash: "3e00c5603bf5327a918a3b01e7a0596f",
    },
  },
  routeRules: {
    "/covid-19": {
      redirect: { to: "/blog/un-ano-covidwatch", statusCode: 301 },
    },
    "/investigaciones": { redirect: { to: "/publicaciones", statusCode: 301 } },
    "/investigaciones/**": { redirect: { to: "/publicaciones/**", statusCode: 301 } },
    "/es/investigaciones": { redirect: { to: "/es/publicaciones", statusCode: 301 } },
    "/es/investigaciones/**": { redirect: { to: "/es/publicaciones/**", statusCode: 301 } },
    "/en/investigaciones": { redirect: { to: "/en/publicaciones", statusCode: 301 } },
    "/en/investigaciones/**": { redirect: { to: "/en/publicaciones/**", statusCode: 301 } },
  },
  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      // Title template, canonical, og:url, og:site_name, og:locale and og/twitter
      // title+description come from @nuxtjs/seo (site config below).
      meta: [
        {
          name: "keywords",
          content:
            "transparencia, rendición de cuentas, desarrollo sostenible, innovación social, política, coherencia de políticas, agenda 2030, ods, empresa y derechos humanos",
        },
        // Default social card; pages with their own image override og:image.
        { property: "og:image", content: `${siteUrl}/politicalwatch.jpg` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "Political Watch" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      // apple-touch-icon.png in public/ is picked up by @nuxtjs/seo
      link: [{ rel: "icon", type: "image/png", href: "/favicon.png" }],
    },
  },
  modules: ["@nuxt/content", "@nuxtjs/i18n", "@nuxt/fonts", "@nuxtjs/seo", "@nuxt/image", "@nuxt/scripts", "@dargmuesli/nuxt-cookie-control"],
  vite: {
    plugins: [svgLoader()],
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ["import"],
          additionalData: `
            @use "sass:color";
            @import "~/assets/css/01-settings/_settings.animations.scss";
            @import "~/assets/css/01-settings/_settings.breakpoints.scss";
            @import "~/assets/css/01-settings/_settings.colors.scss";
            @import "~/assets/css/01-settings/_settings.spacing.scss";
            @import "~/assets/css/01-settings/_settings.typography.scss";
            @import "~/assets/css/02-tools/_tools.animations.scss";
            @import "~/assets/css/02-tools/_tools.hidden.scss";
            @import "~/assets/css/02-tools/_tools.layout.scss";
            @import "~/assets/css/02-tools/_tools.on-event.scss";
            @import "~/assets/css/02-tools/_tools.spacing.scss";
            @import "~/assets/css/02-tools/_tools.text.scss";
          `,
        },
      },
    },
  },
  image: {
    quality: 70,
    format: ["webp", "jpeg", "jpg", "png"],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
      "2xl": 1536,
    },
  },
  // Content v3 configuration is now in content.config.ts
  i18n: {
    locales: [
      {
        code: "en",
        language: "en",
        name: "English",
        file: "en.js",
      },
      {
        code: "es",
        language: "es",
        name: "Español",
        isCatchallLocale: true,
        file: "es.js",
      },
    ],
    strategy: 'prefix_and_default',
    defaultLocale: "es",
    // Browser-language redirect lives in middleware/locale-redirect.global.ts, so the
    // language cookie is only set when the user picks a language (DPO review).
    detectBrowserLanguage: false,
    baseUrl: siteUrl,
    skipSettingLocaleOnNavigate: true,
  },
  fonts: {
    families: [
      { name: "Roboto", provider: "google", weights: ["300 900"], styles: ["normal", "italic"] },
      { name: "Montserrat", provider: "google", weights: ["300 900"], styles: ["normal", "italic"] },
      { name: "DM Serif Display", provider: "google", weights: [400], styles: ["normal", "italic"] },
    ],
  },
  // Same setup as vinculante.ai (AEPD tweaks included).
  cookieControl: {
    locales: ["es", "en"],
    // 6-month consent expiry (AEPD guidance) instead of the 1-year default
    cookieExpiryOffsetMs: 1000 * 60 * 60 * 24 * 180,
    barPosition: "bottom-left",
    // Floating cookie button (shown once a choice is made) to reopen the panel from any
    // page, as the DPO recommends. The footer "Configurar cookies" link stays too.
    isControlButtonEnabled: true,
    controlButtonPosition: "bottom-left",
    // The panel's "Rechazar todo" otherwise stores no decision, so the banner
    // comes back on the next visit. This makes it save the rejection like the banner's "Rechazar".
    declineAllAcceptsNecessary: true,
    // Banner text: i18n `blocks.cookies.banner*`, rendered through the #bar slot in layouts/default.vue
    localeTexts: {
      es: {
        // The DPO asks for "Aceptar" / "Rechazar" / "Configurar" (v10 default: "Aceptar necesarias")
        acceptNecessary: "Rechazar",
        declineAll: "Rechazar todo",
        modalTitle: "Configuración de cookies",
        buttonCookies: "Configurar cookies",
      },
      en: {
        acceptNecessary: "Reject",
        declineAll: "Reject all",
        manageCookies: "Settings",
        modalTitle: "Cookie settings",
        buttonCookies: "Cookie settings",
      },
    },
    // Site palette (see assets/css/01-settings/_settings.colors.scss)
    colors: {
      barBackground: "#fff",
      barTextColor: "#172844",
      barButtonBackground: "#e50047",
      barButtonColor: "#fff",
      barButtonHoverBackground: "#172844",
      barButtonHoverColor: "#fff",
      modalBackground: "#fff",
      modalTextColor: "#172844",
      modalButtonBackground: "#e50047",
      modalButtonColor: "#fff",
      modalButtonHoverBackground: "#172844",
      modalButtonHoverColor: "#fff",
      modalOverlay: "#172844",
      modalOverlayOpacity: 0.6,
      modalUnsavedColor: "#fff",
      checkboxActiveBackground: "#e50047",
      checkboxActiveCircleBackground: "#fff",
      checkboxInactiveBackground: "#bababa",
      checkboxInactiveCircleBackground: "#fff",
      checkboxDisabledBackground: "#eaeaea",
      checkboxDisabledCircleBackground: "#fff",
      focusRingColor: "#e50047",
      controlButtonBackground: "#fff",
      controlButtonIconColor: "#172844",
      controlButtonHoverBackground: "#e50047",
      controlButtonIconHoverColor: "#fff",
    },
    // One entry per category (not per cookie), so new cookies or services only extend
    // a category's `targetCookieIds`. Plugin ids: app/plugins/cookie-consent.client.ts.
    // Add an "advertising" category only when the site actually uses advertising cookies.
    cookies: {
      necessary: [
        {
          id: "functional",
          name: { es: "Funcionales", en: "Functional" },
          description: {
            es: "Necesarias para que el sitio funcione: guardan tu elección de cookies y el idioma. Siempre activas.",
            en: "Needed for the site to work: they store your cookie choice and language. Always on.",
          },
          links: { "/politica-de-cookies": { es: "Política de cookies", en: "Cookies policy" } },
          targetCookieIds: ["ncc_c", "ncc_e", "i18n_redirected"],
        },
      ],
      optional: [
        {
          id: "analytics",
          name: { es: "Analíticas", en: "Analytics" },
          description: {
            es: "Nos ayudan a medir las visitas y el alcance de nuestros contenidos. Servicios: Google Analytics y Metricool.",
            en: "They help us measure visits and the reach of our content. Services: Google Analytics and Metricool.",
          },
          links: { "/politica-de-cookies": { es: "Política de cookies", en: "Cookies policy" } },
          targetCookieIds: ["_ga", ...(gtagId ? [`_ga_${gtagId.replace(/^G-/, "")}`] : [])],
        },
      ],
    },
  },
  css: ["~/assets/css/main.scss"],
  // @nuxtjs/seo: shared site identity for sitemap, robots, schema.org and meta defaults
  site: {
    url: siteUrl,
    name: "Political Watch",
  },
  ogImage: {
    // Static social card: public/politicalwatch.jpg
    enabled: false,
  },
  schemaOrg: {
    identity: {
      type: "Organization",
      name: "Political Watch",
      url: siteUrl,
      logo: `${siteUrl}/apple-touch-icon.png`,
    },
  },
});