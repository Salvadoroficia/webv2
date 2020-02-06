<template>
    <div>
        <b-button v-b-toggle.collapse-search variant="primary">Criterios de búsqueda</b-button>
        <b-button variant="danger" v-if="createName" @click="$router.push({name: createName})">
            Crear
        </b-button>
        <b-collapse id="collapse-search" class="mt-2">
            <form-generator @input="fetchData()" :clean="true" :namespace="namespace" :item="search" :schema="schema"></form-generator>
        </b-collapse>
        <h3>Resultados de búsqueda</h3>
        <div v-for="item in itemList" :key="item.id">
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
        //getter(){ return this.namespace + '/getModel'},
        mutation(){return this.namespace + '/updateField'},
        itemsGetter(){return this.namespace + "/items"},
        itemGetter(){return this.namespace + "/item"},
        itemList(){
            return this.$store.getters[this.itemsGetter](this.items)
        }
    },
    methods: {
        more(){
            this.$store.commit(this.mutation, {dest: this.search, field: 'page', value: this.page + 1})
            this.fetchData(true, {page: this.page + 1})
        },
        minus(){
            this.$store.commit(this.mutation, {dest: this.search, field: 'page', value: this.page - 1})
            this.fetchData(true, {page: this.page - 1})
        },
        fetchData(pagination, query){
            if(pagination){
                this.$store.dispatch(this.fetch, {fetch: this.search, dest: this.items, pagination: true, query})
            }else{
                this.$store.dispatch(this.fetch, {fetch: this.search, dest: this.items, query})
            }
        }
    }
}
</script>