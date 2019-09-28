<template>
    <div>        
        <view-generator :name="name" :fields="fields" :search="search" :orderOptions="orderOptions">
            <template v-slot:displayItem="{item}">
                <b-card class="mt-2" style="cursor: pointer" >
                    <div @click="select(item._id)" class="name">{{item.name + ' ' + item.surname}}</div>
                    <div v-show="selected === item._id">
                        <hr>
                        <router-link :to="{name: 'memorandum', params: {tea_id: item._id, therapistId}}">Acceder al memorándum</router-link>
                        <div>Ver hoja de asociado</div>
                        <div>Consultar programación</div>
                    </div>
                </b-card>
            </template>
        </view-generator>
    </div>   
</template>

<script>
import ViewGenerator from './ViewGenerator'
import StringInput from '@/components/formify/String'

export default {
    components: {
        ViewGenerator,
    },
    computed: {
        therapistId(){
            return this.$store.state.therapistId
        }
    },
    methods: {
        select(_id){
            this.$store.commit('memorandum/reset')
            this.selected = _id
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
            getter: 'tea/getSearch',
            mutation: 'tea/updateSearch',
            schema: {
                surname: {
                    component: StringInput,
                    placeholder: 'Apellido',
                    name: 'surname'
                }
            }   
        }
    }
  }
}
</script>

<style scoped lang="scss">


</style>