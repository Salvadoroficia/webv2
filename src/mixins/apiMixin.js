import { isDate } from "util"
import dayjs from "dayjs"

export default {
    created(){
        const query = {...this.$route.params, ...this.$route.query, fields: this.fields}
        this.$store.dispatch(this.name + '/fetch', {/*tea_id: this.$route.params._id,*/ ...query})
    },
    watch: {
        '$route'(to){
            const query = {...this.$route.params, ...to.query, fields: this.fields}
            this.$store.dispatch(this.name + '/fetch', {/*tea_id: this.$route.params._id,*/ ...query})
            console.log('fetch')
        }
    },
    computed: {
        items(){
            return this.$store.getters[this.name + '/items']
        }
    },
    methods: {
        handleSearch(){
            let query = {...this.$store.getters[this.name + '/search']}
            const keys = Object.keys(query)
            for(let key of keys){
                if(isDate(query[key])){
                    query[key] = dayjs(query[key]).format('YYYY-MM-DD')
                }                
            }
            query = {...this.$route.params, ...query}
            this.$router.replace({query})
        }
    }
}