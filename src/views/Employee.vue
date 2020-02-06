<template>
    <div>
        <h1>Listado de empleados</h1>
        <search-generator :namespace="'employee'"
                          :search="'search'" 
                          :items="'items'"
                          :schema="search.schema" 
                          :createName="'employeeEdit'"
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
import SearchGenerator from '@/components/formifyv3/SearchGenerator'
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
                text: 'Editar empleado',
                code: 'edit',
                roles: ['admin', 'terapeuta']
            }
            ].filter(x => x.roles.includes(this.role))
        }
    },
    methods: {
        select(item, code){
            if(code === 'edit'){
                this.$router.push({name: 'employeeEdit', params: {id: item.id}})
            }
            //this.selected = _id
        }
    },
    data: function(){
    return {
        selected: null,
        search: {
            schema: {
                surname: {
                    component: 'StringField',
                    placeholder: 'Apellido',
                    regex: /(....*|^$)/,
                    errorMsg: 'Al menos tres caracteres'
                },
                sort: {
                    component: 'SelectField',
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