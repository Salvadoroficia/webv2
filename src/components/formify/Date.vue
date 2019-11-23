<template>
    <div>
        <datepicker v-model="x" v-bind="opts" :monday-first="true"></datepicker>
        <span class="text-danger">{{error?errorMsg:''}}</span>
    </div>
</template>

<script>
import dayjs from 'dayjs'
import Datepicker from 'vuejs-datepicker'
 
export default {
    props: ['tag', 'name', 'getter', 'mutation', 'opts', 'clicked', 'required', 'errorMsg'],
    components: {
        Datepicker
    },
    computed: {
        error(){
            return this.clicked && this.required && this.x === ''
        },
        x: {
            get(){
                return this.$store.getters[this.getter](this.tag, this.name)
            },
            set(v){
                v = dayjs(v).startOf('day').toISOString()
                this.$store.commit(this.mutation, {tag: this.tag, name: this.name, value: v})
                //this.$emit('input', v)
            }
        }
    }
}
</script>