import {
  agregarTarea,
  listarTareas,
  buscarTareaPorId,
  actualizarEstadoTarea,
  eliminarTarea,
  filtrarPorEstado,
  obtenerResumen,
  hayTareasPendientes,
  estanTodasCompletadas,
  ordenarTareasPorTitulo,
  obtenerTitulos,
} from "./tareas.js";

const titulo = (texto) => console.log(`\n=== ${texto} ===`);

// 1. Registrar tres tareas
let tareas = [];
tareas = agregarTarea(tareas, "Estudiar JavaScript");
tareas = agregarTarea(tareas, "Hacer las compras");
tareas = agregarTarea(tareas, "Ayudar con el informe");
titulo("==== Tareas registradas ====");
console.table(listarTareas(tareas));

// Validación: título solo con espacios
titulo("Intento de crear una tarea con título inválido");
try {
  agregarTarea(tareas, "   ");
} catch (error) {
  console.log("Error capturado:", error.message);
}

// Búsqueda
titulo("Búsqueda por ID");
console.log("ID 2:", buscarTareaPorId(tareas, 2));
console.log("ID 99:", buscarTareaPorId(tareas, 99));

// 2. Actualizar una tarea
tareas = actualizarEstadoTarea(tareas, 1, "en_progreso");
tareas = actualizarEstadoTarea(tareas, 2, "completada");
titulo("Después de actualizar estados");
console.table(tareas);

titulo("Intento de usar un estado inválido");
try {
  actualizarEstadoTarea(tareas, 1, "cancelada");
} catch (error) {
  console.log("Error capturado:", error.message);
}

// 3. Filtrar
titulo("Tareas pendientes");
console.table(filtrarPorEstado(tareas, "pendiente"));

// 4. Resumen y verificaciones booleanas
titulo("Resumen");
console.log(obtenerResumen(tareas));
console.log("¿Hay pendientes?:", hayTareasPendientes(tareas));
console.log("¿Todas completadas?:", estanTodasCompletadas(tareas));

// 5. Ordenar y obtener títulos
titulo("Ordenadas por título");
console.table(ordenarTareasPorTitulo(tareas));
console.log("Original sin cambios:", obtenerTitulos(tareas));
console.log("Títulos ordenados:", obtenerTitulos(ordenarTareasPorTitulo(tareas)));

// 6. Eliminar una tarea
tareas = eliminarTarea(tareas, 2);
titulo("Después de eliminar la tarea 2");
console.table(tareas);
console.log("Resumen final:", obtenerResumen(tareas));
