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
})