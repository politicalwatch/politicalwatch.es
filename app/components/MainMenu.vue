<template>
  <nav class="c-menu" :class="{ 'is-active': active }">
    <ul class="c-menu__list">
      <li class="c-menu__item">
        <NuxtLinkLocale to="/quienes-somos" class="c-footer__menu--item" aria-label="Quiénes somos">
        {{ t('pages.about.title') }}
        </NuxtLinkLocale>
      </li>
      <li class="c-menu__item">
        <NuxtLinkLocale to="/que-hacemos">
          {{ t("pages.what.title") }}
        </NuxtLinkLocale>
      </li>
      <li class="c-menu__item">
        <NuxtLinkLocale to="/blog">
          {{ t("pages.blog.title") }}
        </NuxtLinkLocale>
      </li>
      <li
        v-for="l in availableLocales"
        :key="l.code"
        class="c-menu__item c-menu__item--lang"
      >
        <NuxtLink :to="switchLocalePath(l.code)" @click="localeCookie = l.code">
          <icon-lang /> {{ l.code }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { computed } from "vue";
import iconLang from "@/assets/images/icon-lang.svg?component";

const { active } = defineProps({
  active: Boolean,
});

const { t, locale, locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();

// Remembers a language the user picked, so "/" doesn't redirect them by browser
// language again (see middleware/locale-redirect.global.ts). Only written on this
// explicit choice, which keeps it a technical cookie.
const localeCookie = useCookie("i18n_redirected", {
  maxAge: 60 * 60 * 24 * 365,
  sameSite: "lax",
});

const availableLocales = computed(() =>
  locales.value.filter((l) => l.code !== locale.value)
);
</script>
