<template>
  <div class="base-card">
    <slot />
  </div>
</template>

<style scoped lang="scss">
.base-card {
  border: var(--border-width-thin) solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: var(--color-surface);
}
</style>
