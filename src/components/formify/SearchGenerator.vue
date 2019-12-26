<template>
    <div>
        <!--<h3>Criterios de búsqueda</h3>-->
        <b-button v-b-toggle.collapse-search variant="primary">Criterios de búsqueda</b-button>
        <b-button variant="danger" v-if="createName" @click="$router.push({name: createName})">
            Crear
        </b-button>
        <b-collapse id="collapse-search" class="mt-2">
            <form-generator @input="fetchData()" :tag="search" 
                                                :clean="true"
                                                :resetMutation="namespace + '/resetItem'"
                                                buttonTitle="Buscar"
                                                :schema="schema" 
                                                :getter="getter"
                                                :itemGetter="itemGetter" 
                                                :mutation="mutation">
            <template v-slot>
                <!--<b-button variant="danger" v-if="createName" @click="$router.push({name: createName})">
                    Crear
                </b-button>
                -->     
            </template>
            </form-generator>
        </b-collapse>
        <h3>Resultados de búsqueda</h3>
        <div v-for="item in itemList" :key="item._id">
            <slot v-bind:item="item"></slot> 
        </div>
        <b-button pill v-if="page > 1" @click="minus()">-</b-button>página {{page}}<b-button pill @click="more()">+</b-button>
    </div>
</template>

<script>
import FormGenerator from './FormGenerator'

export default {
    props: ['namespace', 'schema', 'search', 'items', 'createName'], 
    created(){
        this.$store.commit(this.namespace + '/resetItem', this.search)
        this.fetchData()
    },
    components: {
        FormGenerator
    },
    computed: {
        page(){
            return this.$store.getters[this.itemGetter](this.search).page
        },
        fetch(){return this.namespace + '/fetch'},
        getter(){ return this.namespace + '/getModel'},
        mutation(){return this.namespace + '/updateModel'},
        itemsGetter(){return this.namespace + "/items"},
        itemGetter(){return this.namespace + "/item"},
        itemList(){
            return this.$store.getters[this.itemsGetter](this.items)
        }
    },
    methods: {
        more(){
            this.$store.commit(this.mutation, {tag: this.search, name: 'page', value: this.page + 1})
            this.fetchData(true)
        },
        minus(){
            this.$store.commit(this.mutation, {tag: this.search, name: 'page', value: this.page - 1})
            this.fetchData(true)
        },
        fetchData(pagination){
            if(pagination){
                this.$store.dispatch(this.fetch, {fetch: this.search, tag: this.items, pagination: true})
            }else{
                this.$store.dispatch(this.fetch, {fetch: this.search, tag: this.items})
            }
        }
    }
}
</script>