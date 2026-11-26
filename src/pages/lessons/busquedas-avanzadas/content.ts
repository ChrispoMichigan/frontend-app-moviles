import { videogamesColumns, videogamesFixture } from '../../../shared/lesson/fixtures/videogames';
import type { Lesson } from '../../../shared/lesson/types';

export const lesson: Lesson = {
  slug: 'busquedas-avanzadas',
  title: 'Búsquedas avanzadas: BETWEEN, IN y LIKE',
  blocks: [
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Además de los operadores de comparación básicos, SQL ofrece operadores avanzados que hacen las búsquedas mucho más expresivas y potentes.',
        },
      ],
    },
    { type: 'heading', level: 2, text: 'BETWEEN: rangos de valores' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'BETWEEN' },
        { kind: 'text', text: ' selecciona valores dentro de un rango (ambos extremos incluidos):' },
      ],
    },
    { type: 'codeBlock', code: 'SELECT * FROM videogames\nWHERE year BETWEEN 2010 AND 2015;' },
    { type: 'heading', level: 2, text: 'IN: lista de valores' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'IN' },
        { kind: 'text', text: ' permite comprobar si un valor coincide con alguno de una lista:' },
      ],
    },
    { type: 'codeBlock', code: "SELECT * FROM videogames\nWHERE developer IN ('Nintendo', 'Valve', 'Bungie');" },
    { type: 'heading', level: 2, text: 'LIKE: búsqueda por patrones' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'LIKE' },
        { kind: 'text', text: ' permite buscar texto que coincida con un patrón. Los comodines disponibles son:' },
      ],
    },
    {
      type: 'dataTable',
      caption: 'Comodines de LIKE',
      columns: ['Comodín', 'Descripción', 'Ejemplo'],
      rows: [
        { Comodín: '%', Descripción: 'Cualquier secuencia de caracteres', Ejemplo: "'The%'" },
        { Comodín: '_', Descripción: 'Un solo carácter', Ejemplo: "'_inecraft'" },
      ],
    },
    { type: 'codeBlock', code: "SELECT * FROM videogames\nWHERE title LIKE 'The%';" },
    { type: 'heading', level: 2, text: 'Ejemplos prácticos' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'text', text: 'Usaremos nuestra tabla ' },
        { kind: 'code', text: 'videogames' },
        { kind: 'text', text: ':' },
      ],
    },
    { type: 'dataTable', caption: 'videogames', columns: videogamesColumns, rows: videogamesFixture },
    { type: 'heading', level: 3, text: 'Buscar dentro de un rango' },
    { type: 'paragraph', segments: [{ kind: 'text', text: 'Juegos publicados entre 2010 y 2015:' }] },
    { type: 'codeBlock', code: 'SELECT title, year FROM videogames\nWHERE year BETWEEN 2010 AND 2015;' },
    { type: 'heading', level: 3, text: 'Buscar en una lista' },
    { type: 'paragraph', segments: [{ kind: 'text', text: 'Juegos de desarrolladores específicos:' }] },
    { type: 'codeBlock', code: "SELECT title, developer FROM videogames\nWHERE developer IN ('Nintendo', 'Valve');" },
    { type: 'heading', level: 2, text: 'Negando búsquedas: NOT' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Todos los operadores que acabas de aprender tienen su versión negada con NOT. Esto te permite excluir resultados en lugar de incluirlos.',
        },
      ],
    },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'NOT BETWEEN' },
        { kind: 'text', text: ' — excluye un rango de valores:' },
      ],
    },
    { type: 'codeBlock', code: 'SELECT * FROM videogames\nWHERE year NOT BETWEEN 2010 AND 2015;' },
    {
      type: 'paragraph',
      segments: [{ kind: 'text', text: 'Devuelve los juegos publicados fuera del rango 2010–2015.' }],
    },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'NOT IN' },
        { kind: 'text', text: ' — excluye valores de una lista:' },
      ],
    },
    { type: 'codeBlock', code: "SELECT * FROM videogames\nWHERE developer NOT IN ('Nintendo', 'Valve');" },
    {
      type: 'paragraph',
      segments: [{ kind: 'text', text: 'Devuelve todos los juegos cuyo desarrollador no sea Nintendo ni Valve.' }],
    },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'NOT LIKE' },
        { kind: 'text', text: ' — excluye un patrón de texto:' },
      ],
    },
    { type: 'codeBlock', code: "SELECT * FROM videogames\nWHERE title NOT LIKE 'The%';" },
    {
      type: 'paragraph',
      segments: [{ kind: 'text', text: 'Devuelve los juegos cuyo título no empieza por "The".' }],
    },
    {
      type: 'calloutTip',
      title: 'Dato sobre SQLite',
      segments: [
        {
          kind: 'text',
          text: "En SQLite, LIKE es insensible a mayúsculas y minúsculas por defecto para caracteres ASCII: WHERE title LIKE 'the%' y WHERE title LIKE 'The%' devuelven los mismos resultados. Ten esto en cuenta si alguna vez migras tus consultas a otro motor como PostgreSQL, donde LIKE sí distingue mayúsculas de minúsculas.",
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Ejercicios' },
    {
      type: 'exercise',
      id: 'ex-1',
      prompt: 'Selecciona todos los videojuegos publicados entre 2010 y 2015 (ambos incluidos).',
      canonicalSql: 'SELECT * FROM videogames WHERE year BETWEEN 2010 AND 2015;',
    },
    {
      type: 'exercise',
      id: 'ex-2',
      prompt: "Selecciona el título y el desarrollador de los videojuegos de 'Nintendo' o 'Valve'.",
      canonicalSql: "SELECT title, developer FROM videogames WHERE developer IN ('Nintendo', 'Valve');",
    },
    {
      type: 'exercise',
      id: 'ex-3',
      prompt: "Selecciona todos los videojuegos cuyo título comience con 'The'.",
      canonicalSql: "SELECT * FROM videogames WHERE title LIKE 'The%';",
    },
    {
      type: 'exercise',
      id: 'ex-4',
      prompt: "Selecciona el título y las horas de juego de los videojuegos cuyo título contenga la palabra 'of'.",
      canonicalSql: "SELECT title, playtime_hours FROM videogames WHERE title LIKE '%of%';",
    },
  ],
};
