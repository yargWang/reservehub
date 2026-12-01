<script setup lang="ts">
import { watch } from 'vue'
import { RouterView, START_LOCATION, useRouter } from 'vue-router'

const { currentRoute } = useRouter()

function focusMainContent() {
  const main = document.getElementById('main-content')

  main?.focus()
}

watch(
  () => currentRoute.value.meta.title,
  (title) => {
    document.title = title ? `${title} | ReserveHub` : 'ReserveHub | 餐廳預約與營運管理平台'
  },
  { immediate: true },
)

watch(
  currentRoute,
  (to, from) => {
    if (from !== START_LOCATION && to.path !== from.path) {
      focusMainContent()
    }
  },
  { flush: 'post' },
)
</script>

<template>
  <a href="#main-content" class="skip-link" @click.prevent="focusMainContent">跳至主要內容</a>

  <RouterView />
</template>

<style scoped lang="scss">
.skip-link {
  position: fixed;
  z-index: 1000;
  inset-block-start: var(--space-2);
  inset-inline-start: var(--space-2);

  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);

  background-color: var(--color-primary);
  color: var(--color-on-primary);

  font-weight: var(--font-weight-semibold);
  text-decoration: none;

  transform: translateY(calc(-100% - var(--space-4)));

  &:focus {
    outline: var(--border-width-medium) solid var(--color-on-primary);
    outline-offset: calc(-1 * var(--space-1));
    transform: translateY(0);
  }
}
</style>
