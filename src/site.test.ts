import { describe, expect, it } from 'vitest'
import { pages } from './App'
import routes from './routes.json'

describe('every page', () => {
  it('is listed once, with a component', () => {
    const paths = routes.map((route) => route.path)
    expect(new Set(paths).size).toBe(paths.length)
    expect(Object.keys(pages).sort()).toEqual([...paths].sort())
  })

  it('has a title and a description that fit a search result', () => {
    for (const route of routes) {
      expect(route.title.length, route.path).toBeLessThanOrEqual(70)
      expect(route.description.length, route.path).toBeGreaterThanOrEqual(20)
      expect(route.description.length, route.path).toBeLessThanOrEqual(160)
    }
  })
})
