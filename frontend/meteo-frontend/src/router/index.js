import { createRouter, createWebHistory } from 'vue-router'
import WeatherView from '../views/WeatherView.vue'; 
import RegisterPage from '../views/RegisterView.vue'; 
import LoginPage from '../views/LoginView.vue'; 
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/weather',
      name: 'weather',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: WeatherView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterPage
    },
  ]
})

export default router;
