import toString from '../../src/toString.js'

describe('toString', () => {
  test('converts a number to a string', () => {
    const result = toString(25)

    expect(result).toBe('25')
  })

  test('returns the same string', () => {
    const result = toString('Bread')

    expect(result).toBe('Bread')
  })

  test('converts an array to a string', () => {
    const result = toString([1, 2, 3])

    expect(result).toBe('1,2,3')
  })

  test('returns an empty string for null', () => {
    const result = toString(null)

    expect(result).toBe('')
  })
    test('converts negative zero to string', () => {
    const result = toString(-0)

    expect(result).toBe('-0')
  })

  test('converts a symbol to string', () => {
    const result = toString(Symbol('food'))

    expect(result).toBe('Symbol(food)')
  })
})