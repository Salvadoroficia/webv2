<template>
    <div>
        <datepicker v-model="x" v-bind="opts"></datepicker>
    </div>
</template>

<script>
import Datepicker from 'vuejs-datepicker'
 
export default {
    props: ['module_', 'name', 'value', 'getter', 'mutation', 'opts'],
    components: {
        Datepicker
    },
    computed: {
        x: {
            get(){
                console.log(this.module_, this.getter)
                return this.$store.getters[this.module_ + '/' + this.getter](this.name)
            },
            set(v){
                this.$store.commit(this.module_ + '/' + this.mutation, {name: this.name, value: v})
                this.$emit('input', v)
            }
        }
    }
}
</script>