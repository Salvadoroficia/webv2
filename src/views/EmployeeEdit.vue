<template>
    <div>
        <form-generator @input="save()" 
                        :tag="'item'" 
                        :back="true"
                        :schema="schema" 
                        :itemGetter="'employee/item'"
                        :getter="'employee/getModel'" 
                        :mutation="'employee/updateModel'">
        </form-generator>
    </div>
</template>

<script>
import FormGenerator from '../components/formify/FormGenerator'
import StringField from '../components/formify/String'
import SelectInput from '@/components/formify/Select'
import TEAReference from '../components/TEAReference.vue'

export default {
    created(){
        this.$store.commit('employee/resetItem', 'item')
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
                    required: true,
                    regex: /.+/,
                    errorMsg: 'El campo es obligatorio',
                },
                surname: {
                    placeholder: 'Apellidos',
                    component: StringField,
                    required: true,
                    regex: /.+/,
                    errorMsg: 'El campo es obligatorio',
                },
                email: {
                    placeholder: 'email',
                    component: StringField,
                    required: true,
                    errorMsg: 'El campo es obligatorio',
                    readOnly: true
                },
                emailRepeat: {
                    placeholder: 'Repite el email',
                    component: StringField,
                    readOnly: true,
                    depends: (item) => item.email === item.emailRepeat,
                    errorMsg: 'El email debe coincidir con el introducido anteriormente',
                },
                role:{
                    component: SelectInput,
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
                                value: 'terapeuta-jefa', text: 'Directora técnica'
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
                    component: StringField,
                    regex: /\d*/
                },
                car: {
                    placeholder: 'Matrícula de coche',   
                    component: StringField,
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
                    component: SelectInput,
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
        fetchData(_id){            
            this.$store.dispatch('employee/fetchOne', {_id, fetch: 'fetchOne', tag: 'item'})
        },
        save(){
            this.$store.dispatch('employee/save', {tag: 'item'})
        }
    }
}
</script>