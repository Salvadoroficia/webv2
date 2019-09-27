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
    JWT: null
  },
  actions:{
    async login({commit}, {email, password}){
      const ret = await axios.post(prefix + '/api/login',{
        email,
        password
      })
      console.log(ret.data)
      if(ret.data.error){
        commit('toast', {text: ret.data.error, variant: 'danger'})
      }else{
        const {email, jwt} = ret.data
        commit('user', {email, jwt})
        router.push({name: 'tea'})
      }
    }
  },
  mutations: {
    user(state, {email, jwt}){
      state.userId = email
      state.JWT = jwt
    },
    toast(state, v){
      state.toast = v
    },
    loading(state, v){
      state.loading = v
    }
  }
})
