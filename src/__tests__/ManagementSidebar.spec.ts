import { flushPromises, mount } from '@vue/test-utils'
import { LayoutDashboard, Users } from 'lucide-vue-next'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import ManagementSidebar from '@/components/shared/ManagementSidebar.vue'

import type { NavigationItem } from '@/types/navigation'

const EmptyView = {
  render: () => null,
}

const navigationItems: NavigationItem[] = [
  {
    id: 'overview',
    label: '營運總覽',
    to: { name: 'dashboard-overview' },
    icon: LayoutDashboard,
  },
  {
    id: 'members',
    label: '會員管理',
    to: { name: 'test-members' },
    icon: Users,
  },
]

async function mountSidebar() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/dashboard',
        name: 'dashboard-overview',
        component: EmptyView,
      },
      {
        path: '/test-members',
        name: 'test-members',
        component: EmptyView,
      },
    ],
  })

  await router.push('/dashboard')
  await router.isReady()

  const wrapper = mount(ManagementSidebar, {
    props: {
      label: '餐廳管理導覽',
      items: navigationItems,
    },
    global: {
      plugins: [router],
    },
  })

  return { wrapper, router }
}

describe('ManagementSidebar', () => {
  it('renders navigation items and their icons', async () => {
    const { wrapper } = await mountSidebar()

    try {
      expect(wrapper.get('nav').attributes('aria-label')).toBe('餐廳管理導覽')

      const links = wrapper.findAll('nav a')

      expect(links).toHaveLength(2)
      expect(links.map((link) => link.text())).toEqual(['營運總覽', '會員管理'])

      expect(wrapper.findAll('nav a svg[aria-hidden="true"]')).toHaveLength(2)
    } finally {
      wrapper.unmount()
    }
  })

  it('updates the active link when navigation changes', async () => {
    const { wrapper, router } = await mountSidebar()

    try {
      const overviewLink = wrapper.get('a[href="/dashboard"]')
      const membersLink = wrapper.get('a[href="/test-members"]')

      expect(overviewLink.attributes('aria-current')).toBe('page')
      expect(overviewLink.classes()).toContain('management-sidebar__link--active')

      expect(membersLink.attributes('aria-current')).toBeUndefined()

      await membersLink.trigger('click', { button: 0 })
      await flushPromises()

      expect(router.currentRoute.value.name).toBe('test-members')

      expect(overviewLink.attributes('aria-current')).toBeUndefined()
      expect(overviewLink.classes()).not.toContain('management-sidebar__link--active')

      expect(membersLink.attributes('aria-current')).toBe('page')
      expect(membersLink.classes()).toContain('management-sidebar__link--active')
    } finally {
      wrapper.unmount()
    }
  })

  it('emits select-link only for an unmodified primary click', async () => {
    const { wrapper, router } = await mountSidebar()

    try {
      const membersLink = wrapper.get('a[href="/test-members"]')

      // Prevent native browser navigation, which jsdom does not implement.
      membersLink.element.addEventListener('click', (event) => event.preventDefault(), {
        once: true,
      })

      await membersLink.trigger('click', {
        button: 0,
        ctrlKey: true,
      })

      await flushPromises()

      expect(wrapper.emitted('select-link')).toBeUndefined()
      expect(router.currentRoute.value.name).toBe('dashboard-overview')

      await membersLink.trigger('click', {
        button: 0,
      })

      await flushPromises()

      expect(wrapper.emitted('select-link')).toEqual([[]])
      expect(router.currentRoute.value.name).toBe('test-members')
    } finally {
      wrapper.unmount()
    }
  })
})
