<template>
    <div>
        <form-generator :item="item" :schema="schema" :getter="getter" :mutation="mutation">
        </form-generator>
        <div v-for="item in items" :key="item._id">
            {{JSON.stringify(item)}}<b-button @click="$emit('selection', item)">Seleccionar</b-button> 
        </div>
    </div>
</template>

<script>
import FormGenerator from './FormGenerator'

export default {
    props: ['item', 'schema', 'getter', 'mutation', 'fields', 'fetch'], 
    components: {
        FormGenerator
    },
    computed: {
        items: ()=>[{_id: '0', name: 'm'}, {_id: '1', name: 'a'}]
    },
    methods: {

    }
}
</script>