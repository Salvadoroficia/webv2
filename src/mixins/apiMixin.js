import { isDate } from "util"
import dayjs from "dayjs"

export default {
    created(){
        const query = {...this.$route.params, ...this.$route.query, fields: this.fields}
        this.$store.dispatch(this.name + '/fetch', {...query})
    },
    watch: {
        '$route'(to){
            const query = {...this.$route.params, ...to.query, fields: this.fields}
            this.$store.dispatch(this.name + '/fetch', {...query})
        }
    },
    computed: {
        items(){
            return this.$store.getters[this.name + '/items']
        }
    },
    methods: {
        //pensar en quitarlo
        fetch(){
            const query = {...this.$route.params, ...this.$route.query, fields: this.fields}
            this.$store.dispatch(this.name + '/fetch', {...query})
        },
        handleSearch(){
            let query = {...this.$store.getters[this.name + '/search']}
            const keys = Object.keys(query)
            for(let key of keys){
                if(isDate(query[key])){
                    query[key] = dayjs(query[key]).format('YYYY-MM-DD')
                }                
            }
            this.$router.replace({query})
        }
    }
}