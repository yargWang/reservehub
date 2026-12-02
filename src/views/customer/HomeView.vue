<template>
  <section class="home">
    <h1 class="home__title">ReserveHub</h1>

    <p class="home__description">找到理想餐廳，預約美好時光。</p>
  </section>
</template>

<style scoped lang="scss">
@use '@/assets/styles/abstracts' as a;

.home {
  max-width: var(--container-xl);
  margin-inline: auto;
  padding-block: var(--space-12);
  padding-inline: var(--space-page-padding);

  text-align: center;

  @include a.respond-to('md') {
    padding-block: var(--space-16);
    padding-inline: var(--space-6);
  }

  &__title {
    color: var(--color-primary);
    font-size: var(--font-size-display);
    line-height: var(--line-height-tight);

    @include a.respond-to('md') {
      font-size: var(--font-size-5xl);
    }
  }

  &__description {
    margin-block-start: var(--space-4);

    color: var(--color-text-secondary);
    font-size: var(--font-size-base);
  }
}
</style>
