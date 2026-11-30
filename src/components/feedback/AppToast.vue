<script setup lang="ts">
defineProps<{ message?: string; visible?: boolean }>()
</script>

<template>
  <Transition name="toast">
    <div v-if="visible && message" class="toast" role="status" aria-live="polite">{{ message }}</div>
  </Transition>
</template>

<style scoped>
.toast { position: fixed; z-index: 100; left: 50%; bottom: 28px; transform: translateX(-50%); max-width: calc(100vw - 32px); padding: 12px 18px; border-radius: 999px; background: #292724; color: white; box-shadow: var(--shadow-card); }
.toast-enter-active,.toast-leave-active { transition: opacity .18s, transform .18s; }
.toast-enter-from,.toast-leave-to { opacity: 0; transform: translate(-50%, 8px); }
</style>
