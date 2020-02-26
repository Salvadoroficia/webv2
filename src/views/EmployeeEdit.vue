<template>
    <div>
        <h1>Empledado</h1>
        <form-generator @input="save()" namespace="employee" item="item" :schema="schema" :back="true"></form-generator>
    </div>
</template>

<script>
import FormGenerator from '../components/formifyv3/FormGenerator'
import TEAReference from '../components/TEAReference.vue'

export default {
    created(){
        this.$store.commit('employee/resetItem', 'item')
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
                    required: true,
                    regex: /.+/,
                    errorMsg: 'El campo es obligatorio',
                },
                surname: {
                    placeholder: 'Apellidos',
                    component: 'StringField',
                    required: true,
                    regex: /.+/,
                    errorMsg: 'El campo es obligatorio',
                },
                email: {
                    placeholder: 'email',
                    component: 'StringField',
                    required: true,
                    errorMsg: 'El campo es obligatorio',
                    readOnly: true
                },
                email_repeat: {
                    placeholder: 'Repite el email',
                    component: 'StringField',
                    readOnly: true,
                    depends: (item) => item.email === item.email_repeat,
                    errorMsg: 'El email debe coincidir con el introducido anteriormente',
                },
                role:{
                    component: 'SelectField',
                    placeholder: 'Rol',
                    opts: {
                        options: [
                            {
                                value: 'trabajadoraSocial', text: 'Trabajadora social'
                            },
                            {
                                value: 'terapeuta', text: 'Terapeuta'
                            },
                            {
                                value: 'terapeuta-coordinadora', text: 'Terapeuta coordinadora'
                            },
                            {
                                value: 'terapeuta-directora-tecnica', text: 'Directora técnica'
                            },
                            {
                                value: 'contabilidad', text: 'Contabilidad'
                            },
                            {
                                value: 'administrativa', text: 'Administrativa'
                            }
                        ],
                    }
                },                
                phone:{
                    placeholder: 'Número de teléfono',
                    component: 'StringField',
                    regex: /\d*/
                },
                car: {
                    placeholder: 'Matrícula de coche',   
                    component: 'StringField',
                    show: (x) => x.role.startsWith('terapeuta'),
                    required: (x) => x.role.startsWith('terapeuta'),
                    errorMsg: 'El campo es obligatorio'
                },
                teas: {
                    placeholder: 'Usuarios',
                    component: TEAReference,
                    multiple: true
                },
                sede: {
                    component: 'SelectField',
                    placeholder: 'Sede',
                    show: (x) => x.role.startsWith('terapeuta'),
                    required: (x) => x.role.startsWith('terapeuta'),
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
                }
            }
        }
    },
    methods: {
        fetchData(id){            
            this.$store.dispatch('employee/fetchOne', {id, fetch: 'fetchOne', dest: 'item'})
        },
        save(){
            this.$store.dispatch('employee/save', {from: 'item'})
        }
    }
}
</script>