<script setup lang="ts">
import { ArrowLeft, Menu } from 'lucide-vue-next'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

defineProps<{
  title: string
  sidebarId: string
  isSidebarOpen: boolean
}>()

const emit = defineEmits<{
  'toggle-sidebar': []
}>()

const sidebarToggle = ref<HTMLButtonElement | null>(null)

function focusSidebarToggle() {
  const button = sidebarToggle.value

  if (button && button.getClientRects().length > 0) {
    button.focus()
  }
}

defineExpose({ focusSidebarToggle })
</script>

<template>
  <header class="management-header">
    <p class="management-header__title">{{ title }}</p>

    <div class="management-header__actions">
      <RouterLink class="management-header__link" :to="{ name: 'home' }">
        <ArrowLeft :size="18" aria-hidden="true" />
        返回前台
      </RouterLink>

      <button
        ref="sidebarToggle"
        type="button"
        class="management-header__toggle"
        :aria-controls="sidebarId"
        :aria-expanded="isSidebarOpen"
        @click="emit('toggle-sidebar')"
      >
        <Menu :size="18" aria-hidden="true" />
        管理導覽
      </button>
    </div>
  </header>
</template>

<style scoped lang="scss">
@use '@/assets/styles/abstracts' as a;

.management-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2) var(--space-4);
  padding: var(--space-3) var(--space-page-padding);
  border-bottom: var(--border-width-thin) solid var(--color-border);
  background-color: var(--color-surface);

  &__title {
    margin: 0;
    color: var(--color-text);
    font-weight: var(--font-weight-bold);
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-inline-gap);
  }

  &__link,
  &__toggle {
    display: inline-flex;
    align-items: center;
    gap: var(--space-icon-gap);
    min-height: var(--space-10);
    padding-inline: var(--space-2);
    color: var(--color-primary);

    &:focus-visible {
      outline: var(--border-width-medium) solid var(--color-focus);
      outline-offset: var(--space-1);
    }
  }

  &__link {
    text-decoration: underline;

    &:hover {
      color: var(--color-primary-hover);
    }
  }

  &__toggle {
    border: var(--border-width-thin) solid var(--color-border-strong);
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    font: inherit;
    cursor: pointer;

    &:hover {
      background-color: var(--color-surface-muted);
    }

    @include a.respond-to('lg') {
      display: none;
    }
  }
}
</style>
