import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import App from '../App.vue'
import appRouter from '../router'

async function mountDashboard() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: appRouter.options.routes,
  })

  await router.push('/dashboard')
  await router.isReady()

  const wrapper = mount(App, {
    global: {
      plugins: [router],
    },
  })

  return { router, wrapper }
}

describe('Dashboard', () => {
  it('renders the overview and calculates the daily totals', async () => {
    const { router, wrapper } = await mountDashboard()

    try {
      expect(router.currentRoute.value.name).toBe('dashboard-overview')
      expect(wrapper.get('header').text()).toContain('ReserveHub 餐廳管理')
      expect(wrapper.get('main h1').text()).toBe('營運總覽')

      const totals = wrapper.findAll('dl dd').map((item) => item.text().replace(/\s/g, ''))

      expect(totals).toEqual(['4筆', '1筆', '7桌', '6人'])
    } finally {
      wrapper.unmount()
    }
  })

  it('labels the keyboard-scrollable region and associates column headers', async () => {
    const { wrapper } = await mountDashboard()
    try {
      const region = wrapper.get('main [role="region"]')
      const table = region.get('table')
      const caption = table.get('caption')

      expect(region.attributes('tabindex')).toBe('0')
      expect(caption.attributes('id')).toBeTruthy()
      expect(region.attributes('aria-labelledby')).toBe(caption.attributes('id'))
      expect(table.findAll('thead th[scope="col"]').map((cell) => cell.text())).toEqual([
        '預約時間',
        '訂位人',
        '人數',
        '狀態',
      ])

      expect(table.get('caption').text()).toBe('近期預約')
      expect(table.findAll('tbody tr')).toHaveLength(5)
      expect(table.get('tbody tr time').attributes('datetime')).toBe('2026-12-02T12:00')
    } finally {
      wrapper.unmount()
    }
  })

  it('toggles the navigation, closes it on Escape, and returns home', async () => {
    const { router, wrapper } = await mountDashboard()

    try {
      const toggle = wrapper.get('button[aria-controls="dashboard-sidebar"]')
      const overviewLink = wrapper.get('#dashboard-sidebar nav a')
      const sidebar = wrapper.get('#dashboard-sidebar')

      expect(overviewLink.attributes('aria-current')).toBe('page')
      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(sidebar.classes()).not.toContain('management-shell__sidebar--open')

      await toggle.trigger('click')

      expect(toggle.attributes('aria-expanded')).toBe('true')
      expect(sidebar.classes()).toContain('management-shell__sidebar--open')

      await overviewLink.trigger('keydown', { key: 'Escape' })

      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(sidebar.classes()).not.toContain('management-shell__sidebar--open')

      await wrapper.get('header a').trigger('click')
      await flushPromises()

      expect(router.currentRoute.value.name).toBe('home')
      expect(wrapper.get('h1').text()).toBe('ReserveHub')
      expect(wrapper.find('footer').exists()).toBe(true)
    } finally {
      wrapper.unmount()
    }
  })
})
