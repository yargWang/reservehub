<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'

import AdminHeader from '../components/admin/AdminHeader.vue'
import AdminSidebar from '../components/admin/AdminSidebar.vue'

const sidebarId = 'admin-sidebar'
const isSidebarOpen = ref(false)
const header = ref<InstanceType<typeof AdminHeader> | null>(null)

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
  <div class="admin-layout" @keydown.esc="closeSidebar">
    <AdminHeader
      ref="header"
      :sidebar-id="sidebarId"
      :is-sidebar-open="isSidebarOpen"
      @toggle-sidebar="toggleSidebar"
    />

    <div class="admin-layout__body">
      <div
        :id="sidebarId"
        class="admin-layout__sidebar"
        :class="{ 'admin-layout__sidebar--open': isSidebarOpen }"
      >
        <AdminSidebar @select-link="closeSidebar" />
      </div>

      <main class="admin-layout__main">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '../assets/styles/abstracts' as a;

.admin-layout {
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
