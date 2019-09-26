import Vue from 'vue'
import Vuex from 'vuex'
import {createApiStore, m2mApiStore} from './apify'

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
    userId: 'th@k.es',
    //terapeuta
    JWT: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ0aEBrLmVzIiwibmFtZSI6InRlcmFwZXV0YSIsInJvbGUiOiJ0ZXJhcGV1dGEiLCJpYXQiOjE1NjkyMzI1NDh9.B3bOqvo-3_c-2jkDAFNNeAbAB6mXKWt7TMLeION4vb8',
    //JWT: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjb29yZEBrLmVzIiwibmFtZSI6Im1pZ3VlbCIsInJvbGUiOiJqZWZhIiwic2VkZSI6ImNhcnRhZ2VuYSIsImlhdCI6MTU2ODgzNTA4MH0.UowsFpuTMNmbUZuGxCA9Ye-CZaav583_Ek-0TNf8uCE'
  },
  mutations: {
    toast(state, v){
      state.toast = v
    },
    loading(state, v){
      state.loading = v
    }
  }
})
