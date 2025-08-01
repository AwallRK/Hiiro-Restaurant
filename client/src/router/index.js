import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../views/LoginPage.vue'
import RegisterPage from '../views/RegisterPage.vue'
import Home from '../views/Home.vue'
import FavoritePage from '../views/FavoritePage.vue'
import DetailPage from '../views/DetailPage.vue'
import PNF from "../views/PNF.vue"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
      beforeEnter: (to, from, next) => {
        
        if(localStorage.getItem("access_token")){
          next({name: "home"})
        }
        else{
          next()
        }
      }
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterPage,
      beforeEnter: (to, from, next) => {
        
        if(localStorage.getItem("access_token")){
          next({name: "home"})
        }
        else{
          next()
        }
      }
    },
    {
      path: '/',
      name: 'home',
      component: Home,

    },
    {
      path: '/favorites',
      name: 'favorites',
      component: FavoritePage,
      beforeEnter: (to, from, next) => {
        
        if(!localStorage.getItem("access_token")){
          next({name: "home"})
        }else if(localStorage.getItem("role") !== "customer"){
          next({name: "home"})
        }
        else{
          next()
        };
        

      }

    },
    {
      path: '/details/:id',
      name: 'details',
      component: DetailPage,

    },
    {
      path: "/:pathMatch(.*)*",
    name: "NotFoundPage",
    component: PNF,

    }
  ]
})

export default router
