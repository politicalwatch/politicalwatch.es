<template>
  <div>
    <Html :lang="head.htmlAttrs.lang" :dir="head.htmlAttrs.dir">
      <Body>
        <MainHeader />
        <slot />
        <Newsletter />
        <MainFooter />
        <CookieControl :locale="locale">
          <!-- Replaces the module's banner text to say whose cookies they are and link the policy (DPO review) -->
          <template #bar>
            <h2>{{ t("blocks.cookies.bannerTitle") }}</h2>
            <p>
              {{ t("blocks.cookies.bannerDescription") }}
              <NuxtLinkLocale to="/politica-de-cookies">{{ t("pages.cookies.title") }}</NuxtLinkLocale>.
            </p>
          </template>
        </CookieControl>
      </Body>
    </Html>
  </div>
</template>

<script setup>
const route = useRoute();
const { t, locale } = useI18n();
const head = useLocaleHead({
  dir: true,
  seo: true,
  key: "id",
});
</script>
