import { describe, expect, it } from 'vitest'

// A documentation page only loads the shared texts and its own: a key borrowed from another page
// is shown as-is to a visitor who has not opened that page.
const sources = import.meta.glob('../views/component/*/*/*.{vue,doc.mjs}', { query: '?raw', import: 'default', eager: true })
const texts = import.meta.glob('../**/translate/en.json', { import: 'default', eager: true })

const library = import.meta.glob('../../components/*/*/translate/en.json', { import: 'default', eager: true })

const shared = {
    ...texts['../translate/en.json'],
    ...texts['../views/component/translate/en.json']
}

describe('documentation texts', () => {
    it.each(Object.keys(sources))('%s only uses texts its page loads', (file) => {
        const folder = file.slice(0, file.lastIndexOf('/'))
        const component = folder.replace('../views/component/', '../../components/')
        const loaded = { ...shared, ...library[`${component}/translate/en.json`], ...texts[`${folder}/translate/en.json`] }
        const used = [...sources[file].matchAll(/'(page\.[\w.-]+)'/g)].map(([, key]) => key)
        expect(used.filter((key) => !(key in loaded))).toEqual([])
    })
})
