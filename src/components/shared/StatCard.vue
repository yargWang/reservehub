<script setup lang="ts">
import BaseCard from '@/components/base/BaseCard.vue'

defineProps<{
  label: string
  value: number | string
  unit: string
}>()
</script>

<template>
  <BaseCard class="stat-card">
    <dt class="stat-card__label">
      {{ label }}
    </dt>

    <dd class="stat-card__value">
      {{ value }}
      <span class="stat-card__unit">{{ unit }}</span>
    </dd>
  </BaseCard>
</template>

<style scoped lang="scss">
.stat-card {
  min-width: 0;
  padding: var(--space-4);

  &__label,
  &__value {
    overflow-wrap: anywhere;
  }

  &__label,
  &__unit {
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
  }

  &__value {
    margin: var(--space-2) 0 0;
    color: var(--color-text);
    font-size: var(--font-size-3xl);
    font-weight: var(--font-weight-bold);
    line-height: var(--line-height-heading);
    font-variant-numeric: tabular-nums;
  }

  &__unit {
    font-weight: var(--font-weight-normal);
  }
}
</style>
