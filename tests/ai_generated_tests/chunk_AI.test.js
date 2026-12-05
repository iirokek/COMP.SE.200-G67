import chunk from '../../src/chunk.js'

describe('AI-generated: chunk', () => {
  // Expected groups are literal examples derived from the public grouping contract.
  test.each([
    ['evenly divisible input', [2, 4, 6, 8], 2, [[2, 4], [6, 8]]],
    ['a final partial group', [2, 4, 6, 8, 10], 2, [[2, 4], [6, 8], [10]]],
    ['unit-sized groups', [2, 4, 6], 1, [[2], [4], [6]]],
    ['a size equal to the array length', [2, 4, 6], 3, [[2, 4, 6]]],
    ['a size greater than the array length', [2, 4, 6], 4, [[2, 4, 6]]],
    ['a single element', [7], 1, [[7]]],
    ['an empty array', [], 2, []],
    ['duplicate elements', [4, 4, 4, 4], 2, [[4, 4], [4, 4]]],
    ['mixed element types', [0, false, null, undefined, 'x', NaN], 3,
      [[0, false, null], [undefined, 'x', NaN]]],
  ])('creates the expected chunks for %s', (_label, input, size, expected) => {
    expect(chunk(input, size)).toStrictEqual(expected)
  })

  test('defaults to one element per chunk when size is omitted', () => {
    expect(chunk(['x', 'y'])).toStrictEqual([['x'], ['y']])
  })

  test('uses the default size when size is explicitly undefined', () => {
    expect(chunk(['x', 'y'], undefined)).toStrictEqual([['x'], ['y']])
  })

  // These expectations extend the public contract using the conversion helpers'
  // documented integer conversion and the explicit non-positive-size guard.
  test.each([
    ['zero', 0], ['negative zero', -0], ['a negative integer', -2],
    ['a negative fraction', -1.5], ['a positive fraction below one', 0.9],
    ['NaN', NaN], ['null', null], ['false', false],
    ['an empty string', ''], ['a nonnumeric string', 'invalid'],
    ['a symbol', Symbol('size')],
  ])('returns no chunks when size converts to zero or less: %s', (_label, size) => {
    expect(chunk([2, 4, 6], size)).toStrictEqual([])
  })

  test.each([
    ['a positive fraction', 2.9], ['a numeric string', '2'],
    ['a padded numeric string', ' 2 '], ['a boxed number', new Number(2)],
    ['an object with numeric valueOf', { valueOf: () => 2 }],
  ])('normalizes %s to an integer chunk size', (_label, size) => {
    expect(chunk([2, 4, 6, 8], size)).toStrictEqual([[2, 4], [6, 8]])
  })

  test.each([['null', null], ['undefined', undefined]])(
    'treats a %s array as empty', (_label, input) => {
      expect(chunk(input, 2)).toStrictEqual([])
    },
  )

  test('returns an empty result when the array argument is omitted', () => {
    expect(chunk()).toStrictEqual([])
  })

  test('preserves the input and creates new group arrays for frozen input', () => {
    const first = { id: 1 }
    const second = { id: 2 }
    const input = Object.freeze([first, second])
    const result = chunk(input, 2)

    expect(result).toStrictEqual([[first, second]])
    expect(result).not.toBe(input)
    expect(result[0]).not.toBe(input)
    expect(result[0][0]).toBe(first)
    expect(result[0][1]).toBe(second)
    expect(input).toStrictEqual([first, second])
  })

  test('keeps nested arrays as elements instead of flattening them', () => {
    const nested = [1, 2]
    const result = chunk([nested, null], 2)

    expect(result).toStrictEqual([[nested, null]])
    expect(result[0][0]).toBe(nested)
  })

  test('returns independent group containers on repeated calls', () => {
    const input = [2, 4]
    const first = chunk(input, 2)
    const second = chunk(input, 2)

    first[0].push(6)
    expect(second).toStrictEqual([[2, 4]])
    expect(input).toStrictEqual([2, 4])
  })

  test('propagates an error thrown while converting the size', () => {
    const error = new Error('size conversion failed')
    const size = { valueOf() { throw error } }

    expect(() => chunk([2, 4], size)).toThrow(error)
  })
})
