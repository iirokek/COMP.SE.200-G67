import chunk from '../../src/chunk.js'

describe('chunk', () => {
  test('C01: splits four numbers into pairs', () => {
    const numbers = [1, 2, 3, 4]
    const result = chunk(numbers, 2)

    expect(result).toStrictEqual([[1, 2], [3, 4]])
  })

  test('C02: leaves the last number in its own chunk', () => {
    const numbers = [1, 2, 3, 4, 5]
    const result = chunk(numbers, 2)

    expect(result).toStrictEqual([[1, 2], [3, 4], [5]])
  })

  test('C03: puts each number in its own chunk when size is 1', () => {
    const numbers = [1, 2, 3]
    const result = chunk(numbers, 1)

    expect(result).toStrictEqual([[1], [2], [3]])
  })

  test('C04: returns one chunk when size is larger than the array', () => {
    const numbers = [1, 2, 3]
    const result = chunk(numbers, 5)

    expect(result).toStrictEqual([[1, 2, 3]])
  })

  test('C05: handles an empty array', () => {
    const numbers = []
    const result = chunk(numbers, 2)

    expect(result).toStrictEqual([])
  })

  test('C06: returns an empty array when size is 0', () => {
    const numbers = [1, 2, 3]
    const result = chunk(numbers, 0)

    expect(result).toStrictEqual([])
  })

  test('C07: returns an empty array when size is negative', () => {
    const numbers = [1, 2, 3]
    const result = chunk(numbers, -1)

    expect(result).toStrictEqual([])
  })

  test('C08: rounds size 2.5 down to 2', () => {
    const numbers = [1, 2, 3, 4]
    const result = chunk(numbers, 2.5)

    expect(result).toStrictEqual([[1, 2], [3, 4]])
  })
})
