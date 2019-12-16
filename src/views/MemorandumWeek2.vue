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
                        <h2>{{user.name}}</h2>
                        <datepicker v-model="day" @input="handleDate($event)" :inline="true" :monday-first="true"></datepicker>
                        <div v-for="day in days" :key="day.n">
                            <div class="date">{{day.day | myDate }}</div>
                            <div v-if="selected === day.n">
                                <form-generator :module_="model.module_" :getter="model.getter" :mutation="model.mutation" :schema="model.schema" 
                                                @input="handleModel()" :posting="model.posting">
                                </form-generator>
                            </div>
                            <div v-else>
                                <div v-if="day.item" class="text">{{day.item.text}}</div>
                                <b-button v-if="!selected" @click="edit(day)">escribir</b-button>
                                <hr />
                            </div>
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
        posting(){
            return this.$store.getters['memorandum/posting']
        },
        days(){
            const dd = dayjs(this.day).day()
            const monday = dayjs(this.day).startOf('day').add(-dd+1, 'day')

            let r = {}
            for(let item of this.$store.getters['memorandum/items']){
                r[dayjs(item.date).format('YYYY-MM-DD')] = item         
            }
            let ret = []
            for(let n of [1,2,3,4,5]){
                let day = monday.add(n-1, 'day').format('YYYY-MM-DD')
                let iso = monday.add(n-1, 'day').toISOString()
                ret.push({n, item: r[day], day, iso})
            }
            
            return ret
        },
        loading(){
            return false
            //return this.loadingMixin
        },
        user(){
            return this.$store.getters['tea/itemById'](this.$route.params.tea_id) || {}
        }
    },
    filters: {
        myDate(date){
            return dayjs(date).format('ddd DD-MM-YYYY')
        }
    },
    data: function(){
    return {
        day:dayjs(this.$route.query.dateInit).toDate(),
        selected: null,
        name: 'memorandum',
        fields: ['text', 'author', 'date', 'therapistId'],
        model: {
            module_: 'memorandum',
            getter: 'getModel',
            mutation: 'updateModel',
            schema: {
                text: {
                    component: Text,
                    name: 'texto',
                    opts: {rows: "7"}
                }
            }
        }
    }
  },
  created(){
    //this.$store.dispatch('tea/fetchOne', {_id: this.$route.params.tea_id, query: {fields: ['name']}})
  },
  methods: {
    async additionalFetch(){
        await this.$store.dispatch('tea/fetchOne', {_id: this.$route.params.tea_id, query: {fields: ['name']}})
      },
    handleDate(date){
        const dd = dayjs(date).day()
        const monday = dayjs(date).startOf('day').add(-dd+1, 'day')
        const friday = monday.add(5, 'day')
        const dateInit = monday.toISOString() // format('YYYY-MM-DD')
        const dateEnd = friday.toISOString() // format('YYYY-MM-DD')
        const query = {dateInit, dateEnd, sort: 'date'}
        this.$router.replace({query})
    },
    dayOfWeek(date){
        return dayjs(date).format('ddd')
    },
    edit(day){
        this.selected = day.n
        if(day.item){
            this.$store.commit('memorandum/editItem', day.item._id)
        }else{
            this.$store.commit('memorandum/resetModel') 
            this.$store.commit('memorandum/updateModel', {name: 'date', value: day.iso})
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