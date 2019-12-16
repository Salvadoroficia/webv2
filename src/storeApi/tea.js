import {createApiStore as createApiStorev2} from '../apifyv2'
import latinize from 'latinize'
import dayjs from 'dayjs'

const prefix = process.env.VUE_APP_API_URI

/*
const item = {
    name: '',
    surname: '',
    father: null,
    mother: null
}*/

export default createApiStorev2({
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
      therapists: []
    },
    fetchOne: {
      fields: ['name', 'surname', 'dateOfBirth', 
              'father', 'father.name', 'father.surname',
              'mother', 'mother.name', 'mother.surname',
              'therapists', 'therapists.name', 'therapists.surname' 
            ],
    },
    search: {
      surname: '',
      father: null,
      mother: null,
      maxAge: '',
      minAge: '',
      query: ['surname', 'father', 'mother', 'maxAge', 'minAge'],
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
  }),/*
  reset: {
    item: {
      name: '',
      surname: '',
      father: null,
      mother: null
    },
    search: {
      surname: '',
      father: null,
      mother: null
    },
    modalSearch: {
      surname: ''
    }
  },*/
  mapping: {
    surname: (v) => latinize(v),
    minAge: (v) => dayjs().startOf('day').subtract(parseInt(v), 'year').toISOString(),
    maxAge: (v) => dayjs().startOf('day').subtract(parseInt(v) + 1, 'year').toISOString(),
    father: (v) => v &&  v._id,
    mother: (v) => v && v._id
  }
})