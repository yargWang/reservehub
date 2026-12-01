<script setup lang="ts">
type ReservationStatus = 'pending' | 'confirmed' | 'seated'

interface OverviewReservation {
  id: string
  startsAt: string
  guestName: string
  partySize: number
  status: ReservationStatus
}

const reportDate = '2026-12-01'
const availableTables = 7

const reservations: OverviewReservation[] = [
  {
    id: 'RH-101',
    startsAt: '2026-12-01T11:30',
    guestName: '林小姐',
    partySize: 4,
    status: 'seated',
  },
  {
    id: 'RH-102',
    startsAt: '2026-12-01T12:00',
    guestName: '陳先生',
    partySize: 2,
    status: 'seated',
  },
  {
    id: 'RH-103',
    startsAt: '2026-12-01T18:00',
    guestName: '黃小姐',
    partySize: 6,
    status: 'pending',
  },
  {
    id: 'RH-104',
    startsAt: '2026-12-01T18:30',
    guestName: '許先生',
    partySize: 3,
    status: 'confirmed',
  },
  {
    id: 'RH-105',
    startsAt: '2026-12-02T12:00',
    guestName: '吳小姐',
    partySize: 5,
    status: 'pending',
  },
]

const statusLabels: Record<ReservationStatus, string> = {
  pending: '待確認',
  confirmed: '已確認',
  seated: '已到店',
}

const todayReservations = reservations.filter(
  ({ startsAt }) => startsAt.slice(0, 10) === reportDate,
)
const todayPendingCount = todayReservations.filter(({ status }) => status === 'pending').length
const todayGuestCount = todayReservations
  .filter(({ status }) => status === 'seated')
  .reduce((total, { partySize }) => total + partySize, 0)

const stats = [
  { id: 'reservations', label: '今日預約', value: todayReservations.length, unit: '筆' },
  { id: 'pending', label: '待確認預約', value: todayPendingCount, unit: '筆' },
  { id: 'tables', label: '可用桌位', value: availableTables, unit: '桌' },
  { id: 'guests', label: '今日來客', value: todayGuestCount, unit: '人' },
]

const recentReservations = [...reservations]
  .sort((first, second) => second.startsAt.localeCompare(first.startsAt))
  .slice(0, 5)
</script>

<template>
  <div class="dashboard-overview">
    <div>
      <h1 class="dashboard-overview__title">營運總覽</h1>
      <p class="dashboard-overview__date">
        示範資料 · <time :datetime="reportDate">{{ reportDate }}</time>
      </p>
    </div>

    <dl class="dashboard-overview__stats" aria-label="營運統計">
      <div v-for="stat in stats" :key="stat.id" class="dashboard-overview__stat">
        <dt class="dashboard-overview__label">{{ stat.label }}</dt>
        <dd class="dashboard-overview__value">
          {{ stat.value }}
          <span class="dashboard-overview__unit">{{ stat.unit }}</span>
        </dd>
      </div>
    </dl>

    <div
      class="dashboard-overview__table-region"
      role="region"
      aria-labelledby="dashboard-reservations-caption"
      tabindex="0"
    >
      <table class="dashboard-overview__table">
        <caption id="dashboard-reservations-caption">
          近期預約
        </caption>
        <thead>
          <tr>
            <th scope="col">預約時間</th>
            <th scope="col">訂位人</th>
            <th scope="col">人數</th>
            <th scope="col">狀態</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="reservation in recentReservations" :key="reservation.id">
            <td>
              <time :datetime="reservation.startsAt">
                {{ reservation.startsAt.replace('T', ' ') }}
              </time>
            </td>
            <td>{{ reservation.guestName }}</td>
            <td>{{ reservation.partySize }} 人</td>
            <td>
              <span
                class="dashboard-overview__status"
                :class="`dashboard-overview__status--${reservation.status}`"
              >
                {{ statusLabels[reservation.status] }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '../../assets/styles/abstracts' as a;

.dashboard-overview {
  display: grid;
  gap: var(--space-6);

  &__title {
    margin: 0;
    color: var(--color-text);
    font-size: var(--font-size-h1);
    line-height: var(--line-height-heading);
  }

  &__date {
    margin: var(--space-2) 0 0;
    color: var(--color-text-secondary);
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

    @include a.respond-to('lg') {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  &__stat,
  &__table-region {
    border: var(--border-width-thin) solid var(--color-border);
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
  }

  &__stat {
    padding: var(--space-4);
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

  &__table-region {
    overflow-x: auto;

    &:focus-visible {
      outline: var(--border-width-medium) solid var(--color-focus);
      outline-offset: var(--space-1);
    }
  }

  &__table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--font-size-sm);

    caption {
      padding: var(--space-4);
      color: var(--color-text);
      font-size: var(--font-size-h2);
      font-weight: var(--font-weight-semibold);
      text-align: start;
    }

    th,
    td {
      padding: var(--space-3) var(--space-4);
      border-top: var(--border-width-thin) solid var(--color-border);
      text-align: start;
      white-space: nowrap;
    }

    th {
      background-color: var(--color-surface-muted);
    }
  }

  &__status {
    display: inline-block;
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-full);

    &--pending {
      color: var(--color-warning);
      background-color: var(--color-warning-light);
    }

    &--confirmed {
      color: var(--color-info);
      background-color: var(--color-info-light);
    }

    &--seated {
      color: var(--color-success);
      background-color: var(--color-success-light);
    }
  }
}
</style>
