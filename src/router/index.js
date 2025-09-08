import Form2521Id from '@/views/Form2521Id.vue';
import Form2521 from '../views/Form2521.vue'
import Welcome from '../views/Welcome.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/Home.vue';
 
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: '/Home',
      component: Home,
      meta: {
        title: 'home'
      }
    },
    {
      path: '/welcome',
      name: 'welcome',
      props: true ,
      component: Welcome,
      meta: {
        title: 'Bienvenido'
      }
    },
    {
      path: '/form2521',
      name: 'form2521',
      component: Form2521,
      meta: {
        title: 'Formulario'
      }
    },
    {
      path: '/form2521/:id',
      name: 'form2521-id',
      component: Form2521Id,
      meta: {
        title: 'Formulario con dicho parametro'
      }
    }
  ]
})
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Mi App por defecto';
  next();
});

export default router