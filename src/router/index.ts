import { createRouter, createWebHistory } from 'vue-router'

import CustomerLayout from '../layouts/CustomerLayout.vue'
import HomeView from '../views/customer/HomeView.vue'
import RestaurantsView from '../views/customer/RestaurantsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      component: CustomerLayout,

      children: [
        {
          path: '',
          name: 'home',
          component: HomeView,
        },
        {
          path: 'restaurants',
          name: 'restaurants',
          component: RestaurantsView,
        },
      ],
    },
    {
      path: '/dashboard',
      component: () => import('../layouts/DashboardLayout.vue'),

      children: [
        {
          path: '',
          name: 'dashboard-overview',
          component: () => import('../views/dashboard/DashboardOverviewView.vue'),
        },
      ],
    },
    {
      path: '/admin',
      component: () => import('../layouts/AdminLayout.vue'),

      children: [
        {
          path: '',
          name: 'admin-overview',
          component: () => import('../views/admin/AdminOverviewView.vue'),
        },
      ],
    },
  ],
})

export default router
