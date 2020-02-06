import {createApiStore} from '../apifyv3'
const prefix = process.env.VUE_APP_API_URI

export default createApiStore({
    path: prefix + '/api/protected/employee',
    initialState: () => ({
      items: [],
      modalTherapistItems: [],
      item: {
        name: '',
        surname: '',
        role: '',
        phone: '',
        car: '',
        sede: ''
      },
      modalItems: [],
      fetchOne: {
        fields: ['name', 'surname', 'role', 'phone', 'car', 'sede', 'email', 'emailRepeat'],
      },
      search: {
        surname: '',
        query: ['surname'],
        fields: ['name', 'surname'],
        sort: 'surname'
      },
      modalTherapistSearch: {
        surname: '',
        isTherapist: true,
        query: ['surname', 'isTherapist'],
        fields: ['name', 'surname'],
        sort: 'surname'  
      },
      modalSearch: {
        surname: '',
        query: ['surname'],
        fields: ['name', 'surname'],
        sort: 'surname'
      }
    }),
    mapping: {}
  })                            