<script setup lang="ts">
defineProps<{ label: string; icon: string; active?: boolean }>()
defineEmits<{ select: [] }>()
</script>
<template>
  <button class="category-tile" :class="{ active }" type="button" @click="$emit('select')">
    <span class="category-icon" aria-hidden="true">{{ icon }}</span><span class="category-label">{{ label }}</span>
  </button>
</template>
<style scoped>
.category-tile{display:flex;min-width:104px;flex-direction:column;align-items:center;justify-content:center;gap:9px;padding:15px 12px;border:1px solid var(--border-hairline);border-radius:16px;background:var(--bg-surface);color:var(--text-main);font-weight:700}
.category-tile.active{border-color:var(--primary);background:var(--primary-soft);color:var(--primary)}
.category-icon{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:var(--bg-surface-soft);font-size:22px}
.category-label{font-size:12px;text-align:center}
</style>
