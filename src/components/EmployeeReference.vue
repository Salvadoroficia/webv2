<template>
    <reference v-bind="$props" :opts="opts" namespace="employee">
         <template v-slot="{item}">
             <div>{{item.name}} {{item.surname}}</div>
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
                namespace: 'employee',
                search: 'modalSearch',
                items: 'modalItems',
                multiple: true,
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