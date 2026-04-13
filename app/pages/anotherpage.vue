<template>
  <div
    style="display: flex; justify-content: center; align-items: center; position: relative; padding: 60px 60px; background-color: white; color: #111827; flex-direction: column;"
  >
    <h1>Another page</h1><br />
    <p>See ?</p><br />
    <p>Go back to <NuxtLink to="/">home</NuxtLink></p>
  </div>
</template>

<script setup lang="ts">
defineOgImage("OgImageNuxtSeoTakumi", {
  title: "Another page",
  description: "This is another page. The OG image should change in the <head>.",
})
</script>
