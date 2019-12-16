<template>
    <b-container>
        <b-row align-h="center">      
            <b-col sm="8">
                <div>
                    <div v-if="loading">
                        loading...
                    </div>
                    <div v-else>
                        <h1>Calendario del memorándum</h1>
                        <h2>{{userName.name}}</h2>
                        <datepicker v-model="day" @input="handleDate($event)" :inline="true" :monday-first="true"></datepicker>
                        <div v-if="items.length">
                            <div v-for="item in items" :key="item._id">
                                <div class="date">{{item.date | myDate }}</div>
                                <div v-if="selected === item._id">
                                    <form-generator :getter="model.getter" :mutation="model.mutation" :schema="model.schema" 
                                                    @input="handleModel()" @debounce="handleDebounced()">
                                    </form-generator>
                                </div>
                                <div v-else>
                                    <div class="text">{{item.text}}</div>
                                    <b-button v-if="!selected" @click="edit(item._id)">escribir</b-button>
                                    <hr />
                                </div>
                            </div>
                        </div>
                        <div v-else>
                            <b-button class="mt-3" variant="success" @click="programateWeek()">Programar semana</b-button>
                        </div>    
                    </div>
                </div>   
            </b-col>
        </b-row>
    </b-container>                
</template>

<script>
import dayjs from 'dayjs'
import 'dayjs/locale/es'
dayjs.locale('es')
import FormGenerator from '../components/formify/FormGenerator'
import Text from '../components/formify/Text'
import apiMixin from '../mixins/apiMixin'
import Datepicker from 'vuejs-datepicker'

export default {
    components: {
        FormGenerator,
        Datepicker
    },
    mixins: [apiMixin],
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
            return dayjs(date).format('ddd DD-MM-YYYY')
        }
    },
    data: function(){
    return {
        day:dayjs().toDate(),
        selected: null,
        name: 'memorandum',
        fields: ['text', 'author', 'date', 'therapistId'],
        model: {
            getter: 'memorandum/getModel',
            mutation: 'memorandum/updateModel',
            schema: {
                text: {
                    component: Text,
                    name: 'texto',
                    opts: {rows: "7"}, 
                }
            }
        }
    }
  },
  created(){
    this.$store.dispatch('tea/fetchOne', {_id: this.$route.params.tea_id, query: {fields: ['name']}})
  },
  methods: {
    handleDate(date){
        const dd = dayjs(date).day()
        const monday = dayjs(date).add(-dd+1, 'day')
        const friday = monday.add(5, 'day')
        const dateInit = monday.format('YYYY-MM-DD')
        const dateEnd = friday.format('YYYY-MM-DD')
        const query = {dateInit, dateEnd, sort: 'date'}
        this.$router.replace({query})
    },  
    notTimeOut(item){
        const date = dayjs().subtract(7, 'day')
        return dayjs(item.date).isAfter(date)
    },
    isAuthor(item){
        return item.therapistId === this.$store.state.therapistId
    },
    dayOfWeek(date){
        return dayjs(date).format('ddd')
    },
    async programateWeek(){
        const tea_id = this.$route.params.tea_id
        const dd = dayjs(this.day).day()
        const monday = dayjs(this.day).add(-dd+1, 'day')
        await this.$store.dispatch('memorandum/postMany', 
            [
                {tea_id, text: '', date: monday.toDate()}, 
                {tea_id, text: '', date: monday.add(1, 'day').toDate()},
                {tea_id, text: '', date: monday.add(2, 'day').toDate()},
                {tea_id, text: '', date: monday.add(3, 'day').toDate()},
                {tea_id, text: '', date: monday.add(4, 'day').toDate()}
            ])
        const query = {...this.$route.params, ...this.$route.query, fields: this.fields}
        this.$store.dispatch(this.name + '/fetch', {...query})
    },
    edit(_id){
        this.selected = _id
        this.$store.commit('memorandum/editItem', _id)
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
        this.selected = null
    },
    async handleDebounced(){
        const model = {...this.$store.getters['memorandum/item']}
        model.tea_id = this.$route.params.tea_id
        if(!model._id){
            await this.$store.dispatch('memorandum/post', model)
        }else{
            await this.$store.dispatch('memorandum/patch', {_id: model._id, body: model})
        }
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
    font-size: 20px;
    font-weight: 400;
}

.text{
    margin-top: 10px;
    font-size: 12pt;
    white-space: pre-line; 
}
</style>