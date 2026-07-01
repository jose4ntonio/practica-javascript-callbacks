// =========================================================
// Práctica: Callbacks - José Antonio González Valle - 235621
// =========================================================

// =======================================
// Ejercicio 1: Temporizador con Callback
// =======================================

// Esta es la función principal que espera 3 segundos
function temporizador(callback) {
  console.log("Iniciando temporizador... espera 3 segundos.");
  
  // "setTimeout" que recibe la función a ejecutar y el tiempo en milisegundos
  setTimeout(() => {
    // Cuando pasan los 3 segundos, ejecutamos el callback que nos mandaron
    callback();
  }, 3000);
}

// Función callback que pasaremos como parámetro
function mensajeExito() {
  console.log("¡Tiempo cumplido! El temporizador ha terminado.");
}


// =======================================
// Ejercicio 2: Operaciones Matemáticas
// =======================================

// Función principal que recibe los números y la operación (el callback)
function calcular(num1, num2, operacion) {
  // Ejecuta la operación que le pasemos y guarda el resultado
  const resultado = operacion(num1, num2);
  console.log(`El resultado de la operación es: ${resultado}`);
}

// Aquí creamos los callbacks para cada operación matemática
const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => a / b;


// =========================================================
// Ejercicio 3: Preparación de una Receta (Secuencia Asíncrona)
// =========================================================

// Paso 1: Cortar ingredientes (tarda 2 segundos)
function cortarIngredientes(siguientePaso) {
  console.log("Paso 1: Empezamos a cortar y preparar los ingredientes...");
  setTimeout(() => {
    console.log("¡Los ingredientes ya están listos y cortados!");
    // Llamamos al siguiente paso de la receta
    siguientePaso();
  }, 2000);
}

// Paso 2: Cocinar (tarda 3 segundos)
function cocinar(siguientePaso) {
  console.log("Paso 2: Ponemos y revolvemos todo en la estufa para cocinar...");
  setTimeout(() => {
    console.log("¡Hmmm... La comida ya está bien cocinada! :-9");
    // Llamamos al último paso
    siguientePaso();
  }, 3000);
}

// Paso 3: Servir el plato (acción inmediata)
function servirPlato() {
  console.log("Paso 3: Disfruta ;) ¡A comer!");
}


// ===========================================
// SECCIÓN DE PRUEBAS (Ejecución del código)
// ===========================================
console.log("=== INICIANDO PRUEBAS DE LA PRÁCTICA ===");

// 1. Probamos el Ejercicio 1 (Temporizador)
temporizador(mensajeExito);

// 2. Probamos el Ejercicio 2 (Operaciones)
console.log("\n--- Probando Operaciones Matemáticas ---");
calcular(10, 5, sumar);        
// calcular(10, 5, restar);     
// calcular(10, 5, multiplicar); 
// calcular(10, 5, dividir); 

// 3. Probamos el Ejercicio 3 (Receta con Callback Hell básico)
// Aquí anidamos las funciones para que se ejecuten estrictamente en orden
console.log("\n--- Iniciando la Receta de Cocina ---");
cortarIngredientes(() => {
  cocinar(() => {
    servirPlato();
  });
});
