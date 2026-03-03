/**
 * Tarea 1: Utilidades de fechas.
 *
 * IMPORTANTE para los tests: las funciones que dependen de "hoy"
 * (como isExpired) son más difíciles de testear porque el resultado
 * cambia según el día. Verás cómo resolverlo en el ejercicio 04 con fake timers.
 * Por ahora, testéalas con fechas claramente pasadas o futuras.
 */

/**
 * Formatea una fecha según el formato indicado.
 * Soporta: 'DD/MM/YYYY', 'YYYY-MM-DD', 'DD MMM YYYY'
 * Ejemplo: formatDate(new Date('2024-01-15'), 'DD/MM/YYYY') → '15/01/2024'
 */
function formatDate(date, format) {
  // TODO
}

/**
 * Devuelve true si la fecha cae en sábado o domingo.
 */
function isWeekend(date) {
  // TODO
}

/**
 * Número de días completos entre dos fechas (valor absoluto).
 * El orden de los argumentos no importa.
 */
function daysBetween(date1, date2) {
  // TODO
}

/**
 * Devuelve una nueva fecha resultado de sumar n días.
 * n puede ser negativo para restar días.
 * NO muta la fecha original.
 */
function addDays(date, n) {
  // TODO
}

/**
 * Devuelve true si la fecha es anterior a hoy.
 */
function isExpired(date) {
  // TODO
}

module.exports = { formatDate, isWeekend, daysBetween, addDays, isExpired }
