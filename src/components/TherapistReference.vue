<template>
    <reference v-bind="$props" :opts="opts">
         <template v-slot="{item, removeItem, showRemove}">
             <div>{{item.name}} {{item.surname}} <span v-if="showRemove" class="remove-x" @click="removeItem(item)">x</span></div>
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

<style scoped>
.remove-x{
    cursor: pointer;
}
</style>