import Vue from 'vue'
import Vuex from 'vuex'
import axios from 'axios'
import router from './router'
import { setUserData, clearUserData } from './user'
import tea from './storeApi/tea'
import employee from './storeApi/employee'
import user from './storeApi/user'
import memorandum from './storeApi/memorandum'
import parent from './storeApi/parent'

Vue.use(Vuex)

const prefix = process.env.VUE_APP_API_URI

//const TH = m2mApiStore(prefix + '/api/protected/m2m/xxx')

export default new Vuex.Store({
  modules: {
    tea,
    parent,
    memorandum,
    employee,
    user,
    //TH
  },
  state: {
    msg: null,
    toast: '',
    version: null,
    loading: false,
    userId: null,
    role: null,
    therapistId: null,
    JWT: null
  },
  actions:{
    signout({commit}){      
      clearUserData()
      commit('tea/reset')
      commit('memorandum/reset')
      commit('parent/reset')
      commit('employee/reset')
      commit('user/reset')
      router.push({name: 'home'})
    },
    async login({commit}, {email, password, persistence}){
      const ret = await axios.post(prefix + '/api/login',{
        email,
        password
      })
      if(ret.data.error){
        commit('toast', {text: ret.data.error, variant: 'danger'})
      }else{
        const {email, jwt, role, _id, therapistId} = ret.data
        //commit('user', {email, jwt, role, therapistId})
        setUserData({_id, JWT: jwt, email, role, therapistId}, persistence)
        router.push(router.currentRoute.query.nextUrl || {name: 'tea'})

      }
    }
  },
  mutations: {
    version(state, version){
      state.version = version
    },
    user(state, {email, jwt, role, therapistId}){
      state.userId = email
      state.JWT = jwt
      state.role = role
      state.therapistId = therapistId
    },
    toast(state, v){
      state.toast = v
    },
    loading(state, v){
      state.loading = v
    }
  }
})
