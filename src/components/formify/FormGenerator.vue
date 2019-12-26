<template>
    <div>
        <div v-for="key in keys" :key="key">
            <b-form-group v-show="show(schema[key].show)"
                :label="schema[key].placeholder"
            >
                <component  :_id="_id"
                            :readOnly="schema[key].readOnly"
                            :clicked="clicked"
                            :getter="schema[key].getter || getter"
                            :mutation="schema[key].mutation || mutation"
                            :tag="tag"
                            :name="key" 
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
        <b-button style="float: right;" variant="outline-primary" :disabled="isPosting" @click="onSubmit">{{buttonTitle || 'Guardar'}}</b-button>
        <slot></slot>
    </div>    
</template>

<script>

export default {
    props: ['tag', 'schema', 'getter', 'mutation', 'posting', 'itemGetter', 
            'buttonTitle', 'back', 'clean', 'resetMutation'],    
    data(){
        return {
            clicked: false
        }
    },
    computed: {
        _id(){
            return this.$store.getters[this.itemGetter](this.tag)._id
        },
        isNotValid(){
            return !this.isValid
        },
        isValid(){
            const item = this.$store.getters[this.itemGetter](this.tag)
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
            this.$store.commit(this.resetMutation, this.tag)
        },
        depends(d){
            if(d === undefined) return false
            const item = this.$store.getters[this.itemGetter](this.tag)
            return !d(item)
        },
        required(r){
            if(r === undefined) return false
            if(r === true) return true
            if(r === false) return false
            const item = this.$store.getters[this.itemGetter](this.tag)
            return r(item)
        },
        show(s){
            if(s === undefined) return true
            if(s === true) return true
            if(s === false) return false
            const item = this.$store.getters[this.itemGetter](this.tag)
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