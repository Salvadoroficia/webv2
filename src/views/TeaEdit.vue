<template>
    <div>
        <div v-if="loading">
            loading...
        </div>
        <div v-else>
            <form-generator :getter="model.getter" :mutation="model.mutation" :schema="model.schema" :posting="model.posting"
                            @input="handleModel()"></form-generator>
        </div>
    </div>   
</template>

<script>
import FormGenerator from '../components/formify/FormGenerator'
import DatePicker from '../components/formify/Date'
import StringField from '../components/formify/String'

export default {
    components: {
        FormGenerator
    },
    computed: {
        loading(){
            return false
            //return this.$store.state.tea.loading
        }
    },
    data: function(){
    return {
        name: 'tea',
        fields: ['name', 'surname', 'dateOfBirth'],
        model: {
            getter: 'tea/getModel',
            mutation: 'tea/updateModel',
            posting: 'tea/posting',
            schema: {
                name: {
                    component: StringField,
                    rule: 'required',
                    errorMsg: 'El campo es obligatorio',
                    name: 'nombre',
                    placeholder: 'Nombre'
                },
                surname: {
                    component: StringField,
                    errorMsg: 'El campo es obligatorio',
                    rule: 'required',
                    name: 'apellido',
                    placeholder: 'Apellidos'
                },
                dateOfBirth: {
                    component: DatePicker,
                    name: 'fechaNacimiento',
                    placeholder: 'Fecha de nacimiento'
                }
            }
        }
    }
  },
  created(){
      this.$store.commit('tea/resetModel')
      if(this.$route.params._id){
        //this.$store.commit('tea/resetModel')
        this.$store.dispatch('tea/fetchOneAndEdit', {_id: this.$route.params._id, query: {fields: this.fields}})
      }else{
          //this.$store.commit('tea/resetModel')
      }
  },
  methods: {
    async handleDebounced(){
        const model = {...this.$store.getters['tea/item']}
        this.$store.dispatch('tea/save', model)
    },
    async handleModel(){
        const model = {...this.$store.getters['tea/item']}
        this.$store.dispatch('tea/save', model)
        //this.$store.commit('tea/resetModel')
    }
  }
}
</script>

<style scoped lang="scss">

</style>