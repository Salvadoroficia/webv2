<template>
    <div>
        <form-generator @input="fetchData()" :tag="search" 
                                             :schema="schema" 
                                             :getter="getter" 
                                             :mutation="mutation">
        </form-generator>
        <div v-for="item in itemList" :key="item._id">
            <slot v-bind:item="item"></slot> 
        </div>
    </div>
</template>

<script>
import FormGenerator from './FormGenerator'

export default {
    props: ['namespace', 'schema', 'search', 'items'], 
    created(){
        this.$store.commit(this.namespace + '/resetItem', this.search)
        this.fetchData()
    },
    components: {
        FormGenerator
    },
    computed: {
        fetch(){return this.namespace + '/fetch'},
        getter(){ return this.namespace + '/getModel'},
        mutation(){return this.namespace + '/updateModel'},
        itemsGetter(){return this.namespace + "/items"},
        itemList(){
            return this.$store.getters[this.itemsGetter](this.items)
        }
    },
    methods: {
        fetchData(){
            console.log(this.fetch, this.search, this.items)
            this.$store.dispatch(this.fetch, {fetch: this.search, tag: this.items})
        }
    }
}
</script>