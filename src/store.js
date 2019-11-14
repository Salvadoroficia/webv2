import Vue from 'vue'
import Vuex from 'vuex'
import {createApiStore, m2mApiStore} from './apify'
import {createApiStore as createApiStorev2} from './apifyv2'
import axios from 'axios'
import router from './router'
import { setUserData, clearUserData } from './user'
import latinize from 'latinize'

Vue.use(Vuex)

const prefix = process.env.VUE_APP_API_URI
const tea = createApiStorev2({path: prefix + '/api/protected/tea', 
                              initialState: ()=>({
                                items: [], 
                                item: {
                                  name: '',
                                  surname: ''
                                },
                                search: {
                                  surname: '',
                                  query: ['surname'],
                                  fields: ['name', 'surname'],
                                  sort: '-surname'
                                }
                              }),
                              mapping: {
                                surname: (v) => latinize(v)
                              }
                            })

const parent = createApiStorev2({
  path: prefix + '/api/protected/parent',
  initialState: () => ({
    items: [{_id: '0', name: 'miguelito', surname: 'alarcos'}, {_id: '1', name: 'diego', surname: 'alarcos'}], 
    item: {
      name: '',
      surname: ''
    },
    modalSearch: {
      surname: '',
      query: ['surname'],
      fields: ['name', 'surname'],
      sort: '-surname'
    }
  }),
  mapping: {}
})                            
//const parent = createApiStore(prefix + '/api/protected/parent')
const memorandum = createApiStore(prefix + '/api/protected/memorandum', ()=>{
  return {text: '', date: new Date()}
})
const TH = m2mApiStore(prefix + '/api/protected/m2m/xxx')

export default new Vuex.Store({
  modules: {
    tea,
    parent,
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
    signout(){      
      clearUserData()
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
        const {email, jwt, role, therapistId} = ret.data
        //commit('user', {email, jwt, role, therapistId})
        setUserData({JWT: jwt, userId: email, role, therapistId}, persistence)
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
