<script setup lang="ts">
import { ref } from 'vue'

import ManagementHeader from '@/components/shared/ManagementHeader.vue'
import ManagementSidebar from '@/components/shared/ManagementSidebar.vue'

import type { NavigationItem } from '@/types/navigation'

const props = defineProps<{
  title: string
  sidebarId: string
  navigationLabel: string
  navigationItems: readonly NavigationItem[]
}>()

const isSidebarOpen = ref(false)
const sidebar = ref<HTMLElement | null>(null)
const header = ref<InstanceType<typeof ManagementHeader> | null>(null)

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}

function closeSidebar() {
  if (!isSidebarOpen.value) return

  isSidebarOpen.value = false
  header.value?.focusSidebarToggle()
}

function restoreFocusWhenControlHides(event: FocusEvent) {
  const { target, relatedTarget } = event
  if (relatedTarget || !(target instanceof HTMLElement) || target.getClientRects().length) return

  // A breakpoint can hide the focused sidebar link or disclosure button.
  queueMicrotask(() => {
    if (!target.isConnected || document.activeElement !== document.body) return

    if (sidebar.value?.contains(target)) {
      header.value?.focusSidebarToggle()
    } else if (target.getAttribute('aria-controls') === props.sidebarId) {
      sidebar.value?.querySelector<HTMLAnchorElement>('a[aria-current="page"]')?.focus()
    }
  })
}
</script>

<template>
  <div
    class="management-shell"
    @keydown.esc="closeSidebar"
    @focusout="restoreFocusWhenControlHides"
  >
    <ManagementHeader
      ref="header"
      :title="title"
      :sidebar-id="sidebarId"
      :is-sidebar-open="isSidebarOpen"
      @toggle-sidebar="toggleSidebar"
    />

    <div class="management-shell__body">
      <div
        :id="sidebarId"
        ref="sidebar"
        class="management-shell__sidebar"
        :class="{ 'management-shell__sidebar--open': isSidebarOpen }"
      >
        <ManagementSidebar
          :label="navigationLabel"
          :items="navigationItems"
          @select-link="closeSidebar"
        />
      </div>

      <main id="main-content" class="management-shell__main" tabindex="-1">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/styles/abstracts' as a;

.management-shell {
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
