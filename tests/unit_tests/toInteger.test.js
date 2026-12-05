import toInteger from '../../src/toInteger.js'

describe('toInteger', () => {
  test('converts a decimal number to an integer', () => {
    const result = toInteger(3.8)

    expect(result).toBe(3)
  })

  test('converts a negative decimal number', () => {
    const result = toInteger(-4.6)

    expect(result).toBe(-4)
  })

  test('converts a string number to an integer', () => {
    const result = toInteger('12.7')

    expect(result).toBe(12)
  })

  test('returns zero for invalid text', () => {
    const result = toInteger('abc')

    expect(result).toBe(0)
  })
})