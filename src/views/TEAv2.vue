<template>
    <div>
        <search-generator :namespace="'tea'"
                          :search="'search'" 
                          :items="'items'"
                          :schema="search.schema" 
        >
            <template v-slot="{item}">
                <b-card class="mt-2" style="cursor: pointer" >
                    <div @click="select(item._id)" class="name">{{item.name + ' ' + item.surname}}</div>    
                </b-card>
            </template>
        </search-generator>
    </div>   
</template>


<script>
import SearchGenerator from '@/components/formify/SearchGenerator'
import StringInput from '@/components/formify/String'
import SelectInput from '@/components/formify/Select'
import ParentReference from '@/components/ParentReference'
//import Reference from '@/components/formify/Reference'
import dayjs from 'dayjs'
import { getUserData } from './../user'

export default {
    components: {
        SearchGenerator,
    },
    computed: {
        therapistId(){
            return getUserData('therapistId')
        }
    },
    methods: {
        select(_id){
            //this.$store.commit('memorandum/reset')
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
        orderOptions: [
            {
                value: '-surname', text: 'Apellido descendente'
            },
            {
                value: 'surname', text: 'Apellido ascendente'
            },
        ],
        search: {
            posting: 'tea/posting',
            getter: 'tea/getModel',
            mutation: 'tea/updateModel',
            schema: {
                surname: {
                    component: StringInput,
                    placeholder: 'Apellido',
                    regex: /(....*|^$)/,
                    errorMsg: 'Al menos tres caracteres'
                },
                sort: {
                    component: SelectInput,
                    placeholder: 'Criterio de ordenación',
                    opts: {
                        options: [
                            {
                                value: '-surname', text: 'Apellido descendente'
                            },
                            {
                                value: 'surname', text: 'Apellido ascendente'
                            },
                        ],
                    }
                },
                father: {
                    component: ParentReference,
                    placeholder: 'Padre'
                },/*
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
                },*/
            }   
        }
    }
  }
}
</script>

<style scoped lang="scss">


</style>