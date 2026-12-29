import { describe, expect, it } from 'vitest'

import { router } from '@/doc/router.mjs'
import routes from '@/doc/routes.mjs'

describe('documentation routes', () => {
    it('lists every address the router serves', () => {
        const served = new Set(router.getRoutes().map(({ path }) => path))
        expect(['/', ...routes].sort()).toEqual([...served].sort())
    })
})
