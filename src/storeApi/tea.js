import {createApiStore} from '../apifyv3'
import latinize from 'latinize'
import dayjs from 'dayjs'

const prefix = process.env.VUE_APP_API_URI

export default createApiStore({
  path: prefix + '/api/protected/tea', 
  initialState: ()=>({
    items: [], 
    modalItems: [],
    item: {
      name: '',
      surname: '',
      father: null,
      mother: null,
      dateOfBirth: '',
      school: ''
    },
    fetchOne: {
      fields: ['name', 'surname', 'dateOfBirth', 'school',
              'father', 
              'mother', 
            ],
    },
    search: {
      surname: '',
      father: null,
      mother: null,
      school: '',
      maxAge: '',
      minAge: '',
      query: ['surname', 'father', 'mother', 'maxAge', 'minAge', 'school'],
      fields: ['name', 'surname'],
      page: 1,
      limit: 30,
      sort: 'surname'
    },
    modalSearch: {
      surname: '',
      query: ['surname'],
      fields: ['name', 'surname'],
      page: 1,
      limit: 30,
      sort: 'surname'
    }
  }),
  mapping: {
    surname: (v) => latinize(v),
    minAge: (v) => dayjs().startOf('day').subtract(parseInt(v), 'year').toISOString(),
    maxAge: (v) => dayjs().startOf('day').subtract(parseInt(v) + 1, 'year').toISOString(),
    father: (v) => v &&  v.id,
    mother: (v) => v && v.id
  }
})