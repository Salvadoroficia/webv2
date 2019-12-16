import Vue from 'vue'
import Router from 'vue-router'
import Home from './views/Home.vue'
import Memorandum from './views/MemorandumWeek2.vue'
import Memorandum2 from './views/Memorandum2.vue'
import Memorandumv3 from './views/Memorandumv3.vue'
import MemorandumAbsent from './views/MemorandumAbsent.vue'
import TEA from './views/TEAv2.vue'
import TeaEdit from './views/TeaEdit.vue'
import Employee from './views/Employee.vue'
import EmployeeEdit from './views/EmployeeEdit.vue'
import Parent from './views/Parent.vue'
import ParentEdit from './views/ParentEdit.vue'
import Protected from './views/Protected.vue'
import User from './views/User.vue'
import { getUserData } from './user'

Vue.use(Router)

export default new Router({
  mode: 'history',
  base: process.env.BASE_URL,
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      beforeEnter: (to, from, next) => {
        const JWT = getUserData('JWT')
        if(JWT){
          next({name: 'tea'}) //tea, parentEdit, teaEdit, memorandumv3, absent
        }
        else{
          next()
        }
      }
    },
    {
      path: '/protected',
      component: Protected,
      beforeEnter: (to, from, next) => {
        const JWT = getUserData('JWT')
        if(!JWT){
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
          path: 'teaedit/:_id?',
          name: 'teaEdit',
          component: TeaEdit
        },
        {
          path: 'employee',
          name: 'employee',
          component: Employee
        },
        {
          path: 'employeeedit/:_id?',
          name: 'employeeEdit',
          component: EmployeeEdit
        },
        {
          path: 'user',
          name: 'user',
          component: User
        },
        {
          path: 'parent',
          name: 'parent',
          component: Parent
        },
        {
          path: 'parentedit/:_id?',
          name: 'parentEdit',
          component: ParentEdit
        },
        {
          path: 'memorandumv3',
          name: 'memorandumv3',
          component: Memorandumv3
        },
        {
          path: 'memorandumabsent',
          name: 'absent',
          component: MemorandumAbsent
        },
        {
          path: '/memorandumview/:tea_id',
          name: 'memorandum2',
          component: Memorandum2
        },
        {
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
