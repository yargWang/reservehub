import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import StatCard from '@/components/shared/StatCard.vue'

describe('StatCard', () => {
  it('renders the label, numeric value and unit', () => {
    const wrapper = mount(StatCard, {
      props: {
        label: '今日預約',
        value: 4,
        unit: '筆',
      },
    })

    try {
      expect(wrapper.classes()).toContain('base-card')
      expect(wrapper.classes()).toContain('stat-card')
      expect(wrapper.get('dt').text()).toBe('今日預約')
      expect(wrapper.get('dd').text().replace(/\s/g, '')).toBe('4筆')
    } finally {
      wrapper.unmount()
    }
  })

  it('preserves preformatted string values', () => {
    const wrapper = mount(StatCard, {
      props: {
        label: '平台會員',
        value: '1,280',
        unit: '人',
      },
    })

    try {
      expect(wrapper.get('dt').text()).toBe('平台會員')
      expect(wrapper.get('dd').text().replace(/\s/g, '')).toBe('1,280人')
    } finally {
      wrapper.unmount()
    }
  })

  it('updates the displayed value when props change', async () => {
    const wrapper = mount(StatCard, {
      props: {
        label: '今日來客',
        value: 6,
        unit: '人',
      },
    })

    try {
      expect(wrapper.get('dd').text().replace(/\s/g, '')).toBe('6人')

      await wrapper.setProps({
        value: 12,
      })

      expect(wrapper.get('dd').text().replace(/\s/g, '')).toBe('12人')
    } finally {
      wrapper.unmount()
    }
  })
})
