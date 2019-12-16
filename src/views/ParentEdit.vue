<template>
    <div>
        <form-generator @input="save()" 
                        :tag="'item'" 
                        :back="true"
                        :schema="schema" 
                        :itemGetter="'parent/item'"
                        :getter="'parent/getModel'" 
                        :mutation="'parent/updateModel'">
        </form-generator>
    </div>
</template>

<script>
import FormGenerator from '../components/formify/FormGenerator'
import StringField from '../components/formify/String'

export default {
    created(){
        this.$store.commit('parent/resetItem', 'item')
        const _id = this.$route.params._id
        if(_id){
            this.fetchData(_id)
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
                    component: StringField,
                    regex: /.+/,
                    errorMsg: 'El campo es obligatorio',
                },
                surname: {
                    placeholder: 'Apellidos',
                    component: StringField,
                    regex: /.+/,
                    errorMsg: 'El campo es obligatorio',
                },
                phone: {
                    placeholder: 'Teléfono',
                    component: StringField,
                    regex: /.*/
                }
            }
        }
    },
    methods: {
        fetchData(_id){            
            this.$store.dispatch('parent/fetchOne', {_id, fetch: 'fetchOne', tag: 'item'})
        },
        save(){
            this.$store.dispatch('parent/save', {tag: 'item'})
        }
    }
}
</script>