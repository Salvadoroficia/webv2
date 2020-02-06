import {createApiStore} from '../apifyv3'
const prefix = process.env.VUE_APP_API_URI

export default createApiStore({
    path: prefix + '/api/parent',
    initialState: () => ({
      items: [], 
      item: {
        name: '',
        surname: ''
      },
      modalItems: [],
      fetchOne: {
        fields: ['name', 'surname',],
      },
      search: {
        surname: '',
        query: ['surname'],
        fields: ['name', 'surname', ],
        sort: 'surname'
      },
      modalSearch: {
        surname: '',
        query: ['surname'],
        fields: ['name', 'surname', ],
        sort: 'surname'
      }
    }),
    mapping: {}
  })                            