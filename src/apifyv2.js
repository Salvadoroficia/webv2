import axios from 'axios'
import qs from 'qs'
import { getUserData } from './user'
//import router from './router'
import store from './store'

const MSG_TOKEN_INVALID_INACTIVE_USER = 'token invalid or inactive user'

function checkVersion(version){
    version = parseInt(version)
    if(store.state.version === null){
        store.commit('version', version)
    }else if(store.state.version < version){
        store.commit('toast', {
            text: "Hay una nueva versión. Haz click en refrescar app", 
            variant: 'info',
            noAutoHide: true
        })//, {root: true})                
    }
}

function signout(){
    store.dispatch('signout')
}

function createApiStore({path, initialState, mapping}){
    const mutations = makeApiMutations(initialState)
    const actions = makeApiCalls(path, mapping)
    return {
        namespaced: true,
        state: {
            posting: false,
            ...initialState()
        },
        mutations,
        getters: {
            item: (state) => (tag) => {
                return state[tag]
            },
            items: (state) => (tag) =>{
                return state[tag]
            },
            getModel: (state) => (tag, field) => {
              return state[tag][field]
            },
            posting: (state) => {
                return state.posting
            }
        },
        actions
    }
}

function makeApiMutations(initialState){
    return {
        posting(state, v){
            state.posting = v
        },
        updateItem(state, {item, tag}){            
            state[tag] = state[tag].map(x =>{
                if(x._id === item._id){
                    return {...item}
                }else
                    return x
            })
        },
        newItems(state, {items, tag}){
            state[tag] = [...items]
        },
        newItem(state, {item, tag}){
            state[tag] = [...state[tag], {...item}]
        },
        updateModel(state, {tag, name, value}){
            state[tag] = {...state[tag], [name]: value}
        },
        editItem(state, {_id, tag, listTag}){
            const item = state[listTag].filter(x => x._id === _id)[0]
            state[tag] = {...item}
        },        
        removeItem(state, {_id, tag}){
            state[tag] = state[tag.filter(x => x._id !== _id)]
        },
        setItem(state, {data, tag}){
            state[tag] = data
        },
        resetItem(state, tag){
            //state[tag] = {...state[tag], ...reset[tag]} //pendar esto   
            state[tag] = initialState()[tag]         
        },
        reset(state){
            state.posting = false
            const init = initialState()
            for(let key of Object.keys(init)){
                state[key] = init[key]
            }  
        }
    }
}

function getJWT(){
    return getUserData('JWT')
}

function makeApiCalls(path, mapping){
    return {
        async aggregate({commit, state}, {fetch, tag, name}){
            const search = state[fetch]
            const query = {}

            for(let key of search.query){
                if(search[key] !== '' && search[key] !== null){
                    if(mapping[key])
                        query[key] = mapping[key](search[key])
                    else
                        query[key] = search[key]
                }
            }
            try{
                const response = await axios.get(path + '/aggregate/' + name, {
                    headers: { Authorization: "Bearer " + getJWT() },
                    params: query,
                    paramsSerializer: params => {
                        return qs.stringify(params, {arrayFormat: 'comma' })
                    }
                })
                commit('newItems', {tag, items: response.data})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
                if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
                    signout()
                }
            }
        },
        async fetchOne({commit, state}, {_id, fetch, tag}){
            try{
                const response = await axios.get(path + '/' + _id, {
                    headers: { Authorization: "Bearer " + getJWT() },
                    params: {fields: state[fetch].fields},
                    paramsSerializer: params => {
                        return qs.stringify(params, {arrayFormat: 'repeat' })
                    }
                })
                checkVersion(response.data.version)
                if(tag)
                    commit('setItem', {data: response.data.data, tag})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
                if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
                    signout()
                }
            }
        },
        async fetch({commit, state}, {fetch, tag, pagination}){
            if(!pagination){
                commit('updateModel', {tag: fetch, name: 'page', value: 1})
            }
            const search = state[fetch]
            const query = {fields: search.fields, 
                           sort: search.sort, 
                           limit: search.limit,
                           page: search.page}

            for(let key of search.query){
                if(search[key] !== '' && search[key] !== null){
                    if(mapping[key])
                        query[key] = mapping[key](search[key])
                    else
                        query[key] = search[key]
                }
            }
            try{
                const response = await axios.get(path, {
                    headers: { Authorization: "Bearer " + getJWT() },
                    params: query,
                    paramsSerializer: params => {
                        return qs.stringify(params, {arrayFormat: 'repeat' })
                    }
                })
                checkVersion(response.data.version)
                commit('newItems', {tag, items: response.data.data})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
                if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
                    signout()
                }
            }
        },
        async post({commit, dispatch, state}, {doc, tag, fetch, dest}){
            if(tag)
                let body = {...state[tag]}
            else
                let body = doc
            delete body._id
            try{
                commit('posting', true)
                const response = await axios.post(path, body, {
                    headers: {Authorization: "Bearer " + getJWT()}
                })
                body._id = response.data.data._id
                commit('setItem', {data: body, tag})
                if(fetch){
                    dispatch('fetch', {fetch, tag: dest})
                }else if(dest){
                    commit('newItem', {item: body, tag: dest})
                }
                checkVersion(response.data.version)
                commit('toast', {text: 'Datos guardados con éxito', variant: 'success'}, {root: true})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
                if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
                    signout()
                }
            }finally{
                commit('posting', false)
            }
        },
        async patch({commit, state, dispatch}, {doc, tag, fetch, dest}){
            if(tag)
                let {_id, ...body} = {...state[tag]}
            else
                let {_id, ...body} = doc
            try{
                const response = await axios.patch(path + '/'  + _id, body, {
                    headers: {Authorization: "Bearer " + getJWT()}
                })
                checkVersion(response.data.version)
                body._id = _id
                if(fetch){
                    dispatch('fetch', {fetch, tag: dest})
                }else if(dest){
                    commit('updateItem', {item: body, tag: dest})
                }
                commit('toast', {text: 'Datos actualizados con éxito', variant: 'success'}, {root: true})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
                if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
                    signout()
                }
            }
        },
        async save({dispatch, state}, {doc, tag, fetch, dest}){
            if(tag)
                let {_id} = state[tag]
            else
                let {_id} = doc
            if(!_id){
                await dispatch('post', {doc, tag, fetch, dest})
            }else{
                await dispatch('patch', {doc, tag, fetch, dest})
            }
        },
        async patchField({commit, dispatch}, {_id, field, value, fetch, dest}){
            const body = {[field]: value}
            try{
                await axios.patch(path + '/'  + _id + '/' + field, {value}, {
                    headers: {Authorization: "Bearer " + getJWT()}
                })
                body._id = _id
                if(fetch){
                    dispatch('fetch', {fetch, tag: dest})
                }else if(dest){
                    commit('updateItem', {item: body, tag: dest})
                }
                commit('toast', {text: 'Datos actualizados con éxito', variant: 'success'}, {root: true})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
                if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
                    signout()
                }
            }
        }, 
        async delete({commit}, {_id, tag}){
            try{
                await axios.delete(path + '/'  + _id, {
                    headers: {Authorization: "Bearer " + getJWT()}
                })
                commit('removeItem', {_id, tag})
                commit('toast', {text: 'Datos actualizados con éxito', variant: 'success'}, {root: true})
            }catch(err){
                commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
                if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
                    signout()
                }
            }
        }
    }
}

export {createApiStore}
