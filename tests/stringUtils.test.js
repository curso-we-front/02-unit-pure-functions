const { slugify, truncate, capitalize, countWords, maskEmail, isPalindrome } = require('../src/stringUtils')

describe('slugify', () => {
  test('convierte espacios en guiones', () => {
    expect(slugify('Hola Mundo')).toBe('hola-mundo')
  })

  test('elimina caracteres especiales', () => {
    expect(slugify('¡Hola, Mundo!')).toBe('hola-mundo')
  })

  test('elimina acentos', () => {
    expect(slugify('Introducción a Node.js')).toBe('introduccion-a-nodejs')
  })

  test('maneja espacios múltiples', () => {
    expect(slugify('hola   mundo')).toBe('hola-mundo')
  })

  test('string vacío devuelve string vacío', () => {
    expect(slugify('')).toBe('')
  })
})

describe('truncate', () => {
  test('no trunca si el texto es más corto que maxLength', () => {
    expect(truncate('Hola', 10)).toBe('Hola')
  })

  test('trunca y añade puntos suspensivos', () => {
    expect(truncate('Hola mundo cruel', 8)).toBe('Hola mun...')
  })

  test('no trunca si la longitud es exacta', () => {
    expect(truncate('Hola', 4)).toBe('Hola')
  })

  test('string vacío devuelve string vacío', () => {
    expect(truncate('', 10)).toBe('')
  })
})

describe('capitalize', () => {
  test('pone la primera letra en mayúscula', () => {
    expect(capitalize('hola mundo')).toBe('Hola mundo')
  })

  test('convierte el resto a minúsculas', () => {
    expect(capitalize('hOLA MUNDO')).toBe('Hola mundo')
  })

  test('string vacío devuelve string vacío', () => {
    expect(capitalize('')).toBe('')
  })
})

describe('countWords', () => {
  test('cuenta palabras normales', () => {
    expect(countWords('hola mundo cruel')).toBe(3)
  })

  test('espacios múltiples no cuentan como palabras extra', () => {
    expect(countWords('hola   mundo')).toBe(2)
  })

  test('string vacío devuelve 0', () => {
    expect(countWords('')).toBe(0)
  })

  test('una sola palabra', () => {
    expect(countWords('hola')).toBe(1)
  })
})

describe('maskEmail', () => {
  test('enmascara el nombre dejando solo la primera letra', () => {
    expect(maskEmail('ana@gmail.com')).toBe('a**@gmail.com')
  })

  test('mantiene el dominio completo', () => {
    expect(maskEmail('carlos.lopez@empresa.es')).toBe('c**@empresa.es')
  })
})

describe('isPalindrome', () => {
  test('detecta palíndromos simples', () => {
    expect(isPalindrome('radar')).toBe(true)
  })

  test('ignora mayúsculas', () => {
    expect(isPalindrome('Radar')).toBe(true)
  })

  test('ignora espacios', () => {
    expect(isPalindrome('Anita lava la tina')).toBe(true)
  })

  test('devuelve false si no es palíndromo', () => {
    expect(isPalindrome('hola mundo')).toBe(false)
  })
})
