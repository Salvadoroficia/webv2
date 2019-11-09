<template>
    <div>
        <b-button @click="handle()">buscar</b-button>
        {{JSON.stringify(x)}}
        <b-modal v-model="show">
            <search-generator :item="opts.item" 
                              :schema="opts.schema"
                              :getter="opts.getter"
                              :mutation="opts.mutation"
                              @selection="handleSelection($event)"
                              >                
            </search-generator>
        </b-modal>
    </div>
</template>

<script>
import SearchGenerator from './SearchGenerator'

export default {
    props: ['name', 'getter', 'mutation', 'opts'],
    components: {
        SearchGenerator
    },
    data: ()=>{
        return {
            show: false
        }
    },
    computed: {
        x(){
            return this.$store.getters[this.getter](this.name)
        }
    },
    methods: {
        handle(){
            this.show = true
        },
        handleSelection(v){
            this.$store.commit(this.mutation, {name: this.name, value: v})
            this.show = false
        }
    }
}
</script>