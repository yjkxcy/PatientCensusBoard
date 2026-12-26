import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/floor"
    },
    
    {
      path: "/floor",
      component: () => import("@/components/Floor.vue")
    }
  ],
})

export default router
