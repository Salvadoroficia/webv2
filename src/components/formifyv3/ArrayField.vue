<template>
    <div>
        <div v-for="(item, index) in items" :key="index">
            <sub-form v-bind="$props" :index="index" :arrayName="field"></sub-form>
            <b-button style="float: right" variant="danger" @click="remove(index)">Eliminar</b-button>
        </div>
        <b-button variant="success" @click="add()">Nuevo</b-button>
    </div>
</template>

<script>
import SubForm from './SubForm'

export default {
    props: ['id', 'namespace', 'item', 'field', 'opts', 'clicked'],
    components: {SubForm},
    computed: {
        items(){
            return this.$store.getters[this.namespace + '/getModel']({item:this.item,
                                                                      field: this.field
                                                                      })
        }
    },
    methods: {
        add(){
            this.$store.commit(this.namespace + '/pushArray', {dest: this.item, 
                                                               field: this.field, 
                                                               item: {}})
        },
        remove(index){
            this.$store.commit(this.namespace + '/removeArray', {dest: this.item, 
                                                                field: this.field,
                                                                index})
        }
    }
}
</script>