import slice from '../../src/slice.js'

describe('slice', () => {
  test('returns elements between two indexes', () => {
    const numbers = [1, 2, 3, 4, 5]
    const result = slice(numbers, 1, 3)

    expect(result).toStrictEqual([2, 3])
  })

  test('returns elements from the starting index', () => {
    const numbers = [1, 2, 3, 4]
    const result = slice(numbers, 2)

    expect(result).toStrictEqual([3, 4])
  })

  test('handles an empty array', () => {
    const result = slice([], 0, 2)

    expect(result).toStrictEqual([])
  })

  test('handles a negative starting index', () => {
    const numbers = [1, 2, 3, 4]
    const result = slice(numbers, -2)

    expect(result).toStrictEqual([3, 4])
  })

  test('handles an ending index larger than the array', () => {
    const numbers = [1, 2, 3]
    const result = slice(numbers, 0, 5)

    expect(result).toStrictEqual([1, 2, 3])
  })
})