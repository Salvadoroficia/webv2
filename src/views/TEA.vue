<template>
    <div>        
        <view-generator :name="name" :fields="fields" :search="search" :orderOptions="orderOptions">
            <template v-slot:displayItem="{item}">
                <b-card class="mt-2" style="cursor: pointer" >
                    <div @click="select(item._id)" class="name">{{item.name + ' ' + item.surname}}</div>
                    <div v-show="selected === item._id">
                        <hr>
                        <ul>
                            <li><router-link :to="{name: 'memorandum', params: {tea_id: item._id, therapistId}, query: query()}">Escribir en el memorándum</router-link></li>
                            <li><router-link :to="{name: 'memorandum2', params: {tea_id: item._id}, query: query()}">Leer el memorándum</router-link></li>                            
                            <li><router-link :to="{name: 'teaEdit', params: {_id: item._id}}">Editar hoja de asociado</router-link></li>
                        </ul>
                    </div>
                </b-card>
            </template>
        </view-generator>
    </div>   
</template>

<script>
import ViewGenerator from './ViewGenerator'
import StringInput from '@/components/formify/String'
import School from '@/components/School'
import Reference from '@/components/formify/Reference'
import dayjs from 'dayjs'
import { getUserData } from './../user'
import latinize from 'latinize'

export default {
    components: {
        ViewGenerator,
    },
    computed: {
        therapistId(){
            return getUserData('therapistId')
            //return this.$store.state.therapistId
        }
    },
    methods: {
        select(_id){
            this.$store.commit('memorandum/reset')
            this.selected = _id
        },
        query(){
            const dd = dayjs().day()
            const monday = dayjs().startOf('day').add(-dd+1, 'day')
            const friday = monday.add(5, 'day')
            const dateInit = monday.toISOString() // format('YYYY-MM-DD')
            const dateEnd = friday.toISOString() // format('YYYY-MM-DD')
            return {dateInit, dateEnd, sort: 'date'}
        }
    },
    data: function(){
    return {
        selected: null,
        name: 'tea',
        fields: ['name', 'surname'],
        orderOptions: [
            {
                value: '-surname', text: 'Apellido descendente'
            },
            {
                value: 'surname', text: 'Apellido ascendente'
            },
        ],
        search: {
            //module_: 'tea',
            item: 'tea/search',
            posting: 'tea/posting',
            getter: 'tea/getSearch',
            mutation: 'tea/updateSearch',
            schema: {
                surname: {
                    component: StringInput,
                    placeholder: 'Apellido',
                    name: 'surname',
                    regex: /(....*|^$)/,
                    errorMsg: 'Al menos tres caracteres',
                    map: (v) => latinize(v)
                },
                school: {
                    placeholder: 'Centro escolar',
                    component: School
                    //creo que no es necesario el campo name
                },
                father: {
                    component: Reference, //probar con parentreference
                    placeholder: 'Padre',
                    opts: {
                        item: 'parent/search',     
                        //multiple: true,                   
                        schema: {
                            surname: {
                                component: StringInput,
                                placeholder: 'Apellido',
                                name: 'surname',
                                regex: /(....*|^$)/,
                                errorMsg: 'Al menos tres caracteres',
                                map: (v) => latinize(v)
                            }
                        },
                        getter: 'parent/getSearch',
                        mutation: 'parent/updateSearch'
                    },
                    map: (v) => v._id
                },
                minAge: {
                    component: StringInput,
                    placeholder: 'Mayor o igual que',
                    name: 'minAge',
                    regex: /\d{1,2}/,
                    errorMsg: 'El campo es numérico',
                    map: (v) => dayjs().startOf('day').subtract(parseInt(v), 'year').toISOString()
                },
                maxAge: {
                    component: StringInput,
                    placeholder: 'Menor o igual que',
                    name: 'maxAge',
                    regex: /\d{1,2}/,
                    errorMsg: 'El campo es numérico',
                    map: (v) => dayjs().startOf('day').subtract(parseInt(v) + 1, 'year').toISOString()
                },
            }   
        }
    }
  }
}
</script>

<style scoped lang="scss">


</style>