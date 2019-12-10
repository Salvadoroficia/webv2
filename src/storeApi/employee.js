import {createApiStore as createApiStorev2} from '../apifyv2'
const prefix = process.env.VUE_APP_API_URI

export default createApiStorev2({
    path: prefix + '/api/protected/employee',
    initialState: () => ({
      items: [],
      modalTherapistItems: [],
      item: {
        name: '',
        surname: ''
      },
      modalItems: [],
      fetchOne: {
        fields: ['name', 'surname'],
      },
      search: {
        surname: '',
        query: ['surname'],
        fields: ['name', 'surname'],
        sort: '-surname'
      },
      modalTherapistSearch: {
        surname: '',
        role: 'terapeuta',
        query: ['surname', 'role'],
        fields: ['name', 'surname'],
        sort: '-surname'  
      },
      modalSearch: {
        surname: '',
        query: ['surname'],
        fields: ['name', 'surname'],
        sort: '-surname'
      }
    }),
    mapping: {}
  })                            