<template>
    <reference v-bind="$props" :opts="opts" namespace="parent">
         <template v-slot="{item}">
             <div>{{item.name}}, {{item.surname}}</div>
         </template>
    </reference>
</template>

<script>
import Reference from './formifyv3/Reference'

export default {
    props: ['item', 'field'],
    components: {
        Reference
    },
    data(){
        return {
            opts: {        
                namespace: 'parent',
                search: 'modalSearch',
                items: 'modalItems',
                schema: {
                    surname: {
                        component: 'StringField',
                        placeholder: 'Apellido',
                        name: 'surname',
                        regex: /(....*|^$)/,
                        errorMsg: 'Al menos tres caracteres'
                    }
                }
            }
        }
    }
}
</script>