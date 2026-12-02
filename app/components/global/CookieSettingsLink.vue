<template>
  <!-- Opens the cookie settings panel. Used from Markdown as :cookie-settings-link[text] -->
  <button type="button" class="c-cookie-settings-link" @click="isModalActive = true">
    <slot />
  </button>
</template>

<script setup lang="ts">
const { isModalActive } = useCookieControl();
</script>
