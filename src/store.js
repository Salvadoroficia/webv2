import Vue from 'vue'
import Vuex from 'vuex'
import {createApiStore, m2mApiStore} from './apify'
import axios from 'axios'
import router from './router'

Vue.use(Vuex)

const prefix = process.env.VUE_APP_API_URI
const tea = createApiStore(prefix + '/api/protected/tea')
const memorandum = createApiStore(prefix + '/api/protected/memorandum', ()=>{
  return {text: '', date: new Date()}
})
const TH = m2mApiStore(prefix + '/api/protected/m2m/xxx')
/*
const tea = api('http://localhost:3000/tea')
const memorandum = api('http://localhost:3000/memorandum', ()=>{
  return {text: '', date: new Date()}
})
*/
export default new Vuex.Store({
  modules: {
    tea,
    memorandum,
    TH
  },
  state: {
    msg: null,
    toast: '',
    loading: false,
    userId: null,
    role: null,
    therapistId: null,
    JWT: null
  },
  actions:{
    async login({commit}, {email, password}){
      const ret = await axios.post(prefix + '/api/login',{
        email,
        password
      })
      if(ret.data.error){
        commit('toast', {text: ret.data.error, variant: 'danger'})
      }else{
        const {email, jwt, role, therapistId} = ret.data
        commit('user', {email, jwt, role, therapistId})
        //router.push({name: 'tea'})
        router.push(router.currentRoute.query.nextUrl || {name: 'tea'})

      }
    }
  },
  mutations: {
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
