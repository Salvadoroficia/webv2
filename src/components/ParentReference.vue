<template>
    <reference v-bind="$props" :opts="opts">
         <template v-slot="{item}">
             <div>{{item.name}}, {{item.surname}}</div>
         </template>
    </reference>
</template>

<script>
import Reference from './formifyv3/Reference'

export default {
    props: ['namespace', 'item', 'field'],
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