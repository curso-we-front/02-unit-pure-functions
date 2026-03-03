/**
 * Tarea 3: Utilidades de arrays.
 */

/**
 * Agrupa un array de objetos por el valor de una clave.
 * groupBy([{type:'a'},{type:'b'},{type:'a'}], 'type')
 * → { a: [{type:'a'},{type:'a'}], b: [{type:'b'}] }
 */
function groupBy(array, key) {
  // TODO
}

/**
 * Devuelve un nuevo array sin duplicados.
 * unique([1, 2, 2, 3, 1]) → [1, 2, 3]
 */
function unique(array) {
  // TODO
}

/**
 * Aplana arrays anidados a cualquier profundidad.
 * flattenDeep([1, [2, [3, [4]]]]) → [1, 2, 3, 4]
 */
function flattenDeep(array) {
  // TODO
}

/**
 * Divide un array en grupos de tamaño size.
 * chunk([1,2,3,4,5], 2) → [[1,2],[3,4],[5]]
 */
function chunk(array, size) {
  // TODO
}

/**
 * Ordena un array de objetos por el valor de una clave.
 * @param {'asc'|'desc'} order
 */
function sortBy(array, key, order = 'asc') {
  // TODO: no mutes el array original, devuelve uno nuevo
}

module.exports = { groupBy, unique, flattenDeep, chunk, sortBy }
