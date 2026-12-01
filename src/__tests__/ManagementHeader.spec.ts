import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import ManagementHeader from '@/components/shared/ManagementHeader.vue'

const EmptyView = {
  render: () => null,
}

async function mountHeader() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/',
        name: 'home',
        component: EmptyView,
      },
      {
        path: '/dashboard',
        name: 'dashboard-overview',
        component: EmptyView,
      },
    ],
  })

  await router.push('/dashboard')
  await router.isReady()

  const wrapper = mount(ManagementHeader, {
    props: {
      title: 'ReserveHub 餐廳管理',
      sidebarId: 'dashboard-sidebar',
      isSidebarOpen: false,
    },
    global: {
      plugins: [router],
    },
  })

  return { wrapper, router }
}

describe('ManagementHeader', () => {
  it('renders the title and sidebar accessibility attributes', async () => {
    const { wrapper } = await mountHeader()

    try {
      expect(wrapper.get('header').text()).toContain('ReserveHub 餐廳管理')

      const toggle = wrapper.get('button')

      expect(toggle.attributes('type')).toBe('button')
      expect(toggle.attributes('aria-controls')).toBe('dashboard-sidebar')
      expect(toggle.attributes('aria-expanded')).toBe('false')
    } finally {
      wrapper.unmount()
    }
  })

  it('emits toggle-sidebar and reflects updated props', async () => {
    const { wrapper } = await mountHeader()

    try {
      const toggle = wrapper.get('button')

      await toggle.trigger('click')

      expect(wrapper.emitted('toggle-sidebar')).toEqual([[]])

      expect(toggle.attributes('aria-expanded')).toBe('false')

      await wrapper.setProps({
        isSidebarOpen: true,
      })

      expect(toggle.attributes('aria-expanded')).toBe('true')
    } finally {
      wrapper.unmount()
    }
  })

  it('navigates back to the customer frontend', async () => {
    const { wrapper, router } = await mountHeader()

    try {
      const link = wrapper.get('header a')

      expect(link.text()).toBe('返回前台')
      expect(link.attributes('href')).toBe('/')

      await link.trigger('click')
      await flushPromises()

      expect(router.currentRoute.value.name).toBe('home')
    } finally {
      wrapper.unmount()
    }
  })
})
