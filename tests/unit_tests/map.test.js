import map from '../../src/map.js'

describe('map', () => {
  test('multiplies each number by two', () => {
    const numbers = [1, 2, 3]
    const result = map(numbers, number => number * 2)

    expect(result).toStrictEqual([2, 4, 6])
  })

  test('returns product names', () => {
    const products = [
      { name: 'Bread', price: 5 },
      { name: 'Milk', price: 2 }
    ]
    const result = map(products, product => product.name)

    expect(result).toStrictEqual(['Bread', 'Milk'])
  })

  test('handles an empty array', () => {
    const result = map([], number => number * 2)

    expect(result).toStrictEqual([])
  })

  test('uses the index of each element', () => {
    const items = ['a', 'b', 'c']
    const result = map(items, (item, index) => index)

    expect(result).toStrictEqual([0, 1, 2])
  })
  test('handles null input', () => {
    const result = map(null, number => number * 2)

    expect(result).toStrictEqual([])
  })
})