import test from "node:test";
import assert from "node:assert/strict";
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
} from "../src/tareas.js";

const crearBase = () => [
  { id: 1, titulo: "Zapatos", estado: "pendiente" },
  { id: 2, titulo: "Estudiar JavaScript", estado: "en_progreso" },
  { id: 3, titulo: "Barrer", estado: "completada" },
];

// CP-01
test("CP-01 agregarTarea agrega con ID único y estado pendiente", () => {
  const original = crearBase();
  const resultado = agregarTarea(original, "Nueva tarea");
  assert.equal(resultado.length, 4);
  assert.deepEqual(resultado[3], { id: 4, titulo: "Nueva tarea", estado: "pendiente" });
  assert.equal(original.length, 3, "no muta el original");
  assert.notEqual(resultado, original);
});

test("agregarTarea sobre arreglo vacío usa id 1", () => {
  assert.deepEqual(agregarTarea([], "A"), [{ id: 1, titulo: "A", estado: "pendiente" }]);
});

test("agregarTarea genera ID único tras eliminar tareas", () => {
  const sinUltima = eliminarTarea(crearBase(), 2);
  const ids = agregarTarea(sinUltima, "X").map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length);
});

// CP-02
test("CP-02 agregarTarea rechaza título de solo espacios", () => {
  assert.throws(() => agregarTarea([], "   "), /título/i);
});

test("agregarTarea rechaza título vacío y no string", () => {
  assert.throws(() => agregarTarea([], ""));
  assert.throws(() => agregarTarea([], undefined));
  assert.throws(() => agregarTarea([], 123));
});

// CP-03
test("CP-03 listarTareas con arreglo vacío devuelve []", () => {
  assert.deepEqual(listarTareas([]), []);
});

test("listarTareas devuelve una copia, no el mismo arreglo", () => {
  const original = crearBase();
  const copia = listarTareas(original);
  assert.deepEqual(copia, original);
  assert.notEqual(copia, original);
});

// CP-04
test("CP-04 buscarTareaPorId con ID inexistente devuelve null", () => {
  assert.equal(buscarTareaPorId([], 999), null);
  assert.equal(buscarTareaPorId(crearBase(), 999), null);
});

test("buscarTareaPorId devuelve la tarea existente", () => {
  assert.deepEqual(buscarTareaPorId(crearBase(), 2), {
    id: 2, titulo: "Estudiar JavaScript", estado: "en_progreso",
  });
});

// CP-05
test("CP-05 actualizarEstadoTarea cambia solo esa tarea sin mutar el original", () => {
  const original = crearBase();
  const copiaProfunda = structuredClone(original);
  const resultado = actualizarEstadoTarea(original, 1, "completada");
  assert.equal(resultado[0].estado, "completada");
  assert.deepEqual(resultado.slice(1), original.slice(1));
  assert.deepEqual(original, copiaProfunda, "el original queda intacto");
});

// CP-06
test("CP-06 actualizarEstadoTarea rechaza el estado cancelada", () => {
  assert.throws(() => actualizarEstadoTarea(crearBase(), 1, "cancelada"), /inválido/i);
});

test("actualizarEstadoTarea rechaza ID inexistente", () => {
  assert.throws(() => actualizarEstadoTarea(crearBase(), 99, "completada"), /No existe/);
});

// CP-07
test("CP-07 eliminarTarea quita la tarea del nuevo arreglo", () => {
  const original = crearBase();
  const resultado = eliminarTarea(original, 2);
  assert.deepEqual(resultado.map((t) => t.id), [1, 3]);
  assert.equal(original.length, 3);
});

test("eliminarTarea con ID inexistente devuelve una copia sin cambios", () => {
  const original = crearBase();
  const resultado = eliminarTarea(original, 99);
  assert.deepEqual(resultado, original);
  assert.notEqual(resultado, original);
});

// CP-08
test("CP-08 filtrarPorEstado devuelve solo pendientes", () => {
  const resultado = filtrarPorEstado(crearBase(), "pendiente");
  assert.equal(resultado.length, 1);
  assert.ok(resultado.every((t) => t.estado === "pendiente"));
});

test("filtrarPorEstado rechaza estados no permitidos", () => {
  assert.throws(() => filtrarPorEstado(crearBase(), "en progreso"));
  assert.throws(() => filtrarPorEstado(crearBase(), "cancelada"));
});

// CP-09
test("CP-09 obtenerResumen con una tarea en cada estado", () => {
  assert.deepEqual(obtenerResumen(crearBase()), { pendiente: 1, en_progreso: 1, completada: 1 });
});

test("obtenerResumen con arreglo vacío incluye las tres claves en cero", () => {
  assert.deepEqual(obtenerResumen([]), { pendiente: 0, en_progreso: 0, completada: 0 });
});

// CP-10
test("CP-10 hayTareasPendientes", () => {
  assert.equal(hayTareasPendientes(crearBase()), true);
  assert.equal(hayTareasPendientes([{ id: 1, titulo: "A", estado: "completada" }]), false);
  assert.equal(hayTareasPendientes([]), false);
});

// CP-11
test("CP-11 estanTodasCompletadas con arreglo vacío devuelve false", () => {
  assert.equal(estanTodasCompletadas([]), false);
});

test("estanTodasCompletadas true solo si todas están completadas", () => {
  const todas = [
    { id: 1, titulo: "A", estado: "completada" },
    { id: 2, titulo: "B", estado: "completada" },
  ];
  assert.equal(estanTodasCompletadas(todas), true);
  assert.equal(estanTodasCompletadas(crearBase()), false);
});

// CP-12
test("CP-12 ordenarTareasPorTitulo ordena alfabéticamente sin mutar la entrada", () => {
  const original = crearBase();
  const resultado = ordenarTareasPorTitulo(original);
  assert.deepEqual(resultado.map((t) => t.titulo), ["Barrer", "Estudiar JavaScript", "Zapatos"]);
  assert.deepEqual(original.map((t) => t.id), [1, 2, 3], "el orden original se conserva");
});

// CP-13
test("CP-13 obtenerTitulos devuelve tres cadenas en el orden recibido", () => {
  assert.deepEqual(obtenerTitulos(crearBase()), ["Zapatos", "Estudiar JavaScript", "Barrer"]);
});

// Entrada inválida
test("las funciones rechazan una entrada que no es arreglo", () => {
  assert.throws(() => listarTareas(null), TypeError);
  assert.throws(() => obtenerResumen("x"), TypeError);
});
