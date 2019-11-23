<template>
    <div>
        <b-form-textarea v-model="x" v-bind="opts"></b-form-textarea>
        <span class="text-danger">{{error?errorMsg:''}}</span>
    </div>
</template>

<script>
 
export default {
    props: ['tag', 'name', 'getter', 'mutation', 'opts', 'regex', 'clicked', 'required', 'errorMsg'],
    computed: {
        error(){
            if(this.clicked && this.required && this.x === '')
                return true
            let regex = this.regex || /.*/
            return !regex.test(this.x) && this.clicked
        },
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