<script setup lang="ts">
import { LayoutDashboard } from 'lucide-vue-next'
import { RouterView } from 'vue-router'

import ManagementShell from '@/layouts/ManagementShell.vue'

import type { NavigationItem } from '@/types/navigation'

const navigationItems: readonly NavigationItem[] = [
  {
    id: 'overview',
    label: '平台總覽',
    to: { name: 'admin-overview' },
    icon: LayoutDashboard,
  },
]
</script>

<template>
  <ManagementShell
    class="admin-layout"
    title="ReserveHub 平台管理"
    sidebar-id="admin-sidebar"
    navigation-label="平台管理導覽"
    :navigation-items="navigationItems"
  >
    <RouterView />
  </ManagementShell>
</template>
