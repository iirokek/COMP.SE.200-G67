import upperFirst from '../../src/upperFirst.js'

describe('upperFirst', () => {
  test('makes the first letter uppercase', () => {
    const result = upperFirst('bread')

    expect(result).toBe('Bread')
  })

  test('keeps the other letters unchanged', () => {
    const result = upperFirst('bREAD')

    expect(result).toBe('BREAD')
  })

  test('handles a product name with spaces', () => {
    const result = upperFirst('oat milk')

    expect(result).toBe('Oat milk')
  })

  test('handles an empty string', () => {
    const result = upperFirst('')

    expect(result).toBe('')
  })
})