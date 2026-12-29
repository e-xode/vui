import components from '../components.json'

// Every address the documentation router serves, besides '/'.
export default [
    '/start',
    '/component',
    ...components.map(({ name }) => `/component/${name}`)
]
