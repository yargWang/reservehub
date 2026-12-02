<script setup lang="ts">
import { RouterLink } from 'vue-router'

import type { NavigationItem } from '@/types/navigation'

defineProps<{
  label: string
  items: readonly NavigationItem[]
}>()

const emit = defineEmits<{
  'select-link': []
}>()
</script>

<template>
  <nav class="management-sidebar" :aria-label="label">
    <RouterLink
      v-for="item in items"
      :key="item.id"
      class="management-sidebar__link"
      exact-active-class="management-sidebar__link--active"
      :to="item.to"
      @click.left.exact="emit('select-link')"
    >
      <component :is="item.icon" :size="20" aria-hidden="true" />
      {{ item.label }}
    </RouterLink>
  </nav>
</template>

<style scoped lang="scss">
.management-sidebar {
  padding: var(--space-page-padding);

  &__link {
    display: flex;
    align-items: center;
    gap: var(--space-icon-gap);
    min-height: var(--space-10);
    padding: var(--space-2) var(--space-3);
    border-inline-start: var(--border-width-medium) solid transparent;
    border-radius: var(--radius-md);
    color: var(--color-text-secondary);
    text-decoration: none;

    &:hover {
      background-color: var(--color-surface-muted);
    }

    &:focus-visible {
      outline: var(--border-width-medium) solid var(--color-focus);
      outline-offset: var(--space-1);
    }

    &--active {
      border-inline-start-color: var(--color-primary);
      background-color: var(--color-primary-light);
      color: var(--color-primary);
      font-weight: var(--font-weight-semibold);
    }
  }
}
</style>
