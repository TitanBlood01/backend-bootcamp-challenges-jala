// Un simple programa en TypeScript
function greeting(nombre: string): string {
    return `¡Hola, ${nombre}! Bienvenido a TypeScript.`;
}

// Definir una interfaz
interface Estudiante {
    nombre: string;
    edad: number;
    curso: string;
}

// Crear un objeto de tipo Estudiante
const estudiante: Estudiante = {
    nombre: "Estudiante",
    edad: 25,
    curso: "TypeScript Avanzado"
};

// Imprimir mensajes en consola
console.log(greeting(estudiante.nombre));
console.log("Datos del estudiante:");
console.log(`Nombre: ${estudiante.nombre}`);
console.log(`Edad: ${estudiante.edad}`);
console.log(`Curso: ${estudiante.curso}`);

// Un pequeño cálculo para demostrar más funcionalidades
const años_para_graduarse: number = 2;
console.log(`Te graduarás en ${años_para_graduarse} años, 
    cuando tengas ${estudiante.edad + años_para_graduarse} años.`);
