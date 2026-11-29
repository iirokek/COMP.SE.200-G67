import filter from '../../src/filter.js'

describe('filter', () => {
  test('F01: returns numbers greater than 3', () => {
    const numbers = [1, 2, 3, 4, 5]
    const result = filter(numbers, number => number > 3)

    expect(result).toStrictEqual([4, 5])
  })

  test('F02: returns an empty array when nothing matches', () => {
    const numbers = [1, 2, 3]
    const result = filter(numbers, number => number > 5)

    expect(result).toStrictEqual([])
  })

  test('F03: keeps all numbers when they all match', () => {
    const numbers = [1, 2, 3]
    const result = filter(numbers, number => number > 0)

    expect(result).toStrictEqual([1, 2, 3])
  })

  test('F04: handles an empty array', () => {
    const numbers = []
    const result = filter(numbers, number => number > 0)

    expect(result).toStrictEqual([])
  })

  test('F05: returns only positive numbers', () => {
    const numbers = [-3, -1, 0, 2, 4]
    const result = filter(numbers, number => number > 0)

    expect(result).toStrictEqual([2, 4])
  })

  test('F06: keeps both Apple entries', () => {
    const items = ['Apple', 'Bread', 'Apple']
    const result = filter(items, item => item === 'Apple')

    expect(result).toStrictEqual(['Apple', 'Apple'])
  })

  test('F07: returns products with a price below 20', () => {
    const products = [
      { price: 5 },
      { price: 15 },
      { price: 25 }
    ]
    const result = filter(products, product => product.price < 20)

    expect(result).toStrictEqual([{ price: 5 }, { price: 15 }])
  })
})
