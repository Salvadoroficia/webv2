<template>
    <div>
        <button @click="handle1()">fetch</button>
        <form-generator :getter="model.getter" :mutation="model.mutation" :schema="model.schema" @input="handleModel()"></form-generator>
    </div>
</template>

<script>
import axios from 'axios'
import FormGenerator from '../components/formify/FormGenerator'
import DatePicker from '../components/formify/Date'
import Text from '../components/formify/Text'

const JWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjb29yZEBrLmVzIiwicm9sZSI6ImplZmEiLCJzZWRlIjoiY2FydGFnZW5hIiwiaWF0IjoxNTY4NDQ5OTUwfQ.7DU2w8B6v-JgUKAdOWCRP8FrlHL7EYIUgepLXebLqwg'

export default {
    data: function(){
        return {
            model: {
                getter: 'memorandum/getModel',
                mutation: 'memorandum/updateModel',
                schema: {
                    date: {
                        component: DatePicker,
                        name: 'fecha'
                    },
                    text: {
                        component: Text,
                        errorMsg: 'El campo es obligatorio',
                        rule: 'required',
                        name: 'texto',
                        opts: {rows: "7"}, 
                    }
                }
            },
        }
    },
    components: {
        FormGenerator
    },
    methods: {
        async handleModel(){
            const model = {...this.$store.getters['memorandum/item']}
            console.log(model)
            //model.author = 'miguel'
            //model.date = model.date || new Date()
            //model.tea_id = this.$route.params._id
            if(!model._id){
                await this.$store.dispatch('memorandum/post', model)
            }else{
                await this.$store.dispatch('memorandum/patch', {_id: model._id, body: model})
            }
            //this.$store.commit('memorandum/resetModel')
        },
        async handle1(){
            const response = await axios.get('http://localhost:3000/api/protected/test', {
                        headers: {Authorization: "Bearer " + JWT}
            })
            console.log(response.data)
        }
    }
}
</script>