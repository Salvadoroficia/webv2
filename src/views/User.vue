<template>
    <div>
        <h1>Listado de usuarios de aplicación</h1>
        <search-generator :namespace="'user'"
                          :search="'search'" 
                          :items="'items'"
                          :schema="search.schema"
        >
            <template v-slot="{item}">
                <b-card class="mt-2" style="cursor: pointer" >
                    <div class="name">
                        <span :class="{active: item.status==='active'}">{{item.email}}</span>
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
                text: 'Activar/Desactivar',
                code: 'toggleActive',
                roles: ['admin', 'terapeuta']
            },
            {
                text: 'Cambiar contraseña',
                code: 'changePassword',
                roles: ['admin', 'terapeuta']
            }
            ].filter(x => x.roles.includes(this.role))
        }
    },
    methods: {
        select(item, code){
            if(code === 'toggleActive'){
                this.$store.dispatch('user/patchField', 
                                    {
                                        _id: item._id,
                                        field: 'status', 
                                        value: item.status === 'active'? 'inactive': 'active',
                                        fetch: 'search',
                                        dest: 'items'
                                    })
            }else if(code == 'changePassword'){
                //this.$router.push({name: 'userEdit', params: item.email})
            }
            //this.selected = _id
        }
    },
    data: function(){
    return {
        selected: null,
        search: {   
            schema: {}
        }
    }
  }
}
</script>

<style scoped lang="scss">
.active{
    background-color: green;
    color: white;
}

</style>