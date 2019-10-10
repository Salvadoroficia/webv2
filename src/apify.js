import axios from 'axios'
import qs from 'qs'
import { getUserData } from './user'

function m2mApiStore(path){
    return {
        namespaced: true,
        state: {
            items: []
        },
        mutations: {
            newItem(state, item){
                state.items.push(item)
            },
            newItems(state, items){
                state.items = items
            },
            removeItem(state, _id){
                state.items = state.items.filter(x => x._id !== _id)
            },
            reset(state){
                state.items = []
            }    
        },
        getters: {
            items: (state) =>{
                return state.items
            },
        },
        actions: {
            async getLeft({commit, rootState}, {_id, fields}){
                try{
                    const response = await axios.get(path + '/left/' + _id, {
                        headers: { Authorization: "Bearer " + rootState.JWT },
                        params: fields,
                        paramsSerializer: params => {
                            return qs.stringify(params, {arrayFormat: 'comma' })
                        }
                    })
                    commit('newItems', response.data)
                }catch(err){
                    commit('toast', {text: err.response.data.error, variant: 'error'}, {root: true})
                }
            },
            async getRight({commit, rootState}, {_id, fields}){
                try{
                    const response = await axios.get(path + '/right/' + _id, {
                        headers: { Authorization: "Bearer " + rootState.JWT },
                        params: fields,
                        paramsSerializer: params => {
                            return qs.stringify(params, {arrayFormat: 'comma' })
                        }
                    })
                    commit('newItems', response.data)
                }catch(err){
                    commit('toast', {text: err.response.data.error, variant: 'error'}, {root: true})
                }
            },
            async post({commit, rootState}, body){
                delete body._id
                try{
                    const response = await axios.post(path, body, {
                        headers: {Authorization: "Bearer " + rootState.JWT}
                    })
                    body._id = response.data._id
                    commit('newItem', body)
                    commit('toast', {text: 'Datos guardados con éxito', variant: 'success'}, {root: true})
                }catch(err){
                    commit('toast', {text: err.response.data.error, variant: 'error'}, {root: true})
                }
            },
            async delete({commit, rootState}, _id){
                try{
                    await axios.delete(path + '/' + _id, {
                        headers: {Authorization: "Bearer " + rootState.JWT}
                    })
                    commit('removeItem', _id)
                    commit('toast', {text: 'Datos guardados con éxito', variant: 'success'}, {root: true})
                }catch(err){
                    commit('toast', {text: err.response.data.error, variant: 'error'}, {root: true})
                }
            }
        }
    }
}

function createApiStore(path, initialModel){
    const mutations = makeApiMutations(initialModel)
    const actions = makeApiCalls(path)
    return {
        namespaced: true,
        state: {
            items: {},
            itemList: [],
            item: initialModel ? initialModel() : {},
            search: {},
            posting: false,
            loading: false
        },
        mutations,
        getters: {
            item: (state) =>{
                return state.item
            },
            itemById: (state) => (_id) => {
                return state.items[_id]
            },
            search: (state) =>{
                return state.search
            },
            items: (state) =>{
                return state.itemList.map((x)=>state.items[x])
            },
            getSearch: (state) => (field) => {
                return state.search[field]
            },
            getModel: (state) => (field) => {
              return state.item[field]
            },
            posting: (state) => {
                return state.posting
            }
        },
        actions
    }
}

function makeApiMutations(initialModel){
    return {
        loading(state, v){
            state.loading = v
        },
        posting(state, v){
            state.posting = v
        },
        newItem(state, item){
            state.item = item
            state.items = {...state.items, [item._id]: item}            
            state.itemList = [item._id, ...state.itemList]
        },
        newItems(state, items){
            state.items = items.reduce((obj, v)=>{
                obj[v._id] = v
                return obj
            },{})
            state.itemList = items.map(x => x._id)
        },
        updateItem(state, item){
            state.items = {...state.items, [item._id]: item}
            state.itemList = Object.keys(state.items)
        },
        updateModel(state, {name, value}){
            state.item = {...state.item, [name]: value}
        },
        updateSearch(state, {name, value}){
            state.search = {...state.search, [name]: value}
        },
        editItem(state, _id){
            state.item = {...state.items[_id]}
        },        
        removeItem(state, _id){
            // eslint-disable-next-line
            let {[_id]:_, ...rest} = state.items
            state.items = rest
            state.itemList = state.itemList.filter(x => x !== _id)
        },
        resetModel(state){
            if(initialModel){
                state.item = initialModel()
            }else{
                state.item = {}
            }
        },
        resetSearch(state){
            state.search = {}
        },
        reset(state){
            state.items = {}
            state.itemList = []
            //state.item = {}
            if(initialModel){
                state.item = initialModel()
            }else{
                state.item = {}
            }
            state.search = {}
        }
    }
}

function getJWT(){
    return getUserData('JWT')
}

function makeApiCalls(path){
    return {
        async fetchOne({commit}, {_id, query}){
            try{
                commit('loading', true) //, {root: true})
                const response = await axios.get(path + '/' + _id, {
                    headers: { Authorization: "Bearer " + getJWT() },
                    params: query,
                    paramsSerializer: params => {
                        return qs.stringify(params, {arrayFormat: 'comma' })
                    }
                })
                commit('newItems', [response.data])
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
            }finally{
                commit('loading', false) //, {root: true})
            }
        },
        async fetchOneAndEdit({commit, dispatch}, {_id, query}){
            try{
                await dispatch('fetchOne', {_id, query})
                commit('editItem', _id)
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
            }
        },
        async fetch({commit}, query){
            try{
                const response = await axios.get(path, {
                    headers: { Authorization: "Bearer " + getJWT() },
                    params: query,
                    paramsSerializer: params => {
                        return qs.stringify(params, {arrayFormat: 'comma' })
                    }
                })
                commit('newItems', response.data)
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
            }
        },
        async postMany({commit}, arr){
            try{
                await axios.post(path, arr, {
                    headers: {Authorization: "Bearer " + getJWT()}
                })
                commit('toast', {text: 'Datos guardados con éxito', variant: 'success'}, {root: true})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
            }
        },
        async post({commit}, body){
            delete body._id
            try{
                commit('posting', true)
                const response = await axios.post(path, body, {
                    headers: {Authorization: "Bearer " + getJWT()}
                })
                body._id = response.data._id
                commit('newItem', body)
                commit('toast', {text: 'Datos guardados con éxito', variant: 'success'}, {root: true})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
            }finally{
                commit('posting', false)
            }
        },
        async patch({commit}, {_id, body}){
            try{
                await axios.patch(path + '/'  + _id, body, {
                    headers: {Authorization: "Bearer " + getJWT()}
                })
                body._id = _id
                commit('updateItem', body)
                commit('toast', {text: 'Datos actualizados con éxito', variant: 'success'}, {root: true})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
            }
        },
        async save({dispatch}, model){
            if(!model._id){
                dispatch('post', model)
            }else{
                dispatch('patch', {_id: model._id, body: model})
            }
        }, 
        async delete({commit}, _id){
            try{
                await axios.delete(path + '/'  + _id, {
                    headers: {Authorization: "Bearer " + getJWT()}
                })
                commit('removeItem', _id)
                commit('toast', {text: 'Datos actualizados con éxito', variant: 'success'}, {root: true})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
            }
        }
    }
}

export {createApiStore, m2mApiStore}