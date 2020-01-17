<template>
    <div>
        <h1>Listado de usuarios</h1>
        <search-generator :namespace="'tea'"
                          :search="'search'" 
                          :items="'items'"
                          :schema="search.schema" 
                          :createName="'teaEdit'"
        >
            <template v-slot="{item}">
                <b-card class="mt-2" style="cursor: pointer" >
                    <div class="name">
                        <span>{{item.name + ' ' + item.surname}}</span>
                        <b-dropdown style="float: right" text="Acciones">
                            <b-dropdown-item href="#" v-for="action in actions" :key="action.code">
                                <span @click="select(item._id, action.code)">{{action.text}}</span>
                            </b-dropdown-item>
                        </b-dropdown>
                    </div>    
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
import School from '@/components/School'
import { getUserData } from './../user'

export default {
    components: {
        SearchGenerator,
    },
    computed: {
        therapistId(){
            return getUserData('therapistId')
        },
        role(){
            return getUserData('role')
        },
        actions(){
            return [
            {
                text: 'Editar usuario',
                code: 'edit',
                roles: ['admin', 'terapeuta']
            }
            ].filter(x => x.roles.includes(this.role))
        }
    },
    methods: {
        select(_id, code){
            this.$store.commit('memorandum/reset')
            if(code === 'edit'){
                this.$router.push({name: 'teaEdit', params: {_id}})
            }
            //this.selected = _id
        }
    },
    data: function(){
    return {
        selected: null,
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
                school: {
                    component: School,
                    placeholder: 'Centro escolar'
                },
                father: {
                    component: ParentReference,
                    placeholder: 'Padre'
                },
                minAge: {
                    component: StringInput,
                    placeholder: 'Mayor o igual que',
                    name: 'minAge',
                    regex: /\d{0,2}/,
                    errorMsg: 'El campo es numérico',
                    //map: (v) => dayjs().startOf('day').subtract(parseInt(v), 'year').toISOString()
                },
                maxAge: {
                    component: StringInput,
                    placeholder: 'Menor o igual que',
                    name: 'maxAge',
                    regex: /\d{0,2}/,
                    errorMsg: 'El campo es numérico',
                    //map: (v) => dayjs().startOf('day').subtract(parseInt(v) + 1, 'year').toISOString()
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
                }
            }   
        }
    }
  }
}
</script>

<style scoped lang="scss">


</style>