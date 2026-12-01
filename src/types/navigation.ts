import type { Component } from 'vue'
import type { RouteLocationRaw } from 'vue-router'

export interface NavigationItem {
  id: string
  label: string
  to: RouteLocationRaw
  icon: Component
}
