<template>
    <typeselect v-bind="$props" :opts="opts">
    </typeselect>
</template>

<script>
import Typeselect from './formify/TypeSelect'
import centers from '../school'

export default {
    props: ['tag', 'name', 'getter', 'mutation', 'errorMsg', 'required', 'clicked', 'multiple'],
    components: {
        Typeselect
    },
    data(){
        return {
            opts: {
                options: centers.sort()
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