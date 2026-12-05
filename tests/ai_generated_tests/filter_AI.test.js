import filter from '../../src/filter.js'
import { jest } from '@jest/globals'

describe('AI-generated: filter', () => {
  test('keeps matching numbers in their original order', () => {
    expect(filter([9, 2, 7, 4, 1], value => value > 3)).toStrictEqual([9, 7, 4])
  })

  test('filters objects using a property without cloning them', () => {
    const enabled = { id: 1, enabled: true }
    const disabled = { id: 2, enabled: false }
    const result = filter([disabled, enabled], value => value.enabled)

    expect(result).toStrictEqual([enabled])
    expect(result[0]).toBe(enabled)
  })

  test('preserves duplicate matching elements', () => {
    expect(filter([3, 1, 3, 2, 3], value => value === 3)).toStrictEqual([3, 3, 3])
  })

  test('returns all values in a new array when every value matches', () => {
    const input = [false, null, undefined, 0, '', NaN]
    const result = filter(input, () => true)

    expect(result).toStrictEqual(input)
    expect(result).not.toBe(input)
  })

  test('returns an empty array when no value matches', () => {
    expect(filter([1, 2, 3], () => false)).toStrictEqual([])
  })

  test.each([
    ['matching', true, ['only']], ['nonmatching', false, []],
  ])('handles a single %s element', (_label, matches, expected) => {
    expect(filter(['only'], () => matches)).toStrictEqual(expected)
  })

  test('returns an empty array without calling the predicate for empty input', () => {
    const predicate = jest.fn(() => true)

    expect(filter([], predicate)).toStrictEqual([])
    expect(predicate).not.toHaveBeenCalled()
  })

  test('passes each value, zero-based index, and original array to the predicate', () => {
    const input = ['x', 'y', 'z']
    const predicate = jest.fn(() => true)

    filter(input, predicate)

    expect(predicate).toHaveBeenCalledTimes(3)
    input.forEach((value, index) => {
      expect(predicate).toHaveBeenNthCalledWith(index + 1, value, index, input)
      expect(predicate.mock.calls[index][2]).toBe(input)
    })
  })

  test('allows matching by index', () => {
    expect(filter(['a', 'b', 'c', 'd'], (_value, index) => index % 2 === 1))
      .toStrictEqual(['b', 'd'])
  })

  test('continues evaluating after a match and after a rejection', () => {
    const predicate = jest.fn(value => value % 2 === 0)

    expect(filter([2, 1, 4, 3], predicate)).toStrictEqual([2, 4])
    expect(predicate).toHaveBeenCalledTimes(4)
  })

  test.each([
    ['true', true], ['a nonzero number', -1], ['a nonempty string', 'yes'],
    ['an empty array', []], ['an object', {}], ['a symbol', Symbol('match')],
  ])('accepts a truthy predicate result: %s', (_label, predicateResult) => {
    expect(filter(['value'], () => predicateResult)).toStrictEqual(['value'])
  })

  test.each([
    ['false', false], ['zero', 0], ['negative zero', -0], ['an empty string', ''],
    ['null', null], ['undefined', undefined], ['NaN', NaN],
  ])('rejects a falsy predicate result: %s', (_label, predicateResult) => {
    expect(filter(['value'], () => predicateResult)).toStrictEqual([])
  })

  test('uses truthiness for mixed input values when the predicate returns its input', () => {
    const object = {}
    const array = []

    expect(filter([0, 'text', false, null, object, undefined, array, NaN], value => value))
      .toStrictEqual(['text', object, array])
  })

  test('preserves frozen input and keeps nested arrays as elements', () => {
    const nested = [1, 2]
    const input = Object.freeze([nested, 'skip', null])
    const result = filter(input, value => Array.isArray(value))

    expect(result).toStrictEqual([nested])
    expect(result[0]).toBe(nested)
    expect(input).toStrictEqual([nested, 'skip', null])
  })

  test('returns independent result containers on repeated calls', () => {
    const input = [1, 2]
    const first = filter(input, () => true)
    const second = filter(input, () => true)

    first.push(3)
    expect(second).toStrictEqual([1, 2])
    expect(input).toStrictEqual([1, 2])
  })

  test('propagates predicate errors and stops before later elements', () => {
    const error = new Error('predicate failed')
    const visited = []

    expect(() => filter([1, 2, 3], value => {
      visited.push(value)
      if (value === 2) throw error
      return true
    })).toThrow(error)
    expect(visited).toStrictEqual([1, 2])
  })

  // Invalid/nullish inputs are outside the documented Array/Function signature.
  // These explicit robustness assumptions are explained in the accompanying report.
  test.each([['null', null], ['undefined', undefined]])(
    'treats a %s array as empty without calling the predicate', (_label, input) => {
      const predicate = jest.fn(() => true)
      const result = filter(input, predicate)

      expect(predicate).not.toHaveBeenCalled()
      expect(result).toStrictEqual([])
    },
  )

  test('returns an empty array when both arguments are omitted', () => {
    expect(filter()).toStrictEqual([])
  })

  test.each([
    ['undefined', undefined], ['null', null], ['a boolean', true],
    ['a number', 1], ['a string', 'predicate'], ['an object', {}],
  ])('throws TypeError for a non-callable predicate on nonempty input: %s', (_label, predicate) => {
    expect(() => filter([1], predicate)).toThrow(TypeError)
  })
})

