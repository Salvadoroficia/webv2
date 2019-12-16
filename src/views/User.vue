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
        <b-modal title="Cambiar contraseña" v-model="show" :hide-footer="true">
            <div>
                <div>Introduce el password</div>
                <b-form-input v-model="password"></b-form-input>
                <div>Repite el password</div>
                <b-form-input v-model="passwordRepeat"></b-form-input>
                <b-button :disabled="!equalPasswords" @click="changePassword()">Actualizar contraseña</b-button>
            </div>
        </b-modal>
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
        equalPasswords(){
            return this.password === this.passwordRepeat && this.password !== null
        },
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
        changePassword(){
            this.$store.dispatch('user/patchField', 
                {
                    _id: this.selected,
                    field: 'password', 
                    value: this.password,
                    fetch: 'search',
                    dest: 'items'
                })
            this.show = false
        },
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
                this.selected = item._id
                this.show = true
            }
            //this.selected = _id
        }
    },
    data: function(){
    return {
        show: false,
        password: null,
        passwordRepeat: null,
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