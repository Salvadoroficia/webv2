import axios from 'axios'
import qs from 'qs'
import { getUserData } from './user'
import store from './store'
import router from './router'

const MSG_TOKEN_INVALID_INACTIVE_USER = 'token error/user not active or obsolet timestamp' // 'token invalid or inactive user'

function checkVersion(version){
    if(store.state.version === null){
        store.commit('version', version)
    }else if(store.state.version !== version){
        store.commit('toast', {
            text: "Hay una nueva versión. Haz click en refrescar app", 
            variant: 'info',
            noAutoHide: true
        })       
    }
}

function signout(){
    store.dispatch('signout')
}

function createApiStore({path, initialState, mapping, computed}){
    const mutations = makeApiMutations(initialState)
    const actions = makeApiCalls(path, mapping, computed)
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
            getModel: (state) => ({item, field, arrayName, subDocName, index}) => {
                if(arrayName){
                    return state[item][arrayName][index][field]
                }
                else if(subDocName){
                    return state[item][subDocName][field]
                }
                else{
                    return state[item][field]
                }
            },
            posting: (state) => {
                return state.posting
            }
        },
        actions
    }
}

function _replaceItem(state, {item, dest}){
    state[dest] = state[dest].map(x =>{
        if(x.id === item.id){
            return {...item}
        }else
            return x
    })
}

function _reset(state, initialState){
    state.posting = false
    const init = initialState()
    for(let key of Object.keys(init)){
        state[key] = init[key]
    }
}

function _updateField(state, {dest, field, value, arrayName, subDocName, index}){
    if(arrayName){
        let aux = state[dest][arrayName].map((x, i)=>{
            if(index === i)
                return {...x, [field]: value}
            else
                return x
        })
        state[dest] = {...state[dest], [arrayName]: aux}
    }else if(subDocName){
        state[dest] = {...state[dest], [subDocName]: {...state[dest][subDocName], [field]: value}}
    }
    else{
        state[dest] = {...state[dest], [field]: value}
    }
}

function makeApiMutations(initialState){
    return {
        posting(state, v){
            state.posting = v
        },
        replaceItem(state, {item, dest}){            
            _replaceItem(state, {item, dest})
        },
        newItems(state, {items, dest}){
            state[dest] = [...items]
        },
        newItem(state, {item, dest}){
            state[dest] = [...state[dest], {...item}]
        },
        updateField(state, {dest, field, value, arrayName, subDocName, index}){
            _updateField(state, {dest, field, value, arrayName, subDocName, index})
        },
        pushArray(state, {dest, item, field}){
            state[dest] = {...state[dest], [field]: [...state[dest][field], item]}
        },
        removeArray(state, {dest, field, index}){
            state[dest] = {...state[dest], [field]: state[dest][field].filter((x, i)=> index !== i)}
        },
        editItem(state, {id, dest, from}){
            const item = state[from].filter(x => x.id === id)[0]
            state[dest] = {...item}
        },        
        removeItem(state, {id, dest}){
            state[dest] = state[dest].filter(x => x.id !== id)
        },
        setItem(state, {data, dest}){
            state[dest] = data
        },
        resetItem(state, dest){
            state[dest] = initialState()[dest]         
        },
        reset(state){
            _reset(state, initialState)  
        }
    }
}

function getJWT(){
    return getUserData('JWT')
}

async function _aggregate(path, mapping, {commit, state}, {fetch, dest, name}){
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
        commit('newItems', {dest, items: response.data})
    }catch(err){
        commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
        if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
            signout()
        }
    }
}

async function _fetchOne(path, {commit, state}, {id, fetch, dest}){
    try{
        const response = await axios.get(path + '/' + id, {
            headers: { Authorization: "Bearer " + getJWT() },
            params: {fields: state[fetch].fields},
            paramsSerializer: params => {
                return qs.stringify(params, {arrayFormat: 'repeat' })
            }
        })
        checkVersion(response.data.version)
        if(dest)
            commit('setItem', {data: response.data.data, dest})
    }catch(err){
        commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
        if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
            signout()
        }
    }
}

async function _fetch(path, mapping, {commit, state}, {fetch, dest, pagination, query}){
    if(!pagination){
        commit('updateField', {dest: fetch, name: 'page', value: 1})
    }
    const search = state[fetch]
    query = {fields: search.fields, 
             sort: search.sort, 
             limit: search.limit,
             page: search.page,
            ...query
            }

    for(let key of search.query){
        if(search[key] !== '' && search[key] !== null){
            if(mapping && mapping[key])
                query[key] = mapping[key](search[key])
            else
                query[key] = search[key]
        }
    }
    //query = {...query, ...addQuery}
    console.log(query)
    try{
        const response = await axios.get(path, {
            headers: { Authorization: "Bearer " + getJWT() },
            params: query,
            paramsSerializer: params => {
                return qs.stringify(params, {arrayFormat: 'repeat' })
            }
        })
        checkVersion(response.data.version)
        console.log(response.data)
        commit('newItems', {dest, items: response.data.data})
    }catch(err){
        console.log(err)
        commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
        if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
            signout()
        }
    }
}

function objectMap(object, source, mapFn) {
    return Object.keys(object).reduce(function(result, key) {
      result[key] = mapFn(source, key/*, object[key]*/)
      return result
    }, {})
}

async function _post(path, {commit, dispatch, state}, {computed, from, fetch, dest, go, data}){
    computed = computed || {}
    let body
    if(typeof from === 'string')
        body = {...state[from]}
    else
        body = from
    body = {...body, ...data, ...objectMap(computed, body, (doc, key)=>computed[key](doc))}
    delete body.id
    try{
        commit('posting', true)
        const response = await axios.post(path, body, {
            headers: {Authorization: "Bearer " + getJWT()}
        })
        body.id = response.data.data.id
        commit('setItem', {data: body, dest: from})
        if(fetch){
            dispatch('fetch', {fetch, dest})
        }else if(dest){
            commit('newItem', {item: body, dest})
        }
        checkVersion(response.data.version)
        if(go){
            router.push({name: go, params: {id: body.id}})
        }
        commit('toast', {text: 'Datos guardados con éxito', variant: 'success'}, {root: true})
    }catch(err){
        commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
        if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
            signout()
        }
    }finally{
        commit('posting', false)
    }
}

async function _patch(path, {commit, state, dispatch}, {computed, from, fetch, dest, data}){
    computed = computed || {}
    let aux
    if(typeof from === 'string')
        aux = {...state[from]}
    else
        aux = {...from}
    let {id, ...body} = aux
    body = {...body, ...data, ...objectMap(computed, body, (doc, key)=>computed[key](doc))}
    try{
        const response = await axios.patch(path + '/'  + id, body, {
            headers: {Authorization: "Bearer " + getJWT()}
        })
        checkVersion(response.data.version)
        body.id = id
        if(fetch){
            dispatch('fetch', {fetch, dest})
        }else if(dest){
            commit('replaceItem', {item: body, dest})
        }
        commit('toast', {text: 'Datos actualizados con éxito', variant: 'success'}, {root: true})
    }catch(err){
        commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
        if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
            signout()
        }
    }
}

async function _save({dispatch, state}, {from, fetch, dest, go, data}){
    const model = {...state[from]}
    if(!model.id){
        await dispatch('post', {from, fetch, dest, go, data})
    }else{
        await dispatch('patch', {from, fetch, dest, data})
    }
}

async function _patchField(path, {commit, dispatch}, {id, field, value, fetch, dest}){
    const body = {[field]: value}
    try{
        await axios.patch(path + '/'  + id + '/' + field, body, {
            headers: {Authorization: "Bearer " + getJWT()}
        })
        body.id = id
        if(fetch){
            dispatch('fetch', {fetch, dest})
        }else if(dest){
            commit('replaceItem', {item: body, dest})
        }
        commit('toast', {text: 'Datos actualizados con éxito', variant: 'success'}, {root: true})
    }catch(err){
        commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
        if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
            signout()
        }
    }
}

async function _delete(path, {commit}, {id, dest}){
    try{
        await axios.delete(path + '/'  + id, {
            headers: {Authorization: "Bearer " + getJWT()}
        })
        commit('removeItem', {id, dest})
        commit('toast', {text: 'Datos actualizados con éxito', variant: 'success'}, {root: true})
    }catch(err){
        commit('toast', {text: err.response.data.error, variant: 'danger'}, {root: true})
        if(err.response.data.error === MSG_TOKEN_INVALID_INACTIVE_USER){
            signout()
        }
    }
}

function makeApiCalls(path, mapping, computed){
    return {
        async aggregate({commit, state}, {fetch, dest, name}){
            await _aggregate(path, mapping, {commit, state}, {fetch, dest, name})
        },
        async fetchOne({commit, state}, {id, fetch, dest}){
            await _fetchOne(path, {commit, state}, {id, fetch, dest})
        },
        async fetch({commit, state}, {fetch, dest, pagination, query}){
            await _fetch(path, mapping, {commit, state}, {fetch, dest, pagination, query})
        },
        async post({commit, dispatch, state}, {from, fetch, dest, go, data}){
            await _post(path, {commit, dispatch, state}, {computed, from, fetch, dest, go, data})
        },
        async patch({commit, state, dispatch}, {from, fetch, dest, data}){
            await _patch(path, {commit, state, dispatch}, {computed, from, fetch, dest, data})
        },
        async save({dispatch, state}, {from, fetch, dest, go, data}){
            await _save({dispatch, state}, {from, fetch, dest, go, data})
        },
        async patchField({commit, dispatch}, {id, field, value, fetch, dest}){
            await _patchField(path, {commit, dispatch}, {id, field, value, fetch, dest})
        }, 
        async delete({commit}, {id, dest}){
            await _delete(path, {commit}, {id, dest})
        }
    }
}

export {createApiStore}
