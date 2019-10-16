<template>
    <div>
        <b-form-checkbox v-model="x"></b-form-checkbox>
    </div>
</template>

<script>
 
export default {
    props: ['name', 'value', 'getter', 'mutation', 'module_'],
    computed: {
        x: {
            get(){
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