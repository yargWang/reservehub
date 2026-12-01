<script setup lang="ts">
interface OverviewStat {
  id: string
  label: string
  value: number
  unit: string
}

const reportDate = '2026-12-01'

const stats: OverviewStat[] = [
  {
    id: 'restaurants',
    label: '合作餐廳',
    value: 24,
    unit: '間',
  },
  {
    id: 'members',
    label: '平台會員',
    value: 1280,
    unit: '人',
  },
  {
    id: 'reservations',
    label: '今日平台預約',
    value: 86,
    unit: '筆',
  },
  {
    id: 'pending-restaurants',
    label: '待審核餐廳',
    value: 3,
    unit: '間',
  },
]

const numberFormatter = new Intl.NumberFormat('zh-TW')
</script>

<template>
  <div class="admin-overview">
    <div class="admin-overview__intro">
      <h1 class="admin-overview__title">平台總覽</h1>

      <p class="admin-overview__description">掌握 ReserveHub 整體營運狀況。</p>

      <p class="admin-overview__date">
        示範資料 · <time :datetime="reportDate">{{ reportDate }}</time>
      </p>
    </div>

    <dl class="admin-overview__stats" aria-label="平台營運統計">
      <div v-for="stat in stats" :key="stat.id" class="admin-overview__stat">
        <dt class="admin-overview__label">
          {{ stat.label }}
        </dt>

        <dd class="admin-overview__value">
          {{ numberFormatter.format(stat.value) }}
          <span class="admin-overview__unit">
            {{ stat.unit }}
          </span>
        </dd>
      </div>
    </dl>
  </div>
</template>

<style scoped lang="scss">
@use '../../assets/styles/abstracts' as a;

.admin-overview {
  display: grid;
  gap: var(--space-6);

  &__intro {
    display: grid;
    gap: var(--space-2);
  }

  &__title {
    color: var(--color-text);
    font-size: var(--font-size-h1);
    line-height: var(--line-height-heading);
  }

  &__description,
  &__date {
    color: var(--color-text-secondary);
  }

  &__date {
    font-size: var(--font-size-sm);
  }

  &__stats {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-card-gap);
    margin: 0;

    @include a.respond-to('sm') {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include a.respond-to('xl') {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  &__stat {
    min-width: 0;
    padding: var(--space-4);
    border: var(--border-width-thin) solid var(--color-border);
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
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
