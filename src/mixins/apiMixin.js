//import { isDate } from "util"
//import dayjs from "dayjs"

export default {
    created(){
        this.fetch()
        //const query = {...this.$route.params, ...this.$route.query, fields: this.fields}
        //this.$store.dispatch(this.name + '/fetch', {...query})
    },
    data(){
        return {
            loadingMixin: false
        }
    },
    watch: {
        '$route'(to){
            //fetchRoute(to)
            const query = {...this.$route.params, ...to.query, fields: this.fields}
            this.$store.dispatch(this.name + '/fetch', {...query})
        }
    },
    computed: {
        items(){
            return this.$store.getters[this.name + '/items']
        },
        numItems(){
            return this.items.length
        }
    },
    methods: {
        async fetchRoute(to){
            this.loadingMixin = true
            const query = {...this.$route.params, ...to.query, fields: this.fields}
            await this.$store.dispatch(this.name + '/fetch', {...query})
            this.loadingMixin = false
        },
        async fetch(){
            try{
                this.loadingMixin = true
                const query = {...this.$route.params, ...this.$route.query, fields: this.fields}
                await this.$store.dispatch(this.name + '/fetch', {...query})
                if(this.additionalFetch){
                    await this.additionalFetch()
                }
            }catch(err){
                console.log(err)
            }finally{
                this.loadingMixin = false
            }
        },
        handleSearch(){
            let query = {...this.$store.getters[this.name + '/search']}
            const keys = Object.keys(query)
            for(let key of keys){
                if(query[key] === ''){
                    delete query[key]
                }
                else if(this.search.schema[key].map){
                    query[key] = this.search.schema[key].map(query[key])
                }                
            }
            this.$router.replace({query})
        }
    }
}