<template>
    <div>
        <form-generator @input="save()" 
                        :tag="'item'" 
                        :back="true"
                        :schema="schema" 
                        :itemGetter="'tea/item'"
                        :getter="'tea/getModel'" 
                        :mutation="'tea/updateModel'">
        </form-generator>
    </div>
</template>

<script>
import FormGenerator from '../components/formify/FormGenerator'
import StringField from '../components/formify/String'
import ParentReference from '../components/ParentReference'
//import TherapistReference from '../components/EmployeeReference'
import TherapistReference from '../components/TherapistReference'
import DateField from '../components/formify/Date'

export default {
    created(){
        this.$store.commit('tea/resetItem', 'item')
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
                dateOfBirth:{
                    placeholder: 'Fecha de nacimiento',
                    component: DateField,
                    opts: {
                        initialView: "year"
                    }
                },
                father: {
                    placeholder: 'Padre',
                    component: ParentReference
                },
                mother: {
                    placeholder: 'Madre',
                    component: ParentReference
                },
                therapists: {
                    placeholder: 'Terapeutas',
                    component: TherapistReference
                }
            }
        }
    },
    methods: {
        fetchData(_id){            
            this.$store.dispatch('tea/fetchOne', {_id, fetch: 'fetchOne', tag: 'item'})
        },
        save(){
            this.$store.dispatch('tea/save', {tag: 'item'})
        }
    }
}
</script>