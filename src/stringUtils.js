/**
 * Tarea 2: Utilidades de strings.
 * Todas son funciones puras — misma entrada, misma salida, sin efectos secundarios.
 */

/**
 * Convierte un texto a slug URL-friendly.
 * 'Hola Mundo!' → 'hola-mundo'
 * 'Node.js Avanzado' → 'nodejs-avanzado'
 */
function slugify(text) {
  // TODO: minúsculas, eliminar acentos, reemplazar espacios por guiones,
  // eliminar caracteres especiales
}

/**
 * Trunca un texto a maxLength caracteres añadiendo '...' si lo supera.
 * Si el texto es más corto que maxLength, lo devuelve tal cual.
 */
function truncate(text, maxLength) {
  // TODO
}

/**
 * Primera letra en mayúscula, resto en minúsculas.
 * 'hOLA MUNDO' → 'Hola mundo'
 */
function capitalize(text) {
  // TODO
}

/**
 * Cuenta las palabras de un texto.
 * Los espacios múltiples cuentan como uno.
 * '' → 0
 */
function countWords(text) {
  // TODO
}

/**
 * Enmascara un email mostrando solo el primer carácter y el dominio.
 * 'ana.garcia@gmail.com' → 'a**@gmail.com'
 */
function maskEmail(email) {
  // TODO
}

/**
 * Devuelve true si el texto es un palíndromo.
 * Ignora mayúsculas, espacios y signos de puntuación.
 * 'Anita lava la tina' → true
 */
function isPalindrome(text) {
  // TODO
}

module.exports = { slugify, truncate, capitalize, countWords, maskEmail, isPalindrome }
