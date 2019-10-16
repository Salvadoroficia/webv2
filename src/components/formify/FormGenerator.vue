<template>
    <div>
        <div v-for="key in keys" :key="key">
            <b-form-group
                :label="schema[key].placeholder"
            >
                <component  :module_="module_"
                            :clicked="clicked"
                            :getter="getter"
                            :mutation="mutation"
                            :name="key" 
                            :regex="schema[key].regex"
                            :errorMsg="schema[key].errorMsg"
                            :is="schema[key].component" 
                            :opts="schema[key].opts">
                </component>
            </b-form-group>
        </div>
        <b-button :disabled="isPosting" @click="onSubmit">Submit</b-button>
    </div>    
</template>

<script>

export default {
    props: ['module_', 'search', 'schema', 'getter', 'mutation'],    
    data(){
        return {
            clicked: false
        }
    },
    computed: {
        isNotValid(){
            return !this.isValid
        },
        isValid(){
            //const item = this.$store.getters[this.module_ + '/item']
            const type = this.search ? 'search': 'item'
            const item = this.$store.getters[this.module_ + '/' + type]
            for(let key of Object.keys(this.schema)){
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
            return this.$store.getters[this.module_ + '/posting']
        }
    },
    methods: {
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