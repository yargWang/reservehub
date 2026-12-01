<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'

import DashboardHeader from '../components/dashboard/DashboardHeader.vue'
import DashboardSidebar from '../components/dashboard/DashboardSidebar.vue'

const sidebarId = 'dashboard-sidebar'
const isSidebarOpen = ref(false)
const header = ref<InstanceType<typeof DashboardHeader> | null>(null)

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}

function closeSidebar() {
  if (!isSidebarOpen.value) return

  isSidebarOpen.value = false
  header.value?.focusSidebarToggle()
}
</script>

<template>
  <div class="dashboard-layout" @keydown.esc="closeSidebar">
    <DashboardHeader
      ref="header"
      :sidebar-id="sidebarId"
      :is-sidebar-open="isSidebarOpen"
      @toggle-sidebar="toggleSidebar"
    />

    <div class="dashboard-layout__body">
      <div
        :id="sidebarId"
        class="dashboard-layout__sidebar"
        :class="{ 'dashboard-layout__sidebar--open': isSidebarOpen }"
      >
        <DashboardSidebar @select-link="closeSidebar" />
      </div>

      <main class="dashboard-layout__main">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '../assets/styles/abstracts' as a;

.dashboard-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
  background-color: var(--color-background);

  &__body {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    flex: 1;

    @include a.respond-to('lg') {
      grid-template-columns: 15rem minmax(0, 1fr);
      align-content: stretch;
    }
  }

  &__sidebar {
    display: none;
    min-width: 0;
    border-bottom: var(--border-width-thin) solid var(--color-border);
    background-color: var(--color-surface);

    &--open {
      display: block;
    }

    @include a.respond-to('lg') {
      display: block;
      border-bottom: 0;
      border-inline-end: var(--border-width-thin) solid var(--color-border);
    }
  }

  &__main {
    min-width: 0;
    padding: var(--space-page-padding);

    @include a.respond-to('lg') {
      padding: var(--space-8);
    }
  }
}
</style>
