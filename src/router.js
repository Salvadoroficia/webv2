import Vue from 'vue'
import Router from 'vue-router'
import Home from './views/Home.vue'
import Memorandum from './views/MemorandumWeek.vue'
import TEA from './views/TEA.vue'
import Protected from './views/Protected.vue'
import store from './store'

Vue.use(Router)

export default new Router({
  mode: 'history',
  base: process.env.BASE_URL,
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/protected',
      component: Protected,
      beforeEnter: (to, from, next) => {
        if(store.state.JWT === null){
          next({name: 'home', query: {nextUrl: to.fullPath}})
        }
        else{
          next()
        }
      },
      children: [
        {
          path: 'tea',
          name: 'tea',
          component: TEA
        },
        {
          //path: '/memorandum/:tea_id',
          path: 'memorandum/:tea_id/:therapistId',
          name: 'memorandum',
          component: Memorandum
        }
      ]
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (about.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import(/* webpackChunkName: "about" */ './views/About.vue')
    }
  ]
})
