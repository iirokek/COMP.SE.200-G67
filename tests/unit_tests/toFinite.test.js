import toFinite from '../../src/toFinite.js'

describe('toFinite', () => {
  test('returns a normal number', () => {
    const result = toFinite(5.5)

    expect(result).toBe(5.5)
  })

  test('converts a string to a number', () => {
    const result = toFinite('10.5')

    expect(result).toBe(10.5)
  })

  test('converts Infinity to a finite number', () => {
    const result = toFinite(Infinity)

    expect(result).toBe(Number.MAX_VALUE)
  })

  test('returns zero for NaN', () => {
    const result = toFinite(NaN)

    expect(result).toBe(0)
  })
  test('converts negative Infinity to finite number', () => {
    const result = toFinite(-Infinity)

    expect(result).toBe(-Number.MAX_VALUE)
  })
})