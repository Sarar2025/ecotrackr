/**
* MÓDULO: EcoCalculadora
 * AUTOR: sara rivera salazar
 * FECHA: 2026
 * DESCRIPCIÓN: Módulo de operaciones matemáticas reutilizable
 * VERSIÓN: 1.0.0
*/
const ecoCalculadora = {
/**
* Suma dos números
* @param {number} numeroUno - Primer número
* @param {number} numeroDos - Segundo número
* @returns {number} Resultado de la suma
*/
sumar: function(numeroUno, numeroDos) {
return numeroUno + numeroDos;
},

/**
* Resta dos números
*/
restar: function(numeroUno, numeroDos) {
return numeroUno - numeroDos;
},

/**
* Multiplica dos números
*/

multiplicar: function(numeroUno, numeroDos) {
return numeroUno * numeroDos;
},

/**
* Divide dos números, valida división por cero
*/
dividir: function(numeroUno, numeroDos) {
if (numeroDos === 0) {
return "Error: No se puede dividir por cero";
}
return numeroUno / numeroDos;
},

/**
* Calcula el porcentaje de un número
* @param {number} total - Valor total
* @param {number} porcentaje - Porcentaje a calcular (sin símbolo)
* @returns {number} Valor del porcentaje
*/
calcularPorcentaje: function(total, porcentaje) {
return (total * porcentaje) / 100;
},

/**

* Saludo ecológico
* @param {string} nombre - Nombre del usuario
* @returns {string} Mensaje personalizado
*/
saludar: function(nombre) {
return "🌿 Hola " + nombre + ", hoy reciclarás código y cuidarás el planeta";
}
};