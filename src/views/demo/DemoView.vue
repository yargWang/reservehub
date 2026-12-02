<script setup lang="ts">
import { ArrowUpRight, Building2, LayoutDashboard, Utensils } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

import BaseCard from '@/components/base/BaseCard.vue'

const areas = [
  {
    route: 'home',
    title: '顧客前台',
    description: '從首頁進入探索餐廳頁，體驗顧客端的版面與導覽。',
    icon: Utensils,
  },
  {
    route: 'dashboard-overview',
    title: '餐廳營運後台',
    description: '查看單一餐廳的模擬營運指標與近期預約表格。',
    icon: LayoutDashboard,
  },
  {
    route: 'admin-overview',
    title: '平台管理後台',
    description: '查看平台層級的模擬餐廳、會員與預約統計。',
    icon: Building2,
  },
]
</script>

<template>
  <div class="demo">
    <main id="main-content" class="demo__main" tabindex="-1">
      <header class="demo__hero">
        <p class="demo__notice">Development Preview · Mock Data</p>
        <h1>ReserveHub</h1>
        <p class="demo__intro">
          餐廳預約與營運管理平台的前端作品。從三個應用區域體驗各自的導覽、版面與資訊呈現。
        </p>
        <p class="demo__scope">目前提供靜態探索頁和模擬總覽。搜尋、預約交易及登入授權尚待實作。</p>
      </header>

      <nav aria-labelledby="demo-areas">
        <h2 id="demo-areas">探索應用區域</h2>
        <ul class="demo__areas" role="list">
          <li v-for="area in areas" :key="area.route">
            <BaseCard class="demo__card">
              <component :is="area.icon" class="demo__icon" aria-hidden="true" />
              <h3>
                <RouterLink :to="{ name: area.route }" class="demo__link">
                  {{ area.title }}
                  <ArrowUpRight :size="16" aria-hidden="true" />
                </RouterLink>
              </h3>
              <p>{{ area.description }}</p>
            </BaseCard>
          </li>
        </ul>
      </nav>

      <section class="demo__engineering" aria-labelledby="demo-engineering">
        <h2 id="demo-engineering">工程實作</h2>
        <ul>
          <li>三個獨立路由區域，管理區與展示入口以動態匯入按需載入。</li>
          <li>鍵盤跳轉連結、SPA 焦點管理、管理側欄的 Escape 操作與焦點回復。</li>
          <li>以 Vitest 驗證路由、焦點及預約表格語意。</li>
        </ul>
        <p>Vue 3 · TypeScript · Vite · Vue Router · SCSS · Vitest</p>
        <a class="demo__link" href="https://github.com/yargWang/reservehub">
          GitHub Repository <ArrowUpRight :size="16" aria-hidden="true" />
        </a>
      </section>
    </main>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/styles/abstracts' as a;

.demo {
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--color-background);

  &__main {
    max-width: var(--container-xl);
    margin-inline: auto;
    padding: var(--space-6) var(--space-page-padding);
    display: grid;
    gap: var(--space-8);
  }

  &__hero,
  &__engineering {
    display: grid;
    gap: var(--space-3);
  }

  &__hero {
    padding: clamp(var(--space-5), 5vw, var(--space-10));
    border-radius: var(--radius-lg);
    background: var(--color-primary-light);
    color: var(--color-text);

    h1 {
      color: var(--color-primary);
      font-size: clamp(var(--font-size-3xl), 7vw, var(--font-size-5xl));
    }
  }

  &__notice,
  &__intro {
    font-weight: var(--font-weight-semibold);
  }

  &__scope,
  &__card p {
    color: var(--color-text-secondary);
  }

  &__areas {
    display: grid;
    gap: var(--space-4);
    margin-block-start: var(--space-4);

    @include a.respond-to('md') {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  &__card {
    display: grid;
    align-content: start;
    gap: var(--space-3);
    height: 100%;
    padding: var(--space-5);
  }

  &__icon {
    color: var(--color-primary);
  }

  &__link {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    width: fit-content;
    min-height: var(--space-10);
    color: var(--color-primary);
    font-weight: var(--font-weight-semibold);

    svg {
      flex: none;
    }
  }

  &__engineering ul {
    margin: 0;
    padding-inline-start: var(--space-6);
  }
}
</style>
