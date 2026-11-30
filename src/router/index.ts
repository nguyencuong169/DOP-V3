import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../pages/HomePage.vue'),
    },
    {
      path: '/product/:slug?',
      name: 'product-detail',
      component: () => import('../pages/ProductDetailPage.vue'),
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
