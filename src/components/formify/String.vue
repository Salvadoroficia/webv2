<template>
    <div>
        <b-form-input :disabled="isDisabled" v-model="x"></b-form-input>
        <span class="text-danger">{{error?errorMsg:''}}</span>
    </div>
</template>

<script>
 
export default {
    props: ['tag', 'name', 'getter', 'mutation', 'regex', 'clicked', 
            'errorMsg', 'required', 'errorDepends', 'readOnly', '_id'],
    computed: {
        isDisabled(){
            return this.readOnly && !!this._id
        },
        error(){
            if(this.errorDepends) return true
            if(this.required && (this.x === '' || this.x === undefined) && this.clicked)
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