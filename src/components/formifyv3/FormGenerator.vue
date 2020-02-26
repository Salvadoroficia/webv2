<template>
    <div>
        <div v-for="key in keys" :key="key">
            <b-form-group v-show="show(schema[key].show)" class="form-group mb-0"
                :label="schema[key].placeholder"                               
            >
                <component  :id="id"
                            :namespace="namespace"
                            :multiple="schema[key].multiple"
                            :readOnly="schema[key].readOnly"
                            :clicked="clicked"
                            :item="item"
                            :field="key" 
                            :required="required(schema[key].required)"
                            :regex="schema[key].regex"
                            :errorDepends="depends(schema[key].depends)"
                            :errorMsg="schema[key].errorMsg"
                            :is="schema[key].component" 
                            :opts="schema[key].opts">
                </component>
            </b-form-group>
        </div>
        <b-button v-if="clean" variant="warning" @click="reset()">Limpiar</b-button>
        <b-button v-if="back" variant="warning" @click="$router.go(-1)">Atrás</b-button>
        <b-button variant="outline-primary" :disabled="isPosting" @click="onSubmit">{{buttonTitle || 'Guardar'}}</b-button>
        <slot></slot>
    </div>    
</template>

<script>

export default {
    props: ['namespace', 'item', 'schema', 'posting', 'buttonTitle', 'back', 'clean'],    
    data(){
        return {
            clicked: false
        }
    },
    computed: {
        id(){
            return this.$store.getters[this.namespace + '/item'](this.item).id
        },
        isNotValid(){
            return !this.isValid
        },
        isValid(){
            const item = this.$store.getters[this.namespace + '/item'](this.item)
            for(let key of Object.keys(this.schema)){
                if(this.depends(this.schema[key].depends))
                    return false
                if(this.required(this.schema[key].required) && (item[key] === undefined || item[key] === null ||item[key] === '' ))
                   return false 
                if(this.schema[key].regex){
                    if(!this.schema[key].regex.test(item[key] || '')){
                        return false
                    }
                }
            }
            return true
        },
        keys(){            
            return Object.keys(this.schema)
        },
        isPosting(){
            return this.posting && this.$store.getters[this.posting]
        }
    },
    methods: {
        reset(){
            this.$store.commit('resetItem', this.item)
        },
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
        },
        async onSubmit(){
            this.clicked = true
            if(this.isValid)
                this.$emit('input')
        }
    }
}
</script>

<style scoped>

</style>