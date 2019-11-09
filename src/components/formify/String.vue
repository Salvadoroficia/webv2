<template>
    <div>
        <b-form-input v-model="x"></b-form-input>
        <span class="text-danger">{{error?errorMsg:''}}</span>
    </div>
</template>

<script>
 
export default {
    props: ['name', 'value', 'placeholder', 'getter', 'mutation', 'regex', 'clicked', 'errorMsg'],
    computed: {
        error(){
            let regex = this.regex || /.*/
            return !regex.test(this.x) && this.clicked
        },
        x: {
            get(){
                return this.$store.getters[this.getter](this.name)
            },
            set(v){
                this.$store.commit(this.mutation, {name: this.name, value: v})
                //this.$emit('input', v)
            }
        }
    }
}
</script>