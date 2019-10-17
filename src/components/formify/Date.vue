<template>
    <div>
        <datepicker v-model="x" v-bind="opts" :monday-first="true"></datepicker>
    </div>
</template>

<script>
import dayjs from 'dayjs'
import Datepicker from 'vuejs-datepicker'
 
export default {
    props: ['module_', 'name', 'value', 'getter', 'mutation', 'opts'],
    components: {
        Datepicker
    },
    computed: {
        x: {
            get(){
                return this.$store.getters[this.module_ + '/' + this.getter](this.name)
            },
            set(v){
                v = dayjs(v).startOf('day').toISOString()
                this.$store.commit(this.module_ + '/' + this.mutation, {name: this.name, value: v})
                this.$emit('input', v)
            }
        }
    }
}
</script>