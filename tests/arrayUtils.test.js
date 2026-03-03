const { groupBy, unique, flattenDeep, chunk, sortBy } = require('../src/arrayUtils')

const articles = [
  { id: 1, type: 'tech', title: 'Node.js' },
  { id: 2, type: 'design', title: 'CSS Grid' },
  { id: 3, type: 'tech', title: 'React' },
  { id: 4, type: 'design', title: 'Figma' },
]

describe('groupBy', () => {
  test('agrupa correctamente por clave', () => {
    const result = groupBy(articles, 'type')
    expect(result.tech).toHaveLength(2)
    expect(result.design).toHaveLength(2)
  })

  test('array vacío devuelve objeto vacío', () => {
    expect(groupBy([], 'type')).toEqual({})
  })

  test('todos del mismo grupo', () => {
    const items = [{ cat: 'a' }, { cat: 'a' }]
    expect(groupBy(items, 'cat').a).toHaveLength(2)
  })
})

describe('unique', () => {
  test('elimina duplicados de números', () => {
    expect(unique([1, 2, 2, 3, 1])).toEqual([1, 2, 3])
  })

  test('elimina duplicados de strings', () => {
    expect(unique(['a', 'b', 'a', 'c'])).toEqual(['a', 'b', 'c'])
  })

  test('array sin duplicados no cambia', () => {
    expect(unique([1, 2, 3])).toEqual([1, 2, 3])
  })

  test('array vacío devuelve array vacío', () => {
    expect(unique([])).toEqual([])
  })
})

describe('flattenDeep', () => {
  test('aplana un nivel', () => {
    expect(flattenDeep([1, [2, 3]])).toEqual([1, 2, 3])
  })

  test('aplana múltiples niveles', () => {
    expect(flattenDeep([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4])
  })

  test('array plano no cambia', () => {
    expect(flattenDeep([1, 2, 3])).toEqual([1, 2, 3])
  })

  test('array vacío devuelve array vacío', () => {
    expect(flattenDeep([])).toEqual([])
  })
})

describe('chunk', () => {
  test('divide en grupos iguales', () => {
    expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]])
  })

  test('el último grupo puede ser más pequeño', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]])
  })

  test('size mayor que el array devuelve un solo grupo', () => {
    expect(chunk([1, 2], 10)).toEqual([[1, 2]])
  })

  test('array vacío devuelve array vacío', () => {
    expect(chunk([], 3)).toEqual([])
  })
})

describe('sortBy', () => {
  test('ordena ascendente por defecto', () => {
    const result = sortBy(articles, 'id')
    expect(result[0].id).toBe(1)
    expect(result[result.length - 1].id).toBe(4)
  })

  test('ordena descendente', () => {
    const result = sortBy(articles, 'id', 'desc')
    expect(result[0].id).toBe(4)
  })

  test('no muta el array original', () => {
    const original = [...articles]
    sortBy(articles, 'id', 'desc')
    expect(articles).toEqual(original)
  })
})
