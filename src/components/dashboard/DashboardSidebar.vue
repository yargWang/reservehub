<script setup lang="ts">
import { LayoutDashboard } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

const emit = defineEmits<{
  'select-link': []
}>()
</script>

<template>
  <nav class="dashboard-sidebar" aria-label="餐廳管理導覽">
    <RouterLink
      class="dashboard-sidebar__link"
      exact-active-class="dashboard-sidebar__link--active"
      :to="{ name: 'dashboard-overview' }"
      @click.left.exact="emit('select-link')"
    >
      <LayoutDashboard :size="20" aria-hidden="true" />
      營運總覽
    </RouterLink>
  </nav>
</template>

<style scoped lang="scss">
.dashboard-sidebar {
  padding: var(--space-page-padding);

  &__link {
    display: flex;
    align-items: center;
    gap: var(--space-icon-gap);
    min-height: var(--space-10);
    padding: var(--space-2) var(--space-3);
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
      background-color: var(--color-primary-light);
      color: var(--color-primary);
      font-weight: var(--font-weight-semibold);
    }
  }
}
</style>
