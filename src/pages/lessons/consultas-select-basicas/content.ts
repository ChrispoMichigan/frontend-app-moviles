import { videogamesColumns, videogamesFixture } from '../../../shared/lesson/fixtures/videogames';
import type { Lesson } from '../../../shared/lesson/types';

export const lesson: Lesson = {
  slug: 'consultas-select-basicas',
  title: 'Consultas básicas con SELECT',
  blocks: [
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Antes de escribir tu primera consulta, vamos a entender dónde viven los datos. Una base de datos es, simplemente, un lugar organizado para almacenar información. Piensa en ella como una hoja de cálculo muy potente: los datos se guardan en ',
        },
        { kind: 'code', text: 'tablas' },
        { kind: 'text', text: ', y cada tabla tiene ' },
        { kind: 'code', text: 'columnas' },
        { kind: 'text', text: ' (los tipos de información) y ' },
        { kind: 'code', text: 'filas' },
        { kind: 'text', text: ' (cada registro individual).' },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Por ejemplo, si quisiéramos guardar información sobre videojuegos, crearíamos una tabla con columnas como ',
        },
        { kind: 'code', text: 'title' },
        { kind: 'text', text: ', ' },
        { kind: 'code', text: 'developer' },
        { kind: 'text', text: ' o ' },
        { kind: 'code', text: 'year' },
        {
          kind: 'text',
          text: '. Cada fila sería un videojuego distinto. SQL es el lenguaje que usamos para hacer preguntas a esa base de datos: "¿qué videojuegos hay?", "¿cuáles salieron después de 2010?", y mucho más.',
        },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'La sentencia ',
        },
        { kind: 'code', text: 'SELECT' },
        {
          kind: 'text',
          text: ' te permite recuperar datos de una base de datos. Es una de las sentencias más importantes en SQL y la que más usarás en tu día a día.',
        },
      ],
    },
    {
      type: 'paragraph',
      segments: [{ kind: 'text', text: 'La sintaxis y estructura básica de una consulta SELECT es la siguiente:' }],
    },
    { type: 'codeBlock', code: 'SELECT columna1, columna2\nFROM tabla;' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'SELECT' },
        { kind: 'text', text: ': la palabra clave que indica que queremos recuperar datos.' },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'FROM' },
        { kind: 'text', text: ': indica de qué tabla provienen los datos.' },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'columnas: los nombres de las columnas que quieres recuperar, separados por comas. Con ',
        },
        { kind: 'code', text: '*' },
        { kind: 'text', text: ' recuperas todas.' },
      ],
    },
    {
      type: 'paragraph',
      segments: [{ kind: 'text', text: 'tabla: es el nombre de la tabla de la que deseas obtener los datos.' }],
    },
    { type: 'heading', level: 2, text: 'Tu primera consulta' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Para hacer una consulta, primero debemos conocer la estructura de nuestra tabla. En este caso, tenemos una tabla llamada ',
        },
        { kind: 'code', text: 'videogames' },
        { kind: 'text', text: ' con los siguientes campos:' },
      ],
    },
    {
      type: 'dataTable',
      caption: 'videogames',
      columns: videogamesColumns,
      rows: videogamesFixture,
    },
    { type: 'heading', level: 2, text: 'Seleccionar todas las columnas' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'text', text: 'Si quieres recuperar todas las columnas de una tabla, puedes usar el asterisco ' },
        { kind: 'code', text: '*' },
        { kind: 'text', text: ':' },
      ],
    },
    { type: 'codeBlock', code: 'SELECT * FROM videogames;' },
    { type: 'heading', level: 2, text: 'Seleccionar columnas específicas' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'text', text: 'Para recuperar solo algunas columnas, escribe sus nombres separados por comas:' },
      ],
    },
    { type: 'codeBlock', code: 'SELECT title, year FROM videogames;' },
    { type: 'heading', level: 2, text: 'Limitar resultados: LIMIT' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Cuando una tabla tiene miles o millones de filas, no siempre quieres verlas todas. La cláusula ',
        },
        { kind: 'code', text: 'LIMIT' },
        { kind: 'text', text: ' te permite indicar cuántas filas quieres obtener como máximo:' },
      ],
    },
    { type: 'codeBlock', code: 'SELECT * FROM videogames LIMIT 5;' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Esta consulta devuelve solo las 5 primeras filas de la tabla. Es muy útil para echar un vistazo rápido a los datos sin cargar toda la tabla.',
        },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        { kind: 'text', text: 'También puedes combinar ' },
        { kind: 'code', text: 'LIMIT' },
        {
          kind: 'text',
          text: ' con otras cláusulas. Por ejemplo, seleccionar solo el título de los 3 primeros videojuegos:',
        },
      ],
    },
    { type: 'codeBlock', code: 'SELECT title FROM videogames LIMIT 3;' },
    { type: 'heading', level: 2, text: 'Comentarios en SQL' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Al igual que en otros lenguajes, SQL permite escribir comentarios que el motor de base de datos ignora. Son muy útiles para explicar qué hace una consulta o para desactivar temporalmente una línea.',
        },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        { kind: 'text', text: 'Para un comentario de una sola línea, usa dos guiones ' },
        { kind: 'code', text: '--' },
        { kind: 'text', text: ':' },
      ],
    },
    { type: 'codeBlock', code: '-- Esto es un comentario\nSELECT * FROM videogames; -- Esto también' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'text', text: 'Para comentarios de varias líneas, usa ' },
        { kind: 'code', text: '/* ... */' },
        { kind: 'text', text: ':' },
      ],
    },
    { type: 'codeBlock', code: '/* Esta consulta obtiene\n   todos los videojuegos */\nSELECT * FROM videogames;' },
    {
      type: 'calloutTip',
      title: 'Consejo para producción',
      segments: [
        {
          kind: 'text',
          text: 'Evita usar SELECT * en aplicaciones reales. Seleccionar solo las columnas que necesitas reduce la cantidad de datos que viaja entre la base de datos y tu aplicación, lo que mejora el rendimiento y hace tu código más claro. Reserva SELECT * para exploraciones rápidas o pruebas.',
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Ejercicios' },
    {
      type: 'exercise',
      id: 'ex-1',
      prompt: 'Selecciona todos los campos de la tabla videogames.',
      canonicalSql: 'SELECT * FROM videogames;',
    },
    {
      type: 'exercise',
      id: 'ex-2',
      prompt: 'Selecciona únicamente el título (title) de todos los videojuegos.',
      canonicalSql: 'SELECT title FROM videogames;',
    },
    {
      type: 'exercise',
      id: 'ex-3',
      prompt: 'Selecciona el título (title) y el año (year) de todos los videojuegos.',
      canonicalSql: 'SELECT title, year FROM videogames;',
    },
    {
      type: 'exercise',
      id: 'ex-4',
      prompt: 'Selecciona el título (title), el desarrollador (developer) y las horas de juego (playtime_hours).',
      canonicalSql: 'SELECT title, developer, playtime_hours FROM videogames;',
    },
  ],
};
