<template>
    <reference v-bind="$props" :opts="opts">
         <template v-slot="{item}">
             <div>{{item.name}} {{item.surname}}</div>
         </template>
    </reference>
</template>

<script>
import Reference from './formify/Reference'
import StringInput from './formify/String'

export default {
    props: ['tag', 'name', 'getter', 'mutation'],
    components: {
        Reference
    },
    data(){
        return {
            opts: {        
                namespace: 'employee',
                search: 'modalTherapistSearch',
                items: 'modalTherapistItems',
                multiple: true,
                schema: {
                    surname: {
                        component: StringInput,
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