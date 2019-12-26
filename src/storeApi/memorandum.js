import {createApiStore as createApiStorev2} from '../apifyv2'
const prefix = process.env.VUE_APP_API_URI

export default createApiStorev2({
    path: prefix + '/api/protected/memorandum', 
    initialState: ()=>({
      items: [], 
      absents: [],
      item: {
        _id: null,
        author: '',
        tea: null,
        date: '',
        text: '',
        absent: false,
        absentType: '',
        absentReason: ''
      },
      searchAbsents: {
        dateInit: '',
        dateEnd: '',
        tea_id: '',
        query: ['tea_id', 'dateInit', 'dateEnd']
      },
      search: {
        query: [],
        fields: ['author', 'tea', 'date', 'text', 'absent', 'absentReason', 'absentType'],
        sort: '-date'
      }
    }),
    mapping: {
      tea_id: (v) => v &&  v._id,
    }
  })