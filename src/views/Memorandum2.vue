<template>
    <div>
        <div v-if="loading">
            loading...
        </div>
        <div v-else>
            <h2>{{userName}}</h2>
            <view-generator :name="name" :fields="fields" :search="search" :orderOptions="orderOptions">
                <template v-slot:postSearch>
                    <div>
                        <b-button class="mt-3 mr-3" variant="outline-primary" @click="last(7)">Últimos 7 días</b-button>
                        <b-button class="mt-3" variant="outline-primary" @click="last(30)">Último mes</b-button>
                    </div>
                </template>                
                <template v-slot:displayItem="{item}">
                    <b-card class="mt-2">
                        <h3 style="float: right">{{dayOfWeek(item.date)}}</h3>
                        <div class="author">{{item.author}}</div>
                        <div class="date">{{item.date | myDate}}</div>
                        <div class="text">
                            {{item.text}}
                        </div>
                    </b-card>
                </template>
            </view-generator>
        </div>
    </div>   
</template>

<script>
import dayjs from 'dayjs'
import 'dayjs/locale/es'
dayjs.locale('es')
import ViewGenerator from './ViewGenerator'
import DatePicker from '../components/formify/Date'

export default {
    components: {
        ViewGenerator
    },
    computed: {
        loading(){
            return false
            //return this.loadingMixin
            //return this.$store.state.loading
        },
        userName(){
            const tea = this.$store.getters['tea/itemById'](this.$route.params.tea_id) || {}
            return tea.name + ' ' + tea.surname
        }
    },
    filters: {
        myDate(date){
            return dayjs(date).format('ddd DD-MM-YYYY')
        }
    },
    data: function(){
    return {
        selected: null,
        name: 'memorandum',
        fields: ['text', 'author', 'date', 'userId'],
        orderOptions: [
            {
                value: '-date', text: 'Fecha descendente'
            },
            {
                value: 'date', text: 'Fecha ascendente'
            },
        ],
        search: {
            module_: 'memorandum',
            getter: 'getSearch',
            mutation: 'updateSearch',
            schema: {
                dateInit: {
                    component: DatePicker, 
                    placeholder: 'Fecha de inicio', 
                    name: 'fechaInicio',
                    //map: (v) => dayjs(v).format('YYYY-MM-DD')
                },
                dateEnd: {
                    component: DatePicker, 
                    placeholder: 'Fecha fin', 
                    name: 'fechaFin',
                    //map: (v) => dayjs(v).format('YYYY-MM-DD')
                }
            }   
        }
    }
  },
  created(){
    this.$store.dispatch('tea/fetchOne', {_id: this.$route.params.tea_id, query: {fields: ['name', 'surname']}})
  },
  methods: {
    dayOfWeek(date){
        return dayjs(date).format('ddd')
    },
    last(days){
        const dateInit = dayjs().startOf('day').subtract(days, 'day').toISOString() // format('YYYY-MM-DD')
        // eslint-disable-next-line
        this.$router.replace({query: {dateInit, sort: '-date'}}).catch(err => {})
    }
  }
}
</script>

<style scoped lang="scss">

.author{
  //float: right;
  font-size: 14px;
  font-weight: 400;
}

.date{
    margin-top: 2px;
    font-size: 12px;
    font-weight: 400;
}

.text{
    margin-top: 10px;
    font-size: 12pt;
    white-space: pre-line; 
}
</style>