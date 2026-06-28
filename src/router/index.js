import { createRouter, createWebHistory } from 'vue-router';
import { getClientToken } from '../utils/token.js';

let routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue'),
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/RegisterView.vue'),
  },
  {
    path: '/register/next',
    name: 'RegisterNext',
    component: () => import('../views/RegisterNextView.vue'),
    beforeEnter: (to, from, next) => {
      let registerCompleted = sessionStorage.getItem('register_step_completed');
      if (registerCompleted === 'true') {
        next();
      } else {
        next({ name: 'Register' });
      }
    },
  },
  {
    path: '/client/:token',
    name: 'Dashboard',
    component: () => import('../views/DashboardView.vue'),
  },
];

let router = createRouter({
  history: createWebHistory(),
  routes,
});
router.beforeEach((to, from, next) => {
  if (to.name === 'Dashboard' && !to.params.token) {
    let token = getClientToken();
    next({ name: 'Dashboard', params: { token } });
  } else {
    next();
  }
});
export default router;