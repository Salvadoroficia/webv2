<template>
    <div>
        <b-form-input :disabled="isDisabled" v-model="x"></b-form-input>
        <span class="text-danger">{{error?errorMsg:''}}</span>
    </div>
</template>

<script>
 
export default {
    props: ['namespace', 'item', 'field', 'regex', 'clicked', 'arrayName', 'subDocName', 'index', 
            'errorMsg', 'required', 'errorDepends', 'readOnly', 'id'],
    computed: {
        isDisabled(){
            return this.readOnly && !!this.id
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