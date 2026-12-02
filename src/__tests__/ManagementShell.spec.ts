import { flushPromises, mount } from '@vue/test-utils'
import { LayoutDashboard } from 'lucide-vue-next'
import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import ManagementShell from '@/layouts/ManagementShell.vue'

import type { NavigationItem } from '@/types/navigation'

const EmptyView = {
  render: () => null,
}

const navigationItems: readonly NavigationItem[] = [
  {
    id: 'overview',
    label: '營運總覽',
    to: { name: 'test-overview' },
    icon: LayoutDashboard,
  },
]

async function mountShell() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/',
        name: 'home',
        component: EmptyView,
      },
      {
        path: '/test-overview',
        name: 'test-overview',
        component: EmptyView,
      },
    ],
  })

  await router.push('/test-overview')
  await router.isReady()

  const wrapper = mount(ManagementShell, {
    attachTo: document.body,
    props: {
      title: 'ReserveHub 測試管理',
      sidebarId: 'test-sidebar',
      navigationLabel: '測試管理導覽',
      navigationItems,
    },
    slots: {
      default: '<h1>測試頁面內容</h1>',
    },
    global: {
      plugins: [router],
    },
  })

  return { wrapper, router }
}

function mockVisibleToggle(button: HTMLButtonElement) {
  const rect = new DOMRect(0, 0, 100, 40)

  return vi.spyOn(button, 'getClientRects').mockReturnValue(
    Object.assign([rect], {
      item: (index: number) => (index === 0 ? rect : null),
    }),
  )
}

describe('ManagementShell', () => {
  it('renders the header, navigation and default slot content', async () => {
    const { wrapper } = await mountShell()

    try {
      expect(wrapper.get('header').text()).toContain('ReserveHub 測試管理')
      expect(wrapper.get('#test-sidebar nav').attributes('aria-label')).toBe('測試管理導覽')
      expect(wrapper.get('#test-sidebar nav a').text()).toBe('營運總覽')
      expect(wrapper.get('main h1').text()).toBe('測試頁面內容')

      const toggle = wrapper.get('button[aria-controls="test-sidebar"]')

      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(wrapper.get('#test-sidebar').classes()).not.toContain(
        'management-shell__sidebar--open',
      )
    } finally {
      wrapper.unmount()
    }
  })

  it('toggles the sidebar and restores focus when Escape is pressed', async () => {
    const { wrapper } = await mountShell()

    try {
      const toggle = wrapper.get('button')
      const sidebar = wrapper.get('#test-sidebar')
      const link = wrapper.get<HTMLAnchorElement>('#test-sidebar nav a')

      mockVisibleToggle(toggle.element)

      await toggle.trigger('click')

      expect(toggle.attributes('aria-expanded')).toBe('true')
      expect(sidebar.classes()).toContain('management-shell__sidebar--open')

      link.element.focus()

      expect(document.activeElement).toBe(link.element)

      await link.trigger('keydown', { key: 'Escape' })

      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(sidebar.classes()).not.toContain('management-shell__sidebar--open')
      expect(document.activeElement).toBe(toggle.element)
    } finally {
      vi.restoreAllMocks()
      wrapper.unmount()
    }
  })

  it('closes the sidebar and restores focus when a navigation link is selected', async () => {
    const { wrapper } = await mountShell()

    try {
      const toggle = wrapper.get('button')
      const sidebar = wrapper.get('#test-sidebar')
      const link = wrapper.get<HTMLAnchorElement>('#test-sidebar nav a')

      mockVisibleToggle(toggle.element)

      await toggle.trigger('click')

      expect(toggle.attributes('aria-expanded')).toBe('true')

      link.element.focus()

      expect(document.activeElement).toBe(link.element)

      await link.trigger('click', { button: 0 })
      await flushPromises()

      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(sidebar.classes()).not.toContain('management-shell__sidebar--open')
      expect(document.activeElement).toBe(toggle.element)
    } finally {
      vi.restoreAllMocks()
      wrapper.unmount()
    }
  })

  it('does not restore focus to a toggle without a layout box', async () => {
    const { wrapper } = await mountShell()

    try {
      const toggle = wrapper.get('button')
      const sidebar = wrapper.get('#test-sidebar')

      vi.spyOn(toggle.element, 'getClientRects').mockReturnValue(
        Object.assign([], {
          item: () => null,
        }),
      )

      const focusSpy = vi.spyOn(toggle.element, 'focus')

      await toggle.trigger('keydown', { key: 'Escape' })

      expect(focusSpy).not.toHaveBeenCalled()

      await toggle.trigger('click')

      expect(toggle.attributes('aria-expanded')).toBe('true')

      await toggle.trigger('keydown', { key: 'Escape' })

      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(sidebar.classes()).not.toContain('management-shell__sidebar--open')
      expect(focusSpy).not.toHaveBeenCalled()
    } finally {
      vi.restoreAllMocks()
      wrapper.unmount()
    }
  })

  it.each(['sidebar link', 'toggle'] as const)(
    'hands off focus when the %s loses its layout box',
    async (control) => {
      const { wrapper } = await mountShell()
      try {
        const toggle = wrapper.get('button').element
        const link = wrapper.get<HTMLAnchorElement>('#test-sidebar nav a').element
        const [hiddenControl, replacement] =
          control === 'sidebar link' ? [link, toggle] : [toggle, link]

        mockVisibleToggle(toggle)
        vi.spyOn(hiddenControl, 'getClientRects').mockReturnValue(
          Object.assign([], { item: () => null }),
        )
        hiddenControl.focus()
        expect(document.activeElement).toBe(hiddenControl)
        hiddenControl.blur()
        await flushPromises()

        expect(document.activeElement).toBe(replacement)
      } finally {
        vi.restoreAllMocks()
        wrapper.unmount()
      }
    },
  )
})
