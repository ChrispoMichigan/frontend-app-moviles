import { videogamesColumns, videogamesFixture } from '../../../shared/lesson/fixtures/videogames';
import type { Lesson } from '../../../shared/lesson/types';

export const lesson: Lesson = {
  slug: 'ordenando-datos',
  title: 'Ordenando y eliminando duplicados: ORDER BY y DISTINCT',
  blocks: [
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Hasta ahora, los resultados se muestran en el orden en que están almacenados. Con ',
        },
        { kind: 'code', text: 'ORDER BY' },
        { kind: 'text', text: ' puedes controlar el orden, y con ' },
        { kind: 'code', text: 'DISTINCT' },
        { kind: 'text', text: ' puedes eliminar valores duplicados.' },
      ],
    },
    { type: 'heading', level: 2, text: 'ORDER BY: ordenar resultados' },
    { type: 'codeBlock', code: 'SELECT columnas\nFROM tabla\nORDER BY columna ASC|DESC;' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'ASC' },
        { kind: 'text', text: ' (ascendente): de menor a mayor. Es el valor por defecto.' },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'DESC' },
        { kind: 'text', text: ' (descendente): de mayor a menor.' },
      ],
    },
    { type: 'heading', level: 2, text: 'DISTINCT: eliminar duplicados' },
    { type: 'codeBlock', code: 'SELECT DISTINCT columna\nFROM tabla;' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'DISTINCT elimina las filas duplicadas del resultado, devolviendo solo valores únicos.',
        },
      ],
    },
    { type: 'heading', level: 2, text: 'LIMIT y OFFSET: paginación' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'text', text: 'LIMIT' },
        {
          kind: 'text',
          text: ' restringe el número de filas que devuelve una consulta. Es imprescindible cuando trabajas con tablas grandes y solo necesitas una porción de los datos:',
        },
      ],
    },
    { type: 'codeBlock', code: 'SELECT * FROM tabla\nLIMIT cantidad;' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'OFFSET' },
        {
          kind: 'text',
          text: ' indica cuántas filas saltar antes de empezar a devolver resultados. Combinado con LIMIT, te permite paginar los datos, igual que cuando navegas entre páginas de resultados en una web:',
        },
      ],
    },
    { type: 'codeBlock', code: 'SELECT * FROM tabla\nLIMIT cantidad OFFSET salto;' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Por ejemplo, si quieres mostrar 10 resultados por página, la página 3 se obtendría así:',
        },
      ],
    },
    { type: 'codeBlock', code: 'SELECT * FROM videogames\nLIMIT 10 OFFSET 20;' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Esto salta las primeras 20 filas (páginas 1 y 2) y devuelve las siguientes 10 (página 3).',
        },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Otro uso muy habitual es obtener un "top N". Por ejemplo, los 3 juegos con más horas de juego:',
        },
      ],
    },
    { type: 'codeBlock', code: 'SELECT title, playtime_hours FROM videogames\nORDER BY playtime_hours DESC\nLIMIT 3;' },
    { type: 'heading', level: 2, text: 'Ordenar por múltiples columnas' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Puedes ordenar por más de una columna separándolas por comas. SQL ordena primero por la primera columna; cuando hay empates, usa la segunda para desempatar. Cada columna puede tener su propia dirección:',
        },
      ],
    },
    {
      type: 'codeBlock',
      code: 'SELECT title, year, playtime_hours FROM videogames\nORDER BY year DESC, playtime_hours ASC;',
    },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Esta consulta ordena los juegos del más reciente al más antiguo. Si dos juegos son del mismo año, se desempatan mostrando primero el que tiene menos horas de juego.',
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Ejemplos' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'text', text: 'Usaremos la tabla ' },
        { kind: 'code', text: 'videogames' },
        { kind: 'text', text: ':' },
      ],
    },
    { type: 'dataTable', caption: 'videogames', columns: videogamesColumns, rows: videogamesFixture },
    { type: 'heading', level: 3, text: 'Ordenar por año' },
    { type: 'codeBlock', code: 'SELECT title, year FROM videogames\nORDER BY year ASC;' },
    { type: 'heading', level: 3, text: 'Eliminar duplicados' },
    { type: 'paragraph', segments: [{ kind: 'text', text: 'Si queremos ver solo los desarrolladores únicos:' }] },
    { type: 'codeBlock', code: 'SELECT DISTINCT developer FROM videogames;' },
    { type: 'heading', level: 2, text: 'Ejercicios' },
    {
      type: 'exercise',
      id: 'ex-1',
      prompt: 'Selecciona todos los videojuegos ordenados por año de publicación de forma ascendente.',
      canonicalSql: 'SELECT * FROM videogames ORDER BY year ASC;',
    },
    {
      type: 'exercise',
      id: 'ex-2',
      prompt: 'Selecciona el título y las horas de juego, ordenados por horas de juego de mayor a menor.',
      canonicalSql: 'SELECT title, playtime_hours FROM videogames ORDER BY playtime_hours DESC;',
    },
    {
      type: 'exercise',
      id: 'ex-3',
      prompt: 'Selecciona los desarrolladores únicos (sin repetir) de la tabla videogames.',
      canonicalSql: 'SELECT DISTINCT developer FROM videogames;',
    },
    {
      type: 'exercise',
      id: 'ex-4',
      prompt:
        'Selecciona los años únicos en los que se publicaron videojuegos, ordenados de más antiguo a más reciente.',
      canonicalSql: 'SELECT DISTINCT year FROM videogames ORDER BY year ASC;',
    },
    {
      type: 'exercise',
      id: 'ex-5',
      prompt:
        'Muestra el título y las horas de los 3 videojuegos con más horas de juego (un top 3). Usa ORDER BY y LIMIT.',
      canonicalSql: 'SELECT title, playtime_hours FROM videogames ORDER BY playtime_hours DESC LIMIT 3;',
    },
    {
      type: 'exercise',
      id: 'ex-6',
      prompt:
        'Pagina los resultados: muestra el título y el año ordenados por año ascendente, saltando los 3 primeros y devolviendo los 3 siguientes. Usa LIMIT y OFFSET.',
      canonicalSql: 'SELECT title, year FROM videogames ORDER BY year ASC LIMIT 3 OFFSET 3;',
    },
  ],
};
