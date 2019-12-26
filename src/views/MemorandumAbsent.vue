<template>
    <div>
        <h1>Ausencias</h1>
        <form-generator @input="fetchData()"
                            :tag="'searchAbsents'"
                            :itemGetter="'memorandum/item'"
                            :schema="schema"
                            :getter="'memorandum/getModel'"
                            :mutation="'memorandum/updateModel'"
                            buttonTitle="Buscar"
                            >                
        </form-generator>
        <div v-for="therapist in therapists" :key="therapist._id">
            <h3>Terapeuta: {{therapist._id}}, total: {{therapist.count}}</h3>
            <table>
                <th>Fecha</th><th>Usuario</th><th>Motivo</th>
                <tr v-for="row in therapist.absents" :key="row.tea._id + row.date">
                    <td>{{row.date | myDate}}</td>
                    <td>{{row.tea.name + ' ' + row.tea.surname}}</td>
                    <td class="absent">{{row.type}}, {{row.reason}}</td>
                </tr>
            </table>
        </div>
    </div>
</template>

<script>
import dayjs from 'dayjs'
import FormGenerator from '@/components/formify/FormGenerator.vue'
import DatePicker from '@/components/formify/Date.vue'
import TEAReferenceVue from '../components/TEAReference.vue'

export default {
    data(){
        return {
            schema: {
                dateInit: {
                    placeholder: 'Fecha inicio',
                    component: DatePicker,
                    required: true,
                    errorMsg: 'El campo es obligatorio',
                    opts: {
                        "monday-first": true
                    }
                },
                dateEnd: {
                    placeholder: 'Fecha fin',
                    component: DatePicker,
                    required: true,
                    errorMsg: 'El campo es obligatorio',
                    opts: {
                        "monday-first": true
                    }
                },
                tea_id: {
                    placeholder: 'Usuario',
                    component: TEAReferenceVue
                }
            }
        }
    },
    components: {
        FormGenerator
    },
    filters: {
        myDate(date){
            return dayjs(date).format('ddd DD-MM-YYYY')
        }
    },
    computed: {
        therapists(){
            return this.$store.getters['memorandum/items']('absents')
        }
    },
    methods: {
        fetchData(){
            this.$store.dispatch('memorandum/aggregate', {fetch: 'searchAbsents', tag: 'absents', name: 'absent'})
        }
    }
}
</script>

<style scoped>

.absent {
    color: red;
}
</style>