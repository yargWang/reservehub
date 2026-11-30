<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <RouterLink :to="{ name: 'home' }" class="app-header__brand"> ReserveHub </RouterLink>

      <nav class="app-header__nav" aria-label="主要導覽">
        <RouterLink :to="{ name: 'home' }" class="app-header__link"> 首頁 </RouterLink>

        <RouterLink :to="{ name: 'restaurants' }" class="app-header__link"> 探索餐廳 </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped lang="scss">
@use '@/assets/styles/abstracts' as a;

.app-header {
  background-color: var(--color-surface);
  border-bottom: var(--border-width-thin) solid var(--color-border);

  &__inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-4);

    max-width: var(--container-xl);
    margin-inline: auto;
    padding: var(--space-4) var(--space-page-padding);

    @include a.respond-to('sm') {
      flex-direction: row;
      justify-content: space-between;
      flex-wrap: wrap;
      padding-inline: var(--space-6);
    }
  }

  &__brand {
    color: var(--color-primary);
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-bold);
    line-height: var(--line-height-heading);
    text-decoration: none;

    &:hover {
      color: var(--color-primary-hover);
    }
  }

  &__nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: var(--space-6);
  }

  &__link {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
    padding-block: var(--space-2);

    color: var(--color-text-secondary);
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    text-decoration: none;

    @media (prefers-reduced-motion: no-preference) {
      transition: color 180ms ease;
    }

    &:hover {
      color: var(--color-primary-hover);
      text-decoration: underline;
      text-underline-offset: var(--space-1);
    }

    &.router-link-exact-active {
      color: var(--color-primary);
      text-decoration: underline;
      text-underline-offset: var(--space-1);
    }
  }
}
</style>
