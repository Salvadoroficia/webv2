<template>
    <div>
        <b-form-checkbox v-model="x"></b-form-checkbox>
    </div>
</template>

<script>
 
export default {
    props: ['tag', 'name', 'getter', 'mutation'],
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