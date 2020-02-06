import {createApiStore} from '../apifyv3'
const prefix = process.env.VUE_APP_API_URI

export default createApiStore({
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