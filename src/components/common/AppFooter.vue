<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <p class="app-footer__copyright">© {{ currentYear }} ReserveHub</p>
  </footer>
</template>

<style scoped lang="scss">
.app-footer {
  padding: var(--space-6) var(--space-page-padding);

  background-color: var(--color-primary);
  color: var(--color-on-primary);

  text-align: center;

  &__copyright {
    font-size: var(--font-size-sm);
    line-height: var(--line-height-normal);
  }
}
</style>
