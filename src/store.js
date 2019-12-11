import Vue from 'vue'
import Vuex from 'vuex'
import {m2mApiStore} from './apify'
import {createApiStore as createApiStorev2} from './apifyv2'
import axios from 'axios'
import router from './router'
import { setUserData, clearUserData } from './user'
//import latinize from 'latinize'
//import dayjs from 'dayjs'
import tea from './storeApi/tea'
import employee from './storeApi/employee'
import user from './storeApi/user'

Vue.use(Vuex)

const prefix = process.env.VUE_APP_API_URI

/*const tea = createApiStorev2({
  path: prefix + '/api/protected/tea', 
  initialState: ()=>({
    items: [], 
    modalItems: [],
    item: {
      name: '',
      surname: '',
      father: null,
      mother: null
    },
    fetchOne: {
      fields: ['name', 'surname', 'father', 'father.name', 'father.surname'],
    },
    search: {
      surname: '',
      father: null,
      mother: null,
      query: ['surname', 'father', 'mother'],
      fields: ['name', 'surname'],
      page: 1,
      limit: 2,
      sort: '-surname'
    },
    modalSearch: {
      surname: '',
      query: ['surname'],
      fields: ['name', 'surname'],
      page: 1,
      //limit: 50,
      sort: '-surname'
    }
  }),
  reset: {
    item: {
      name: '',
      surname: '',
      father: null,
      mother: null
    },
    search: {
      surname: '',
      father: null,
      mother: null
    },
    modalSearch: {
      surname: ''
    }
  },
  mapping: {
    surname: (v) => latinize(v),
    minAge: (v) => dayjs().startOf('day').subtract(parseInt(v), 'year').toISOString(),
    maxAge: (v) => dayjs().startOf('day').subtract(parseInt(v) + 1, 'year').toISOString(),
    father: (v) => v &&  v._id,
    mother: (v) => v && v._id
  }
})*/

const parent = createApiStorev2({
  path: prefix + '/api/protected/parent',
  initialState: () => ({
    items: [], 
    item: {
      name: '',
      surname: ''
    },
    modalItems: [],
    fetchOne: {
      fields: ['name', 'surname', 'phone'],
    },
    search: {
      surname: '',
      query: ['surname'],
      fields: ['name', 'surname', 'phone'],
      sort: '-surname'
    },
    modalSearch: {
      surname: '',
      query: ['surname'],
      fields: ['name', 'surname', 'phone'],
      sort: '-surname'
    }
  }),
  reset: {
    item: {
      name: '',
      surname: ''
    },
    modalSearch: {
      surname: ''
    },
    search: {
      surname: ''
    }
  },
  mapping: {}
})                            

const memorandum = createApiStorev2({
  path: prefix + '/api/protected/memorandum', 
  initialState: ()=>({
    items: [], 
    absents: [],
    item: {
      _id: null,
      author: '',
      tea: null,
      date: '',
      text: '',
      absent: false,
      absentReason: ''
    },
    searchAbsents: {
      dateInit: '',
      dateEnd: '',
      query: ['dateInit', 'dateEnd']
    },
    search: {
      query: [],
      fields: ['author', 'tea', 'date', 'text', 'absent', 'absentReason'],
      sort: '-date'
    }
  }),
  reset: {
    item: {
      _id: null,
      author: '',
      tea: null,
      date: '',
      text: '',
      absent: false,
      absentReason: ''
    },
    search: {
    }
  },
  mapping: {
  }
})

const TH = m2mApiStore(prefix + '/api/protected/m2m/xxx')

export default new Vuex.Store({
  modules: {
    tea,
    parent,
    memorandum,
    employee,
    user,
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
    signout({commit}){      
      clearUserData()
      commit('tea/reset')
      commit('memorandum/reset')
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
