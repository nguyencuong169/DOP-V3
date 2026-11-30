<script setup lang="ts">
defineProps<{ open: boolean; title?: string }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="overlay" @click.self="$emit('close')" @keydown.esc="$emit('close')">
      <section class="dialog" role="dialog" aria-modal="true" :aria-label="title || 'Hộp thoại'">
        <header><h2>{{ title }}</h2><button type="button" aria-label="Đóng" @click="$emit('close')">×</button></header>
        <slot />
      </section>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; z-index: 90; display: grid; place-items: center; padding: 18px; background: rgb(25 22 18 / 48%); }
.dialog { width: min(520px, 100%); max-height: min(85vh, 760px); overflow: auto; padding: 22px; border-radius: 20px; background: white; box-shadow: 0 24px 80px rgb(0 0 0 / 20%); }
header { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
h2 { margin: 0; font-size: 19px; } header button { border: 0; background: transparent; font-size: 26px; }
</style>
