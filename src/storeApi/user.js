import {createApiStore as createApiStorev2} from '../apifyv2'
const prefix = process.env.VUE_APP_API_URI

export default createApiStorev2({
    path: prefix + '/api/protected/user',
    initialState: () => ({
      items: [],
      item: {
        status: '',
        password: ''
      },
      search: {
        query: [],
        fields: ['email', 'status'],
        sort: '-email'
      }
    }),
    mapping: {}
  })                            