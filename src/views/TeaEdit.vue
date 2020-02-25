<template>
    <div>
        <form-generator @input="save()" namespace="tea" item="item" :back="true" :schema="schema"></form-generator>
    </div>
</template>

<script>
import FormGenerator from '../components/formifyv3/FormGenerator'
import ParentReference from '../components/ParentReference'
import School from '../components/School'

export default {
    created(){
        this.$store.commit('tea/resetItem', 'item')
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
                sede: {
                    component: 'SelectField',
                    placeholder: 'Sede',
                    required: true,
                    errorMsg: 'El campo es obligatorio',
                    opts: {
                        options: [
                            {
                                value: 'murcia', text: 'Murcia'
                            },
                            {
                                value: 'cartagena', text: 'Cartagena'
                            },
                            {
                                value: 'puertoLumbreras', text: 'Puerto Lumbreras'
                            },
                            {
                                value: 'aguilas', text: 'Águilas'
                            },
                        ],
                    }
                },
                date_of_birth:{
                    placeholder: 'Fecha de nacimiento',
                    component: 'DateField',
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
                school: {
                    placeholder: 'Centro escolar',
                    component: School
                }
            }
        }
    },
    methods: {
        fetchData(id){            
            this.$store.dispatch('tea/fetchOne', {id, fetch: 'fetchOne', dest: 'item'})
        },
        save(){
            this.$store.dispatch('tea/save', {from: 'item'})
        }
    }
}
</script>