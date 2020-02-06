<template>
    <div class="ml-3">
        <b-form :inline="opts.inline">
        <div v-for="key in keys" :key="key">
            <b-form-group v-show="show(schema[key].show)"
                :label="schema[key].placeholder"
            >
                <component  class="mr-3"
                            :id="id"
                            :namespace="namespace"
                            :readOnly="schema[key].readOnly"
                            :clicked="clicked"
                            :item="item"
                            :field="key" 
                            :arrayName="arrayName"
                            :subDocName="subDocName"
                            :index="index"
                            :required="required(schema[key].required)"
                            :regex="schema[key].regex"
                            :errorDepends="depends(schema[key].depends)"
                            :errorMsg="schema[key].errorMsg"
                            :is="schema[key].component" 
                            :opts="schema[key].opts">
                </component>
            </b-form-group>
        </div>
        </b-form>
    </div>    
</template>

<script>

export default {
    props: ['id', 'field', 'namespace', 'item', 'opts', 'index', 'clicked', 'arrayName'],    
    computed: {
        subDocName(){
            if(!this.arrayName){
                return this.field
            }else{
                return undefined
            }
        },
        schema(){
            return this.opts.schema
        },
        keys(){
            return Object.keys(this.schema)
        }
    },
    methods: {
        depends(d){
            if(d === undefined) return false
            const item = this.$store.getters[this.namespace + '/item'](this.item)
            return !d(item)
        },
        required(r){
            if(r === undefined) return false
            if(r === true) return true
            if(r === false) return false
            const item = this.$store.getters[this.namespace + '/item'](this.item)
            return r(item)
        },
        show(s){
            if(s === undefined) return true
            if(s === true) return true
            if(s === false) return false
            const item = this.$store.getters[this.namespace + '/item'](this.item)
            return s(item)
        }
    }
}
</script>

<style scoped>
    
</style>