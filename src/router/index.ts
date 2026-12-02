import { createRouter, createWebHistory } from 'vue-router'

import CustomerLayout from '../layouts/CustomerLayout.vue'
import HomeView from '../views/customer/HomeView.vue'
import RestaurantsView from '../views/customer/RestaurantsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/demo',
      name: 'demo',
      component: () => import('../views/demo/DemoView.vue'),
      meta: { title: '作品展示' },
    },
    {
      path: '/',
      component: CustomerLayout,

      children: [
        {
          path: '',
          name: 'home',
          component: HomeView,
          meta: {
            title: '首頁',
          },
        },
        {
          path: 'restaurants',
          name: 'restaurants',
          component: RestaurantsView,
          meta: {
            title: '探索餐廳',
          },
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
          meta: {
            title: '餐廳營運總覽',
          },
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
          meta: {
            title: '平台管理總覽',
          },
        },
      ],
    },
  ],
})

export default router
