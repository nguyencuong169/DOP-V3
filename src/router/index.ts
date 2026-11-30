import { createRouter, createWebHistory } from 'vue-router'
const router=createRouter({
 history:createWebHistory(),
 routes:[
  {path:'/',name:'home',component:()=>import('../pages/HomePage.vue')},
  {path:'/product/:slug?',name:'product-detail',component:()=>import('../pages/ProductDetailPage.vue')},
  {path:'/catalog',name:'catalog',component:()=>import('../pages/CatalogPage.vue')},
  {path:'/deals',name:'deals',component:()=>import('../pages/DealsPage.vue')},
  {path:'/cart',name:'cart',component:()=>import('../pages/CartPage.vue')},
  {path:'/checkout',name:'checkout',component:()=>import('../pages/CheckoutPage.vue')},
  {path:'/account',name:'account',component:()=>import('../pages/AccountPage.vue')},
  {path:'/orders',name:'orders',component:()=>import('../pages/OrdersPage.vue')},
  {path:'/wishlist',name:'wishlist',component:()=>import('../pages/WishlistPage.vue')},
  {path:'/login',name:'login',component:()=>import('../pages/LoginPage.vue')},
 ],
 scrollBehavior:()=>({top:0}),
})
export default router
