// Funciones de negocio del gestor de tareas.


export const ESTADOS = ["pendiente", "en_progreso", "completada"];


function validarArreglo(tareas) {
  if (!Array.isArray(tareas)) {
    throw new TypeError("Se esperaba un arreglo de tareas");
  }
}

function validarEstado(estado) {
  if (!ESTADOS.includes(estado)) {
    throw new Error(
      `Estado inválido: "${estado}". Debe ser uno de: ${ESTADOS.join(", ")}`
    );
  }
}

function siguienteId(tareas) {
  return tareas.reduce((max, t) => Math.max(max, t.id), 0) + 1;
}

// ---------- RF-01 · Spread ----------
export function agregarTarea(tareas, titulo) {
  validarArreglo(tareas);
  if (typeof titulo !== "string" || titulo.trim() === "") {
    throw new Error("El título es obligatorio y no puede estar vacío ni contener solo espacios");
  }
  const nueva = { id: siguienteId(tareas), titulo: titulo.trim(), estado: "pendiente" };
  return [...tareas, nueva];
}

// ---------- RF-02 · Arreglos ----------
export function listarTareas(tareas) {
  validarArreglo(tareas);
  return [...tareas];
}

// ---------- RF-03 · find() ----------
export function buscarTareaPorId(tareas, id) {
  validarArreglo(tareas);
  return tareas.find((tarea) => tarea.id === id) ?? null;
}

// ---------- RF-04 · map() ----------
export function actualizarEstadoTarea(tareas, id, estado) {
  validarArreglo(tareas);
  validarEstado(estado);
  if (buscarTareaPorId(tareas, id) === null) {
    throw new Error(`No existe una tarea con id ${id}`);
  }
  return tareas.map((tarea) => (tarea.id === id ? { ...tarea, estado } : tarea));
}

// ---------- RF-05 · filter() ----------
export function eliminarTarea(tareas, id) {
  validarArreglo(tareas);
  return tareas.filter((tarea) => tarea.id !== id);
}

// ---------- RF-06 · filter() ----------
export function filtrarPorEstado(tareas, estado) {
  validarArreglo(tareas);
  validarEstado(estado);
  return tareas.filter((tarea) => tarea.estado === estado);
}

// ---------- RF-07 · reduce() ----------
export function obtenerResumen(tareas) {
  validarArreglo(tareas);
  return tareas.reduce(
    (resumen, tarea) =>
      ESTADOS.includes(tarea.estado)
        ? { ...resumen, [tarea.estado]: resumen[tarea.estado] + 1 }
        : resumen,
    { pendiente: 0, en_progreso: 0, completada: 0 }
  );
}

// ---------- RF-08 · some() ----------
export function hayTareasPendientes(tareas) {
  validarArreglo(tareas);
  return tareas.some((tarea) => tarea.estado === "pendiente");
}

// ---------- RF-09 · every() ----------
export function estanTodasCompletadas(tareas) {
  validarArreglo(tareas);
  return tareas.length > 0 && tareas.every((tarea) => tarea.estado === "completada");
}

// ---------- RF-10 · sort() ----------
export function ordenarTareasPorTitulo(tareas) {
  validarArreglo(tareas);
  return [...tareas].sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));
}

// ---------- RF-11 · map() ----------
export function obtenerTitulos(tareas) {
  validarArreglo(tareas);
  return tareas.map((tarea) => tarea.titulo);
}
