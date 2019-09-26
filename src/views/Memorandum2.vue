<template>
    <div>
        <div v-if="loading">
            loading...
        </div>
        <div v-else>
            <h2>{{userName.name}}</h2>
            <view-generator :name="name" :fields="fields" :model="model" :search="search" :orderOptions="orderOptions">
                <template v-slot:postSearch>
                    <div>
                        <b-button class="mt-3 mr-3" variant="outline-primary" @click="last(7)">Últimos 7 días</b-button>
                        <b-button class="mt-3" variant="outline-primary" @click="last(30)">Último mes</b-button>
                    </div>
                </template>
                <template v-slot:preList>
                    <b-button class="mt-3 mr-3" variant="outline-danger" @click="programateWeek()">Programar próxima semana</b-button>
                    <div>
                        Escribe una nueva entrada en el memorandum:
                        <form-generator :getter="model.getter" :mutation="model.mutation" :schema="model.schema" 
                                        @input="handleModel()" @debounce="handleDebounced()"></form-generator>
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
                        <b-button v-if="isAuthor(item) && notTimeOut(item)" variant="outline-secondary" size="sm" @click="edit(item._id)">editar</b-button>
                        <b-button v-if="isAuthor(item) && item.text === ''" style="float: right" variant="outline-danger" size="sm" @click="remove(item._id)">eliinar</b-button>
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
import FormGenerator from '../components/formify/FormGenerator'
import DatePicker from '../components/formify/Date'
import Text from '../components/formify/Text'
export default {
    components: {
        ViewGenerator,
        FormGenerator
    },
    computed: {
        loading(){
            return this.$store.state.loading
        },
        userName(){
            return this.$store.getters['tea/itemById'](this.$route.params.tea_id)
        }
    },
    filters: {
        myDate(date){
            return dayjs(date).format('ddd DD-MM-YYYY HH:mm')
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
        search: {
            getter: 'memorandum/getSearch',
            mutation: 'memorandum/updateSearch',
            schema: {
                dateInit: {
                    component: DatePicker, 
                    placeholder: 'Fecha de inicio', 
                    name: 'fechaInicio'
                },
                dateEnd: {
                    component: DatePicker, 
                    placeholder: 'Fecha fin', 
                    name: 'fechaFin'
                }
            }   
        }
    }
  },
  created(){
    this.$store.dispatch('tea/fetchOne', {_id: this.$route.params.tea_id, query: {fields: ['name']}})
  },
  methods: {
    notTimeOut(item){
        const date = dayjs().subtract(7, 'day')
        return dayjs(item.date).isAfter(date)
    },
    isAuthor(item){
        return item.userId === this.$store.state.userId
    },
    dayOfWeek(date){
        return dayjs(date).format('ddd')
    },
    async programateWeek(){
        const tea_id = this.$route.params.tea_id
        const dd = dayjs().day()
        const monday = dayjs().add(7-dd+1, 'day')
        await this.$store.dispatch('memorandum/postMany', 
            [
                {tea_id, text: 'Lunes', date: monday.toDate()}, 
                {tea_id, text: 'Martes', date: monday.add(1, 'day').toDate()},
                {tea_id, text: 'Miércoles', date: monday.add(2, 'day').toDate()},
                {tea_id, text: 'Jueves', date: monday.add(3, 'day').toDate()},
                {tea_id, text: 'Viernes', date: monday.add(4, 'day').toDate()}
            ])
        //this.fetch()
        const query = {...this.$route.params, ...this.$route.query, fields: this.fields}
        this.$store.dispatch(this.name + '/fetch', {...query})
    },
    remove(_id){
        this.$store.dispatch('memorandum/delete', _id)
    },
    edit(_id){
        this.selected = _id
        this.$store.commit('memorandum/editItem', _id)
    },
    async handleDebounced(){
        const model = {...this.$store.getters['memorandum/item']}
        model.tea_id = this.$route.params.tea_id
        if(!model._id){
            await this.$store.dispatch('memorandum/post', model)
        }else{
            await this.$store.dispatch('memorandum/patch', {_id: model._id, body: model})
        }
    },
    async handleModel(){
        const model = {...this.$store.getters['memorandum/item']}
        model.tea_id = this.$route.params.tea_id
        if(!model._id){
            await this.$store.dispatch('memorandum/post', model)
        }else{
            await this.$store.dispatch('memorandum/patch', {_id: model._id, body: model})
        }
        this.$store.commit('memorandum/resetModel')
    },
    last(days){
        const dateInit = dayjs().subtract(days, 'day').format('YYYY-MM-DD')
        // eslint-disable-next-line
        this.$router.replace({query: {dateInit}}).catch(err => {})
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