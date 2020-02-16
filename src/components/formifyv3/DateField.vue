<template>
    <div>
        <datepicker v-model="x" v-bind="opts" :use-utc="true" :monday-first="true"></datepicker>
        <span class="text-danger">{{error?errorMsg:''}}</span>
    </div>
</template>

<script>
import dayjs from 'dayjs'
import Datepicker from 'vuejs-datepicker'
 
export default {
    props: ['namespace', 'item', 'field', 'opts', 'clicked', 'required', 'errorMsg',
            'subDocName', 'arrayName', 'index'],
    components: {
        Datepicker
    },
    computed: {
        error(){
            return this.clicked && this.required && this.x === ''
        },
        x: {
            get(){
                let v = this.$store.getters[this.namespace + '/getModel']({item: this.item, 
                                                                         field: this.field, 
                                                                         arrayName: this.arrayName,
                                                                         subDocName: this.subDocName,
                                                                         index: this.index
                                                                         })
                v = dayjs(v).format('YYYY-MM-DD')                
                return v
            },
            set(v){
                v = dayjs(v)./*startOf('day').*/toISOString()
                //v = dayjs(v).format('YYYY-MM-DD')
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