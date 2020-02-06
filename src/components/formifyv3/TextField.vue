<template>
    <div>
        <b-form-textarea v-model="x" v-bind="opts"></b-form-textarea>
        <span class="text-danger">{{error?errorMsg:''}}</span>
    </div>
</template>

<script>
 
export default {
    props: ['namespace', 'item', 'field', 'opts', 'regex', 'clicked', 'required', 'errorMsg',
            'subDocName', 'arrayName', 'index'],
    computed: {
        error(){
            if(this.clicked && this.required && this.x === '')
                return true
            let regex = this.regex || /.*/
            return !regex.test(this.x) && this.clicked
        },
        x: {
            get(){
                return this.$store.getters[this.namespace + '/getModel']({item: this.item, 
                                                                         field: this.field, 
                                                                         arrayName: this.arrayName,
                                                                         subDocName: this.subDocName,
                                                                         index: this.index
                                                                         })
            },
            set(v){
                this.$store.commit(this.namespace + '/updateField', {dest: this.item, 
                                                                    field: this.field, 
                                                                    value: v, 
                                                                    arrayName: this.arrayName,
                                                                    subDocName: this.subDocName, 
                                                                    index: this.index})
                //this.$emit('input', v)
            }
        }
    }
}
</script>