<template>
    <div>
        <b-form-select v-model="x" :options="opts.options"></b-form-select>
    </div>
</template>

<script>
 
export default {
    props: ['tag', 'name', 'value', 'getter', 'mutation', 'opts'],
    computed: {
        x: {
            get(){
                return this.$store.getters[this.getter](this.tag, this.name)
            },
            set(v){
                this.$store.commit(this.mutation, {tag: this.tag, name: this.name, value: v})
                //this.$emit('input', v)
            }
        }
    }
}
</script>