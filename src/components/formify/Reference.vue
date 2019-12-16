<template>
    <div>
        <span class="text-danger">{{error ? errorMsg : ''}}</span>
        <b-button style="float: right;" @click="handle()">Buscar</b-button>
        <div v-for="item in x" :key="item._id">
            <slot v-bind="{item, removeItem: handleRemove, showRemove: true}"></slot>
            <!--<slot v-bind:item="item" v-bind:removeItem="handleRemove"></slot>-->
            <!--<b-button @click="handleRemove(item)">borrar</b-button>-->
        </div>
        <b-modal v-model="show" :hide-footer="true">
            <search-generator 
                          :namespace="opts.namespace"
                          :search="opts.search" 
                          :items="opts.items"
                          :schema="opts.schema" 
            >
                <template v-slot="{item}">
                    <b-card class="mt-2" style="cursor: pointer" >
                        <div @click="handleSelection(item)" class="name">
                            <slot v-bind="{item, showRemove: false}"></slot>
                            <!--<slot v-bind:item="item"></slot>-->
                        </div>    
                    </b-card>
                </template>
            </search-generator>
        </b-modal>
    </div>
</template>

<script>
import SearchGenerator from './SearchGenerator'

export default {
    props: ['tag', 'name', 'getter', 'mutation', 'opts', 'errorMsg', 'required', 'clicked'],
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
            if(this.opts.multiple){
                return this.$store.getters[this.getter](this.tag, this.name) || []
            }else{
                let v = this.$store.getters[this.getter](this.tag, this.name)
                if(v)
                    return [v]
                else 
                    return []
            }
        },
        error(){
            const x = this.$store.getters[this.getter](this.tag, this.name)
            return this.clicked && x === null && this.required
        },
    },
    methods: {
        handle(){
            this.show = true
        },
        handleSelection(v){
            if(this.opts.multiple){
                if(this.x.map(x=>x._id).includes(v._id)) return
                let w = [...this.x, v]
                this.$store.commit(this.mutation, {tag: this.tag, name: this.name, value: w})
            }else{
                this.$store.commit(this.mutation, {tag: this.tag, name: this.name, value: v})
            }
            this.show = false
        },
        handleRemove(item){
            if(this.opts.multiple){
                console.log(this.x, item)
                let w = this.x.filter(x=>x._id !== item._id)
                this.$store.commit(this.mutation, {tag: this.tag, name: this.name, value: w})
            }else{
                this.$store.commit(this.mutation, {tag: this.tag, name: this.name, value: null})
            }
        }
    }
}
</script>