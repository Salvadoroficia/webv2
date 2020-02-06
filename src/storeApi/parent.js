import {createApiStore} from '../apifyv3'
const prefix = process.env.VUE_APP_API_URI

export default createApiStore({
    path: prefix + '/api/protected/parent',
    initialState: () => ({
      items: [], 
      item: {
        name: '',
        surname: ''
      },
      modalItems: [],
      fetchOne: {
        fields: ['name', 'surname', 'phone'],
      },
      search: {
        surname: '',
        query: ['surname'],
        fields: ['name', 'surname', 'phone'],
        sort: 'surname'
      },
      modalSearch: {
        surname: '',
        query: ['surname'],
        fields: ['name', 'surname', 'phone'],
        sort: 'surname'
      }
    }),
    mapping: {}
  })                            