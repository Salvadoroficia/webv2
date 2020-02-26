import {createApiStore} from '../apifyv3'
const prefix = process.env.VUE_APP_API_URI

export default createApiStore({
    path: prefix + '/api/memorandum', 
    initialState: ()=>({
      items: [], 
      absents: [],
      item: {
        id: null,
        author: '',
        tea: null,
        date: '',
        text: '',
        absent: false,
        absent_type: '',
        absent_reason: ''
      },
      searchAbsents: {
        dateInit: '',
        dateEnd: '',
        tea_id: '',
        query: ['tea_id', 'dateInit', 'dateEnd']
      },
      search: {
        therapist_id: null,
        query: ['therapist_id'],
        fields: 'author tea date text absent absent_reason absent_type',
        sort: '-date'
      }
    }),
    mapping: {
      tea_id: (v) => v &&  v.id,
    }
  })