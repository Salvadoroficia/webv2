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
    //JWT: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjb29yZEBrLmVzIiwicm9sZSI6ImplZmEiLCJzZWRlIjoiY2FydGFnZW5hIiwiaWF0IjoxNTY4NDQ5OTUwfQ.7DU2w8B6v-JgUKAdOWCRP8FrlHL7EYIUgepLXebLqwg'
    JWT: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjb29yZEBrLmVzIiwibmFtZSI6Im1pZ3VlbCIsInJvbGUiOiJqZWZhIiwic2VkZSI6ImNhcnRhZ2VuYSIsImlhdCI6MTU2ODgzNTA4MH0.UowsFpuTMNmbUZuGxCA9Ye-CZaav583_Ek-0TNf8uCE'
  },
  mutations: {
    toast(state, v){
      state.toast = v
    }
  }
})
