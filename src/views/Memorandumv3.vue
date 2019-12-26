<template>
    <div>
        <h2>Memorándum</h2>
        <b-button variant="success" @click="newMem()">Nueva entrada en el memorandum</b-button>
        <div v-for="day in days" :key="day">
            <h3>{{day | myDate}}</h3>
            <div v-for="mem in memorandums(day)" :key="mem._id">
                <b class="tea" @click="updateMem(mem)">@{{mem.tea.name + ' ' + mem.tea.surname}} , </b>
                <span>{{mem.text}}</span>
                <div class="absent" v-if="mem.absent">Ausente: {{mem.absentType}}, {{mem.absentReason}}</div>
            </div>
        </div>
        <b-modal v-model="show" :hide-footer="true" title="Crear una entrada en el memorándum">            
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
import StringField from '@/components/formify/String.vue'
import Check from '@/components/formify/Check.vue'
import SelectInput from '@/components/formify/Select.vue'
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
                    errorMsg: 'El campo es obligatorio',
                    opts: {
                        //inline: true,
                        "monday-first": true
                    }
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
                    errorMsg: 'El campo es obligatorio',
                    opts: {
                        rows: "7"
                    }
                },
                absent: {
                    placeholder: 'Ausente',
                    component: Check,
                },
                absentType:{
                    placeholder: 'Tipo',
                    component: SelectInput,
                    show: (x) => x.absent,
                    required: (x) => x.absent,
                    errorMsg: 'El campo es obligatorio',
                    opts: {
                        options: [
                            {
                                value: 'individual', text: 'Individual'
                            },
                            {
                                value: 'colegio', text: 'Colegio'
                            },
                            {
                                value: 'domiciliaria', text: 'Domiciliaria'
                            },
                            {
                                value: 'grupo', text: 'Grupo'
                            }
                        ],
                    }
                },
                absentReason: {
                    placeholder: 'Motivo',
                    component: StringField,
                    show: (x) => x.absent,
                    required: (x) => x.absent,
                    errorMsg: 'El campo es obligatorio'
                }
            }
        }
    },
    created(){
        this.$store.commit('memorandum/reset')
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
            return this.$store.getters['memorandum/items']('items')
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

.absent {
    color: red;
}
</style>