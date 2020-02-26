<template>
    <div>
        <span class="text-danger">{{error ? errorMsg : ''}}</span>
        <b-button style="float: right;" @click="handle()">Buscar</b-button>
        <div v-for="item in x" :key="item.id">
            <slot v-bind="{item, removeItem: handleRemove, showRemove: true}"></slot>
        </div>
        <b-modal v-model="show" :hide-footer="true">
            <search-generator 
                          :namespace="opts.namespace"
                          :search="opts.search" 
                          :items="opts.items"
                          :schema="opts.schema" 
            >
                <template v-slot="{item}">
                    <b-card class="mt-2" style="cursor: pointer" >
                        <div @click="handleSelection(item)" class="name">
                            <slot v-bind="{item, showRemove: false}"></slot>
                            <!--<slot v-bind:item="item"></slot>-->
                        </div>    
                    </b-card>
                </template>
            </search-generator>
        </b-modal>
    </div>
</template>

<script>
import SearchGenerator from './SearchGenerator'

function filterNull(obj){
    return Object.entries(obj).reduce((a,[k,v]) => (v === null ? a : {...a, [k]:v}), {})
}

export default {
    props: ['namespace', 'item', 'field', 'opts', 'clicked', 'errorMsg', 'required'],
    components: {
        SearchGenerator
    },
    data: ()=>{
        return {
            show: false
        }
    },
    computed: {
        x(){
            if(this.opts.multiple){
                return this.$store.getters[this.namespace + '/getModel']({item: this.item, 
                                                                         field: this.field
                                                                         }) || []
            }else{
                let v = this.$store.getters[this.namespace + '/getModel']({item: this.item, 
                                                                         field: this.field
                                                                         })
                if(v)
                    return [v]
                else 
                    return []
            }
        },
        error(){
            const x = this.$store.getters[this.namespace + '/getModel']({item: this.item, 
                                                                         field: this.field
                                                                         })
            return this.clicked && x === null && this.required
        },
    },
    methods: {
        handle(){
            this.show = true
        },
        handleSelection(v){
            console.log('--->', this.opts)
            if(this.opts.multiple){
                if(this.x.map(x=>x.id).includes(v.id)) return
                let w = [...this.x, v]
                this.$store.commit(this.namespace + '/updateField', {dest: this.item, 
                                                                    field: this.field, 
                                                                    value: w
                                                                    })
            }else{
                v = filterNull(v)
                this.$store.commit(this.namespace + '/updateField', {dest: this.item, 
                                                                    field: this.field, 
                                                                    value: v
                                                                    })
            }
            this.show = false
        },
        handleRemove(item){
            if(this.opts.multiple){
                let w = this.x.filter(x=>x.id !== item.id)
                this.$store.commit(this.namespace + '/updateField', {dest: this.item, 
                                                                    field: this.field, 
                                                                    value: w
                                                                    })
            }else{
                this.$store.commit(this.namespace + '/updateField', {dest: this.item, 
                                                                    field: this.field, 
                                                                    value: null
                                                                    })
            }
        }
    }
}
</script>