<template>
    <div>
        <b-button variant="success" @click="newMem()">Nueva entrada en el memorandum</b-button>
        <div v-for="day in days" :key="day">
            <h3>{{day | myDate}}</h3>
            <div v-for="mem in memorandums(day)" :key="mem._id">
                <b class="tea" @click="updateMem(mem)">@{{mem.tea.name}}, </b>
                {{mem.text}}
            </div>
        </div>
        <b-modal v-model="show" :hide-footer="true">
            <form-generator @input="handle()"
                            :tag="'item'"
                            :itemGetter="'memorandum/item'"
                            :schema="schema"
                            :getter="'memorandum/getModel'"
                            :mutation="'memorandum/updateModel'"
                            >                
            </form-generator>
        </b-modal>
    </div>
</template>

<script>
import dayjs from 'dayjs'
import FormGenerator from '@/components/formify/FormGenerator.vue'
import DatePicker from '@/components/formify/Date.vue'
import Text from '@/components/formify/Text.vue'
import TEAReference from '@/components/TEAReference.vue'

export default {
    data(){
        return {
            show: false,
            schema: {
                date: {
                    placeholder: 'Fecha',
                    component: DatePicker,
                    required: true,
                    errorMsg: 'El campo es obligatorio'
                },
                tea: {
                    placeholder: 'Usuario',
                    component: TEAReference,
                    required: true,
                    errorMsg: 'El campo es obligatorio'
                },
                text: {
                    placeholder: 'Texto',
                    component: Text,
                    required: true,
                    errorMsg: 'El campo es obligatorio'
                }
            }
        }
    },
    created(){
        this.fetchData()
    },
    components: {
        FormGenerator
    },
    filters: {
        myDate(date){
            return dayjs(date).format('ddd DD-MM-YYYY')
        }
    },
    methods: {
        newMem(){
            this.$store.commit('memorandum/resetItem', 'item')
            this.show = true
        },
        handle(){
            this.$store.dispatch('memorandum/save', {tag: 'item', fetch: 'search', dest: 'items'})
            this.show = false
        },
        memorandums(day){
            return this.items.filter(x => x.date === day)
        },
        fetchData(){
            this.$store.dispatch('memorandum/fetch', {fetch: 'search', tag: 'items'})
        },
        updateMem(mem){
            this.$store.commit('memorandum/setItem', {data: mem, tag: 'item'})
            this.show = true
        }
    },
    computed: {
        items(){
            return this.$store.getters['memorandum/items']('items')//[{_id: '0', a:5, b:2}, {_id: '1', a:6, b:3}, {_id: '2', a:7, b:3}]
        },
        days(){
            return this.items.map(item => item.date).filter((value, index, self) => self.indexOf(value) === index)
        }
    }
}
</script>

<style scoped>
.tea {
    color: blue;
    cursor: pointer;
}
</style>