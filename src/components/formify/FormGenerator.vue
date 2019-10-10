<template>
    <div>
        <ValidationObserver ref="observer" v-slot="{ invalid, validate }">
            <div v-for="key in keys" :key="key">
                <ValidationProvider :name="schema[key].name" :rules="schema[key].rule || ''" v-slot="{ validate, errors }">                    
                    <b-form-group
                        :label="schema[key].placeholder"
                        :invalid-feedback="schema[key].errorMsg"
                        :state="state(errors)"
                    >
                        <component :getter="getter"
                                   :validate="validate"
                                   @input="debounce()"
                                   :mutation="mutation"
                                   :name="key" 
                                   :vid="key"
                                   :placeholder="schema[key].placeholder" 
                                   :is="schema[key].component" 
                                   :opts="schema[key].opts" 
                                   :state="state(errors)"></component>
                    </b-form-group>
                </ValidationProvider>
            </div>
            <b-button :disabled="invalid || isPosting" @click="onSubmit">Submit</b-button>
        </ValidationObserver>
    </div>    
</template>

<script>
//import debounce from 'lodash.debounce'

export default {
    props: ['schema', 'getter', 'mutation', 'debounceTime', 'posting'],
    /*created(){
        this.stream = debounce(async ()=>{
            if(await this.$refs.observer.validate()){
                this.$emit('debounce')
            }
        }, this.debounceTime || 3000)
    },
    destroyed(){
        this.stream.cancel()
    },*/
    mounted(){
        //this.$refs.observer.validate()
    },
    computed: {
        keys(){
            return Object.keys(this.schema)
        },
        isPosting(){
            return this.$store.getters[this.posting]
        }
    },
    methods: {
        debounce(){
            //this.stream()
        },
        state(errors){
            return errors.length === 0? true: false
        },
        async onSubmit(){
            if(await this.$refs.observer.validate()){
                //this.stream.cancel()
                this.$emit('input')
            }
        }
    }
}
</script>

<style scoped>
    
</style>