<template>
    <div>
        <h1>Listado de padres</h1>
        <search-generator :namespace="'parent'"
                          :search="'search'" 
                          :items="'items'"
                          :schema="search.schema" 
                          :createName="'parentEdit'"
        >
            <template v-slot="{item}">
                <b-card class="mt-2" style="cursor: pointer" >
                    <div class="name">
                        <span>{{item.name + ' ' + item.surname}}</span>
                        <b-dropdown style="float: right" text="Acciones">
                            <b-dropdown-item href="#" v-for="action in actions" :key="action.code">
                                <span @click="select(item, action.code)">{{action.text}}</span>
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
import { getUserData } from './../user'

export default {
    components: {
        SearchGenerator,
    },
    computed: {
        role(){
            return getUserData('role')
        },
        actions(){
            return [
            {
                text: 'Editar padre',
                code: 'edit',
                roles: ['admin', 'terapeuta']
            }
            ].filter(x => x.roles.includes(this.role))
        }
    },
    methods: {
        select(item, code){
            if(code === 'edit'){
                this.$router.push({name: 'parentEdit', params: {_id: item._id} })
            }
            //this.selected = _id
        }
    },
    data: function(){
    return {
        selected: null,
        search: {
            posting: 'parent/posting',
            getter: 'parent/getModel',
            mutation: 'parent/updateModel',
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
                }
            }   
        }
    }
  }
}
</script>

<style scoped lang="scss">


</style>