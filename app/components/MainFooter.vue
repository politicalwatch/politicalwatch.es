<template>
  <footer class="c-footer">
    <div class="c-footer__wrapper o-container">
      <NuxtLinkLocale to="index" class="c-footer__logo" aria-label="Home">
        <logo viewBox="0 0 256 88" />
      </NuxtLinkLocale>
      <div class="c-footer__address">
        <ul>
          <li>
            <NuxtLinkLocale to="/publicaciones" :aria-label="t(`pages.research.title`)">{{ t('pages.research.title') }}</NuxtLinkLocale>
          </li>
          <li>
            <NuxtLinkLocale to="/transparencia" :aria-label="t(`pages.transparency.title`)">{{ t("pages.transparency.title") }}</NuxtLinkLocale>
          </li>
        </ul>
      </div>
      <div class="c-footer__address">
        <p>
          Avda. Cardenal Herrera Oria <br />
          63, 3º Izda - 28034, Madrid
        </p>
        <p><a href="tel:34917395257">+34 91 739 52 57</a></p>
        <p>
          <a href="mailto:info@politicalwatch.es">info@politicalwatch.es</a>
        </p>
      </div>
      <div class="c-footer__social">
        <a
          href="https://www.linkedin.com/company/politicalwatch"
          target="_blank"
          aria-label="LinkedIn"
          ><linkedin
        /></a>
        <a
          href="https://bsky.app/profile/politicalwatch.es"
          target="_blank"
          aria-label="Bluesky"
          ><bluesky
        /></a>
        <a
          href="https://www.instagram.com/_politicalwatch/"
          target="_blank"
          aria-label="Instagram"
          ><instagram
        /></a>
        <a
          href="https://github.com/politicalwatch/"
          target="_blank"
          aria-label="GitHub"
          ><github
        /></a>
      </div>
    </div>
    <div class="c-footer__copyright o-container">
      <p>
        Political Watch © {{ new Date().getFullYear() }} -
        <a href="/aviso-legal">{{ t("pages.legal.title") }}</a> -
        <a href="/politica-de-privacidad">{{ t("pages.privacy.title") }}</a> -
        <a href="/politica-de-cookies">{{ t("pages.cookies.title") }}</a> -
        <!-- Lets visitors withdraw or give consent after the first choice. -->
        <button type="button" class="c-footer__cookie-settings" @click="isModalActive = true">
          {{ t("blocks.cookies.settings") }}
        </button>
      </p>
      <p>
        {{ t("global.developedBy") }} -
        <a target="_blank" href="http://ungrynerd.com">UNGRYNERD</a>
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import logo from "@/assets/images/logo-footer.svg?component";
import linkedin from "@/assets/images/icon-linkedin.svg?component";
import bluesky from "@/assets/images/icon-bluesky.svg?component";
import instagram from "@/assets/images/icon-instagram.svg?component";
import github from "@/assets/images/icon-github.svg?component";

const { t } = useI18n();
const { isModalActive } = useCookieControl();
</script>
