import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import BaseCard from '@/components/base/BaseCard.vue'

describe('BaseCard', () => {
  it('renders the default slot content', () => {
    const wrapper = mount(BaseCard, {
      slots: {
        default: '<p>近期預約</p>',
      },
    })

    try {
      expect(wrapper.get('p').text()).toBe('近期預約')
    } finally {
      wrapper.unmount()
    }
  })

  it('merges custom classes with the base card class', () => {
    const wrapper = mount(BaseCard, {
      attrs: {
        class: 'custom-card',
      },
    })

    try {
      expect(wrapper.classes()).toContain('base-card')
      expect(wrapper.classes()).toContain('custom-card')
    } finally {
      wrapper.unmount()
    }
  })

  it('forwards accessibility attributes to the root element', () => {
    const wrapper = mount(BaseCard, {
      attrs: {
        role: 'region',
        'aria-labelledby': 'card-title',
        tabindex: 0,
      },
      slots: {
        default: '<h2 id="card-title">近期預約</h2>',
      },
    })

    try {
      expect(wrapper.attributes('role')).toBe('region')
      expect(wrapper.attributes('aria-labelledby')).toBe('card-title')
      expect(wrapper.attributes('tabindex')).toBe('0')
      expect(wrapper.get('#card-title').text()).toBe('近期預約')
    } finally {
      wrapper.unmount()
    }
  })
})
