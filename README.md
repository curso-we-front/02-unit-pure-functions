# 02 — Testear Funciones Puras: Utils y Helpers

## Objetivo

Aprender a identificar casos de test relevantes para funciones de utilidad reales: fechas, strings, arrays y objetos. El foco está en pensar qué casos pueden fallar, no solo en el caso feliz.

## ¿Qué es una función pura?

Una función pura:
- Dado el mismo input, siempre devuelve el mismo output
- No tiene efectos secundarios (no modifica estado externo, no llama a APIs)

Las funciones puras son las más fáciles de testear porque no necesitas mocks ni setup complejo.

## La regla de los casos de test

Para cada función, piensa en:
1. **Caso feliz** — el input típico que debería funcionar
2. **Casos límite** — cero, vacío, un solo elemento, el máximo
3. **Casos de error** — inputs inválidos, tipos incorrectos, null/undefined

## Tareas

### Tarea 1 — Utils de fechas (`src/dateUtils.js`)
Implementa y testea:
```js
formatDate(date, format)      // 'DD/MM/YYYY', 'YYYY-MM-DD', 'DD MMM YYYY'
isWeekend(date)               // true si es sábado o domingo
daysBetween(date1, date2)     // número de días entre dos fechas
addDays(date, n)              // devuelve nueva fecha + n días
isExpired(date)               // true si la fecha es anterior a hoy
```
Casos límite a cubrir: año bisiesto, cambio de mes, cambio de año, mismo día.

### Tarea 2 — Utils de strings (`src/stringUtils.js`)
Implementa y testea:
```js
slugify(text)                 // 'Hola Mundo!' → 'hola-mundo'
truncate(text, maxLength)     // corta y añade '...' si supera el límite
capitalize(text)              // primera letra en mayúscula
countWords(text)              // número de palabras
maskEmail(email)              // 'ana@gmail.com' → 'a**@gmail.com'
isPalindrome(text)            // ignora mayúsculas y espacios
```
Casos límite: string vacío, un solo carácter, acentos, espacios múltiples.

### Tarea 3 — Utils de arrays (`src/arrayUtils.js`)
Implementa y testea:
```js
groupBy(array, key)           // agrupa objetos por el valor de una clave
unique(array)                 // elimina duplicados (por valor)
flattenDeep(array)            // aplana arrays anidados infinitamente
chunk(array, size)            // divide en grupos de tamaño size
sortBy(array, key, order)     // ordena objetos por campo, 'asc' o 'desc'
```
Casos límite: array vacío, array de un elemento, grupos desiguales en chunk.

### Tarea 4 — ¿Cuántos tests son suficientes?
En `tests/coverage.test.js`, reflexiona sobre qué casos cubrir para esta función:
```js
function parseQueryString(qs) {
  // '?name=Ana&age=30&active=true' → { name: 'Ana', age: '30', active: 'true' }
}
```
Escribe al menos 6 tests que cubran casos distintos. Luego ejecuta `npm run test:coverage` y comprueba que llegas al 100% de líneas.

## Estructura esperada

```
02-unit-pure-functions/
├── src/
│   ├── dateUtils.js
│   ├── stringUtils.js
│   └── arrayUtils.js
├── tests/
│   ├── dateUtils.test.js
│   ├── stringUtils.test.js
│   ├── arrayUtils.test.js
│   └── coverage.test.js
└── package.json
```

## Criterios de evaluación

- [ ] Cada función tiene tests de caso feliz, límite y error
- [ ] Los nombres de los tests describen el caso concreto, no "funciona bien"
- [ ] `slugify('')` tiene su propio test (caso límite)
- [ ] `groupBy` con array vacío tiene su propio test
- [ ] La cobertura de `parseQueryString` llega al 100%
