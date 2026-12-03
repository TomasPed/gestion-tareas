# Gestor de tareas en JavaScript


## Estructura

```
gestor-tareas/
├── package.json
├── README.md
├── src/
│   ├── tareas.js   # funciones de negocio (las 11 funciones públicas)
│   └── main.js     # demostración: muestra las operaciones en consola
└── tests/
    └── tareas.test.js  
```

## Funciones y método de colección utilizado


- `agregarTarea` ( spread ) Valida el título y devuelve un arreglo nuevo con la tarea pendiente |
- `listarTareas` ( spread ) Devuelve una copia del arreglo 
- `buscarTareaPorId` ( `find()` ) Primera coincidencia o `null` 
- `actualizarEstadoTarea` ( `map()` ) Reemplaza solo la tarea indicada; valida el estado y el ID 
- `eliminarTarea` ( `filter()`) Excluye el ID indicado 
- `filtrarPorEstado` ( `filter()` ) Tareas con el estado pedido; valida el estado 
- `obtenerResumen` ( `reduce()` ) Contadores de los tres estados  
- `hayTareasPendientes` ( `some()` ) `true` si alguna está pendiente 
- `estanTodasCompletadas` ( `every()` )`true` solo si hay tareas y todas están completadas 
- `ordenarTareasPorTitulo` ( `sort()` ) Ordena una copia alfabéticamente 
- `obtenerTitulos` ( `map()` ) Arreglo de títulos en el orden recibido 

## Decisiones de diseño

-  todas las funciones devuelven arreglos o objetos nuevos (`[...tareas]`, `{ ...tarea, estado }`). `sort()`
-  el estado se comprueba contra la constante `ESTADOS`; el título se comprueba con `typeof` y `trim()`; los argumentos que no son arreglos lanzan `TypeError`.
- `every()` con arreglo vacío devuelve `true`, por eso `estanTodasCompletadas` se compone `length > 0`.
-  se usa el máximo ID + 1 (y no `length + 1`) para no repetir IDs después de eliminar tareas.
-  (`validarArreglo`, `validarEstado`, `siguienteId`) evitan repetir código; no forman parte del contrato público.
