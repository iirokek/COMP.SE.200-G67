import toNumber from '../../src/toNumber.js'

describe('toNumber', () => {
  test('converts a price string to a number', () => {
    const result = toNumber('12.50')

    expect(result).toBe(12.5)
  })

  test('returns the same number', () => {
    const result = toNumber(25)

    expect(result).toBe(25)
  })

  test('converts a string with spaces', () => {
    const result = toNumber(' 15.5 ')

    expect(result).toBe(15.5)
  })

  test('returns NaN for invalid text', () => {
    const result = toNumber('bread')

    expect(Number.isNaN(result)).toBe(true)
  })
  test('converts true to a number', () => {
    const result = toNumber(true)

    expect(result).toBe(1)
  })

  test('converts null to zero', () => {
    const result = toNumber(null)

    expect(result).toBe(0)
  })

  test('converts an object with valueOf', () => {
    const value = { valueOf: () => '8.5' }
    const result = toNumber(value)

    expect(result).toBe(8.5)
  })

  test('converts an array with one number', () => {
    const result = toNumber([5])

    expect(result).toBe(5)
  })

  test('converts a binary string', () => {
    const result = toNumber('0b101')

    expect(result).toBe(5)
  })

  test('converts an octal string', () => {
    const result = toNumber('0o17')

    expect(result).toBe(15)
  })

  test('returns NaN for invalid hexadecimal', () => {
    const result = toNumber('-0x1')

    expect(Number.isNaN(result)).toBe(true)
  })

  test('returns NaN for a symbol', () => {
    const result = toNumber(Symbol('food'))

    expect(Number.isNaN(result)).toBe(true)
  })
})