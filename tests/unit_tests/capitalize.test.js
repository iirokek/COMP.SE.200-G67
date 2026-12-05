import capitalize from '../../src/capitalize.js'

describe('capitalize', () => {
  test('capitalizes a lowercase word', () => {
    const result = capitalize('bread')

    expect(result).toBe('Bread')
  })

  test('converts uppercase letters to lowercase', () => {
    const result = capitalize('BREAD')

    expect(result).toBe('Bread')
  })

  test('capitalizes a product description', () => {
    const result = capitalize('FRESH OAT MILK')

    expect(result).toBe('Fresh oat milk')
  })

  test('handles an empty string', () => {
    const result = capitalize('')

    expect(result).toBe('')
  })
})