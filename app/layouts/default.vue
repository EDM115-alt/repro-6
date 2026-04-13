<template>
  <div>
    <NuxtRouteAnnouncer />
    <main>
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
defineOgImage("OgImageNuxtSeoTakumi", {
  title: "Default Title",
  description: "Default description for the OG image. Hello !",
})
</script>
