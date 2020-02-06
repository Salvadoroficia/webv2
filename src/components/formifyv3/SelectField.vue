<template>
    <div>
        <b-form-select v-model="x" :options="opts.options"></b-form-select>
    </div>
</template>

<script>
 
export default {
    props: ['namespace', 'item', 'field', 'opts', 'arrayName', 'subDocName', 'index'],
    computed: {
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