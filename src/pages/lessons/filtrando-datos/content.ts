import { videogamesColumns, videogamesFixture } from '../../../shared/lesson/fixtures/videogames';
import type { Lesson } from '../../../shared/lesson/types';

// Esta lección agrega Half-Life al dataset base: el ejercicio "antes del año 2000"
// necesita más de 2 resultados para que el filtro se note.
const videogamesWithHalfLife = [
  ...videogamesFixture,
  { id: 13, title: 'Half-Life', developer: 'Valve', year: 1998, playtime_hours: 12 },
];

export const lesson: Lesson = {
  slug: 'filtrando-datos',
  title: 'Filtrando datos: WHERE y operadores',
  blocks: [
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'La cláusula ',
        },
        { kind: 'code', text: 'WHERE' },
        {
          kind: 'text',
          text: ' te permite filtrar las filas que devuelve una consulta. Solo se mostrarán las filas que cumplan la condición especificada.',
        },
      ],
    },
    { type: 'codeBlock', code: 'SELECT columnas\nFROM tabla\nWHERE condición;' },
    { type: 'heading', level: 2, text: 'Operadores de comparación' },
    {
      type: 'paragraph',
      segments: [{ kind: 'text', text: 'Puedes usar los siguientes operadores en tus condiciones:' }],
    },
    {
      type: 'dataTable',
      caption: 'Operadores de comparación',
      columns: ['Operador', 'Descripción', 'Ejemplo'],
      rows: [
        { Operador: '=', Descripción: 'Igual a', Ejemplo: 'year = 2018' },
        { Operador: '!=', Descripción: 'Distinto de', Ejemplo: 'year != 2018' },
        { Operador: '>', Descripción: 'Mayor que', Ejemplo: 'playtime_hours > 50' },
        { Operador: '<', Descripción: 'Menor que', Ejemplo: 'year < 2000' },
        { Operador: '>=', Descripción: 'Mayor o igual que', Ejemplo: 'year >= 2010' },
        { Operador: '<=', Descripción: 'Menor o igual que', Ejemplo: 'playtime_hours <= 20' },
      ],
    },
    { type: 'heading', level: 2, text: 'Filtrando con WHERE' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'text', text: 'Nuestra tabla ' },
        { kind: 'code', text: 'videogames' },
        { kind: 'text', text: ' contiene estos datos:' },
      ],
    },
    {
      type: 'dataTable',
      caption: 'videogames',
      columns: videogamesColumns,
      rows: videogamesWithHalfLife,
    },
    { type: 'heading', level: 2, text: 'Filtrar por valor exacto' },
    {
      type: 'paragraph',
      segments: [{ kind: 'text', text: 'Para buscar juegos de un año específico:' }],
    },
    { type: 'codeBlock', code: 'SELECT * FROM videogames WHERE year = 2018;' },
    { type: 'heading', level: 2, text: 'Filtrar con comparaciones' },
    {
      type: 'paragraph',
      segments: [{ kind: 'text', text: 'Para buscar juegos con muchas horas de juego:' }],
    },
    { type: 'codeBlock', code: 'SELECT title, playtime_hours\nFROM videogames\nWHERE playtime_hours > 50;' },
    { type: 'heading', level: 2, text: 'Filtrar por texto' },
    {
      type: 'paragraph',
      segments: [{ kind: 'text', text: 'Para filtrar por texto, usa comillas simples alrededor del valor:' }],
    },
    { type: 'codeBlock', code: "SELECT * FROM videogames WHERE developer = 'Nintendo';" },
    { type: 'heading', level: 2, text: 'Combinando condiciones: AND, OR y NOT' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Hasta ahora hemos filtrado con una sola condición, pero en la práctica necesitarás combinar varias. Para eso existen los operadores lógicos.',
        },
      ],
    },
    { type: 'heading', level: 3, text: 'AND: ambas condiciones deben cumplirse' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'AND' },
        { kind: 'text', text: ' devuelve solo las filas que cumplen todas las condiciones a la vez:' },
      ],
    },
    { type: 'codeBlock', code: 'SELECT * FROM videogames\nWHERE year >= 2010 AND playtime_hours > 50;' },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Esta consulta devuelve videojuegos publicados a partir de 2010 y que además tengan más de 50 horas de juego. Si un juego cumple solo una de las dos condiciones, no aparecerá.',
        },
      ],
    },
    { type: 'heading', level: 3, text: 'OR: al menos una condición debe cumplirse' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'OR' },
        { kind: 'text', text: ' devuelve las filas que cumplen al menos una de las condiciones:' },
      ],
    },
    { type: 'codeBlock', code: "SELECT * FROM videogames\nWHERE developer = 'Nintendo' OR developer = 'Valve';" },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Aquí obtenemos los juegos de Nintendo o de Valve. Basta con que se cumpla una de las dos.',
        },
      ],
    },
    { type: 'heading', level: 3, text: 'NOT: negar una condición' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'code', text: 'NOT' },
        { kind: 'text', text: ' invierte una condición, es decir, devuelve las filas que no la cumplen:' },
      ],
    },
    { type: 'codeBlock', code: "SELECT * FROM videogames\nWHERE NOT developer = 'Nintendo';" },
    {
      type: 'paragraph',
      segments: [
        {
          kind: 'text',
          text: 'Esta consulta devuelve todos los juegos cuyo desarrollador no sea Nintendo — lo contrario exacto de la consulta anterior.',
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Paréntesis para controlar el orden' },
    {
      type: 'paragraph',
      segments: [
        { kind: 'text', text: 'Cuando mezclas ' },
        { kind: 'code', text: 'AND' },
        { kind: 'text', text: ' y ' },
        { kind: 'code', text: 'OR' },
        {
          kind: 'text',
          text: ' en la misma consulta, el orden de evaluación importa. SQL evalúa AND antes que OR, lo que puede dar resultados inesperados. Usa paréntesis para dejar claro qué quieres agrupar:',
        },
      ],
    },
    {
      type: 'codeBlock',
      code: "SELECT * FROM videogames\nWHERE (developer = 'Nintendo' OR developer = 'Valve')\nAND year > 2000;",
    },
    {
      type: 'calloutTip',
      title: 'Sin los paréntesis, el resultado cambia',
      segments: [
        {
          kind: 'text',
          text: 'Sin los paréntesis, SQL interpretaría la consulta como "juegos de Nintendo, o juegos de Valve publicados después de 2000", que no es lo mismo. Con los paréntesis, primero se resuelve el grupo (Nintendo OR Valve) y luego se aplica la condición del año a ambos.',
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Ejercicios' },
    {
      type: 'exercise',
      id: 'ex-1',
      prompt: 'Selecciona todos los videojuegos publicados en el año 2018.',
      canonicalSql: 'SELECT * FROM videogames WHERE year = 2018;',
    },
    {
      type: 'exercise',
      id: 'ex-2',
      prompt: 'Selecciona el título y el año de los videojuegos con más de 50 horas de juego.',
      canonicalSql: 'SELECT title, year FROM videogames WHERE playtime_hours > 50;',
    },
    {
      type: 'exercise',
      id: 'ex-3',
      prompt: "Selecciona todos los videojuegos desarrollados por 'Nintendo'.",
      canonicalSql: "SELECT * FROM videogames WHERE developer = 'Nintendo';",
    },
    {
      type: 'exercise',
      id: 'ex-4',
      prompt: 'Selecciona el título de los videojuegos publicados antes del año 2000.',
      canonicalSql: 'SELECT title FROM videogames WHERE year < 2000;',
    },
    {
      type: 'exercise',
      id: 'ex-5',
      prompt:
        "Selecciona los videojuegos de 'Nintendo' o 'Valve' que además se hayan publicado después del año 2000. Usa paréntesis para agrupar el OR.",
      canonicalSql: "SELECT * FROM videogames WHERE (developer = 'Nintendo' OR developer = 'Valve') AND year > 2000;",
    },
  ],
};
