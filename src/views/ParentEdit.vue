<template>
    <div>
        <form-generator @input="save()" namespace="parent" :back="true" item="item" :schema="schema"></form-generator>
    </div>
</template>

<script>
import FormGenerator from '../components/formifyv3/FormGenerator'

export default {
    created(){
        this.$store.commit('parent/resetItem', 'item')
        const id = this.$route.params.id
        if(id){
            this.fetchData(id)
        }
    },
    components: {
        FormGenerator
    },
    data(){
        return {
            schema: {
                name: {
                    placeholder: 'Nombre',
                    component: 'StringField',
                    regex: /.+/,
                    errorMsg: 'El campo es obligatorio',
                },
                surname: {
                    placeholder: 'Apellidos',
                    component: 'StringField',
                    regex: /.+/,
                    errorMsg: 'El campo es obligatorio',
                },
                phone: {
                    placeholder: 'Teléfono',
                    component: 'StringField',
                    regex: /.*/
                }
            }
        }
    },
    methods: {
        fetchData(id){            
            this.$store.dispatch('parent/fetchOne', {id, fetch: 'fetchOne', dest: 'item'})
        },
        save(){
            this.$store.dispatch('parent/save', {from: 'item'})
        }
    }
}
</script>