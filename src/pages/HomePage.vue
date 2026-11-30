<script setup lang="ts">
import SiteHeader from '../components/layout/SiteHeader.vue'
import SiteFooter from '../components/layout/SiteFooter.vue'
</script>

<template>
  <div class="page">
    <SiteHeader />
    <main class="page-content">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.page-content { min-height: 60vh; }
</style>
