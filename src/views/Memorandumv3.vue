<template>
    <div>
        <h2>Memorándum</h2>
        <v-select v-model="therapist" :options="therapists"></v-select>
        <b-button variant="success" @click="newMem()">Nueva entrada en el memorandum</b-button>
        <div v-for="day in days" :key="day">
            <h3>{{day | myDate}}</h3>
            <div v-for="mem in memorandums(day)" :key="mem.id">
                <b class="tea" @click="updateMem(mem)">@{{mem.tea.name + ' ' + mem.tea.surname}} , </b>
                <span>{{mem.text}}</span>
                <div class="absent" v-if="mem.absent">Ausente: {{mem.absentType}}, {{mem.absentReason}}</div>
            </div>
        </div>
        <b-modal v-model="show" :hide-footer="true" title="Crear una entrada en el memorándum">            
            <form-generator @input="handle()" namespace="memorandum" item="item" :schema="schema"></form-generator>
        </b-modal>
    </div>
</template>

<script>
import dayjs from 'dayjs'
import FormGenerator from '@/components/formifyv3/FormGenerator.vue'
import TEAReference from '@/components/TEAReference.vue'
import { getUserData } from '../user'

export default {
    watch:{
        therapist: function(val){
            console.log(val)
        }
    },
    data(){
        return {
            therapist: null,
            show: false,
            schema: {
                date: {
                    placeholder: 'Fecha',
                    component: 'DateField',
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
                    component: 'TextField',
                    required: true,
                    errorMsg: 'El campo es obligatorio',
                    opts: {
                        rows: "7"
                    }
                },
                absent: {
                    placeholder: 'Ausente',
                    component: 'CheckField',
                },
                absentType:{
                    placeholder: 'Tipo',
                    component: 'SelectField',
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
                    component: 'StringField',
                    show: (x) => x.absent,
                    required: (x) => x.absent,
                    errorMsg: 'El campo es obligatorio'
                }
            }
        }
    },
    created(){
        this.$store.commit('memorandum/reset')
        //this.fetchData()
        const therapist_id = getUserData('therapist_id')
        this.$store.dispatch('memorandum/fetch', {fetch: 'search', dest: 'items', query: {therapist_id}})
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
            this.$store.dispatch('memorandum/save', {from: 'item', fetch: 'search', dest: 'items'})
            this.show = false
        },
        memorandums(day){
            return this.items.filter(x => x.date === day)
        },
        fetchData(){
            this.$store.dispatch('memorandum/fetch', {fetch: 'search', dest: 'items'})
        },
        updateMem(mem){
            this.$store.commit('memorandum/setItem', {data: mem, dest: 'item'})
            this.show = true
        }
    },
    computed: {
        therapists(){
            return []
        },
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