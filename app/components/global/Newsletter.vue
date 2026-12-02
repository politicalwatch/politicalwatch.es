<template>
  <section class="c-newsletter" :class="{ 'c-newsletter--light': light }">
    <div class="c-newsletter__wrapper o-container">
      <div class="c-newslleter__titles">
        <h2 class="c-newsletter__title">
          {{ t("blocks.newsletter.title") }}
        </h2>
        <h3 class="c-newsletter__subtitle">
          {{ t("blocks.newsletter.subtitle") }}
        </h3>
      </div>
      <div class="c-newsletter__signup">
        <form
          action="https://ciecode.us19.list-manage.com/subscribe/post"
          class="c-newsletter__form"
          method="post"
          target="_blank"
        >
          <input type="hidden" name="u" value="47ab67b8539c57ebb22f927b0" />
          <input type="hidden" name="id" value="c933744c08" />
          <input
            type="email"
            name="MERGE0"
            :placeholder="t('blocks.newsletter.placeholder')"
            required
          />
          <button type="submit" class="c-button">
            {{ t("blocks.newsletter.send") }}
          </button>
          <!-- Required, unticked consent (DPO review). Not sent to Mailchimp: no `name`. -->
          <label class="c-newsletter__consent">
            <input type="checkbox" required />
            <span>Declaro haber entendido la información facilitada y consiento el tratamiento que se efectuará de mis datos de carácter personal.</span>
          </label>
        </form>
        <!-- First layer of the privacy policy, DPO text. Kept in Spanish on every locale (legal text). -->
        <p class="c-newsletter__legal">
          <strong>Información básica protección de datos.</strong>
          Fundación Salvador Soler Mundo Justo con G85959666, Av del Cardenal Herrera Oria, 63, 3º Izquierda,
          Fuencarral-El Pardo, 28034 Madrid con teléfono a efectos de notificaciones 917314873 y correo electrónico
          <a href="mailto:info@politicalwatch.es">info@politicalwatch.es</a> como Responsable del Tratamiento, le
          informa que sus datos serán tratados con la finalidad de gestionar la suscripción a nuestra newsletter. En
          cualquier momento podrá ejercer los derechos reconocidos en los artículos 15 a 22 del RGPD, de acceso,
          rectificación, supresión, oposición, portabilidad, limitación, así como a no ser objeto de decisiones
          individuales automatizadas, en su caso, enviando un correo electrónico a
          <a href="mailto:dpo@unmundosalvadorsoler.org">dpo@unmundosalvadorsoler.org</a> o mediante correo postal a
          Av del Cardenal Herrera Oria, 63, 3º Izquierda, Fuencarral-El Pardo, 28034 Madrid. Igualmente podrá ponerse
          en contacto con nuestro DPO en <a href="mailto:dpo@unmundosalvadorsoler.org">dpo@unmundosalvadorsoler.org</a>.
          Puede consultar la información adicional y detallada sobre nuestra Política de Privacidad en
          <NuxtLinkLocale to="/politica-de-privacidad">https://politicalwatch.es/politica-de-privacidad</NuxtLinkLocale>.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { light } = defineProps({
  light: {
    type: Boolean,
    default: false,
  },
});

const { t } = useI18n();
</script>

<style lang="scss" scoped>
.c-newsletter {
  background-color: $primary;
  padding: gap(4) 0;
  margin-top: gap(8);

  @media (min-width: $md) {
    margin-top: gap(16);
    padding: gap(8) 0;
  }

  &__wrapper {
    @media (min-width: $md) {
      display: flex;
      justify-content: space-between;
      // Top-aligned since the consent text made the form column taller
      align-items: flex-start;
      gap: gap(4);
    }
  }

  &__title {
    @include th2;

    & {
      color: $brand;
      background-color: $white;
      margin: 0 0 gap(1) 0;
    }
  }

  &__subtitle {
    @include th2;

    & {
      margin: 0 0 gap(4) 0;
    }

    @media (min-width: $md) {
      margin: 0;
    }
  }

  &__form {
    background: $white;
    display: inline-flex;
    justify-content: space-between;
    flex-wrap: wrap;
    align-items: center;
    padding: gap(2);

    @media (min-width: $md) {
      min-width: 400px;
    }

    input[type="email"] {
      padding: gap(1) 0;
      border: 0;
      appearance: none;
      color: $brand;
      font-weight: bold;
      font-size: rem(16px);
      outline: none;
      flex: 1;

      @media (min-width: $md) {
        font-size: rem(18px);
        padding-left: gap(2);
      }

      &::placeholder {
        color: $brand;
      }
    }
  }

  &__signup {
    @media (min-width: $md) {
      max-width: 520px;
    }
  }

  &__consent {
    flex-basis: 100%;
    display: flex;
    align-items: flex-start;
    gap: gap(1);
    margin-top: gap(2);
    color: $brand;
    font-size: rem(13px);
    line-height: 1.4;
    cursor: pointer;

    @media (min-width: $md) {
      padding-left: gap(2);
    }

    input {
      flex-shrink: 0;
      margin: 2px 0 0;
      accent-color: $primary;
    }
  }

  &__legal {
    margin: gap(2) 0 0;
    color: $white;
    font-size: rem(12px);
    line-height: 1.5;

    a {
      color: inherit;
      text-decoration: underline;
    }
  }

  &--light &__legal {
    color: $brand;
  }

  &--light {
    background-color: $light;
    background-image: linear-gradient(to top, rgba(241, 241, 241, 0), #f1f1f1);
  }

  .c-hero + & {
    margin-top: gap(-10);
    padding-top: gap(10);
    padding-bottom: gap(12);

    @media (min-width: $md) {
      padding-top: gap(16);
      margin-top: gap(-16);
    }
  }
}
</style>
