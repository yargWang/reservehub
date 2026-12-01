<script setup lang="ts">
import { LayoutDashboard } from 'lucide-vue-next'
import { RouterView } from 'vue-router'

import ManagementShell from '@/layouts/ManagementShell.vue'

import type { NavigationItem } from '@/types/navigation'

const navigationItems: readonly NavigationItem[] = [
  {
    id: 'overview',
    label: '營運總覽',
    to: { name: 'dashboard-overview' },
    icon: LayoutDashboard,
  },
]
</script>

<template>
  <ManagementShell
    class="dashboard-layout"
    title="ReserveHub 餐廳管理"
    sidebar-id="dashboard-sidebar"
    navigation-label="餐廳管理導覽"
    :navigation-items="navigationItems"
  >
    <RouterView />
  </ManagementShell>
</template>
