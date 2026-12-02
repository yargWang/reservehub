<template>
  <section class="restaurants">
    <h1 class="restaurants__title">探索餐廳</h1>

    <p class="restaurants__description">尋找適合你的下一間餐廳。</p>
  </section>
</template>

<style scoped lang="scss">
@use '@/assets/styles/abstracts' as a;

.restaurants {
  max-width: var(--container-xl);
  margin-inline: auto;
  padding-block: var(--space-section-gap);
  padding-inline: var(--space-page-padding);

  @include a.respond-to('sm') {
    padding-inline: var(--space-6);
  }

  &__title {
    margin-block-end: var(--space-4);
    color: var(--color-primary);
  }

  &__description {
    color: var(--color-text-secondary);
  }
}
</style>
