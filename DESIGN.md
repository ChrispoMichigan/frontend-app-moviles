---
name: Learn DB
description: App de lecciones interactivas de MySQL, estilo arcade nocturno.
colors:
  primary: "#22d3ee"
  primary-shade: "#0e7490"
  primary-tint: "#67e8f9"
  neutral-bg: "#0b1220"
  neutral-surface: "#121c2f"
  neutral-border: "#26324a"
  neutral-text: "#eef2f9"
  neutral-text-muted: "#8a94ab"
  success: "#4ade80"
  success-shade: "#16a34a"
  danger: "#f87171"
  danger-shade: "#dc2626"
typography:
  display:
    fontFamily: "Fredoka Variable, Fredoka, sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0em"
  body:
    fontFamily: "Inter Variable, Inter, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Inter Variable, Inter, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  mono:
    fontFamily: "SFMono-Regular, Consolas, 'Liberation Mono', Menlo, Courier, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  sm: "10px"
  md: "16px"
  lg: "24px"
spacing:
  sm: "8px"
  md: "14px"
  lg: "24px"
  xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-bg}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "16px 20px"
  button-secondary:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.neutral-text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
---

# Design System: Learn DB

## Overview

**Creative North Star: "La Arcade de Datos"**

Learn DB es una consola nocturna que se siente como una maquina arcade: fondo casi negro-azulado, un unico acento cian que hace de "pantalla encendida", y controles gruesos y tactiles que invitan a presionarlos. Nada de estetica corporativa ni de dashboard serio — el aprendizaje de SQL se vive como un juego, no como una herramienta de oficina.

La densidad es baja: cada pantalla muestra pocos elementos, cada uno con un proposito claro. Los iconos reemplazan texto siempre que se pueda; si una etiqueta no comunica nada por si sola, no existe.

**Key Characteristics:**
- Un solo acento de color (cian) que marca exclusivamente la accion principal.
- Tema oscuro fijo, sin variante clara.
- Botones robustos y juguetones: se hunden fisicamente al presionarlos (tecnica "3D" de botón arcade).
- Tipografia redondeada y llamativa solo en titulos; el cuerpo de texto es neutro y de alta legibilidad.

## Colors

Paleta restringida a un acento y una escala de neutros oscuros. Los colores de estado (exito/error) se usan exclusivamente para el feedback de ejercicios de una lección (correcto/incorrecto) — nunca como acento decorativo ni en botones.

### Primary
- **Query Cyan** (`#22d3ee`): la unica accion de alta atencion por pantalla (botones primarios, el "G"/octocat se apoyan sobre esta superficie). Su rareza es el punto — ver Named Rule abajo.
- **Deep Terminal Teal** (`#0e7490`): el "labio" inferior del boton 3D y el `shade` que usan los componentes nativos de Ionic en estado presionado.
- **Cyan Glow** (`#67e8f9`): tint, reservado para estados sutiles (ej. `tint` de Ionic), no usado como color de fondo propio todavia.

### Secondary (estado, no decorativo)
- **Correct Green** (`#4ade80`): unico uso — feedback de "respuesta correcta" en un ejercicio de lección.
- **Error Red** (`#f87171`): unico uso — feedback de "respuesta incorrecta" o error de sintaxis en un ejercicio.

### Neutral
- **Void Navy** (`#0b1220`): fondo de toda la app, de borde a borde.
- **Console Panel** (`#121c2f`): superficie elevada (toolbars, items de Ionic) un paso mas clara que el fondo.
- **Faint Circuit Line** (`#26324a`): bordes y divisores, casi invisibles a proposito.
- **Terminal White** (`#eef2f9`): texto principal (16.7:1 sobre Void Navy).
- **Dim Readout** (`#8a94ab`): texto secundario/tagline (6.2:1 sobre Void Navy, pasa AA).

### Named Rules
**The One Accent Rule.** Query Cyan aparece solo en la accion principal de la pantalla. Nunca se usa como color decorativo, de fondo de seccion, ni en mas de un elemento interactivo a la vez.

## Typography

**Display Font:** Fredoka Variable (con Fredoka, sans-serif como fallback)
**Body Font:** Inter Variable (con Inter, sans-serif como fallback)
**Label/Mono Font:** stack de monospace del sistema (sin webfont — se queda offline-first)

**Character:** Fredoka es redonda y gruesa — se siente como una ficha de juego, nunca corporativa. Inter es neutra y de alta legibilidad a tamanos chicos; el contraste entre ambas es deliberado: el titulo grita, el cuerpo se lee sin esfuerzo.

### Hierarchy
- **Display** (600, 32px, line-height 1.1): wordmark y titulos de pantalla ("Learn DB", "Proximamente"). Nunca para parrafos.
- **Body** (400–700, 16px, line-height 1.5): labels de botones (700 ahi para que compitan visualmente con el peso de Fredoka) y todo texto de contenido futuro.
- **Label** (400, 15px, line-height 1.4): texto secundario/muted de apoyo (ej. el tagline bajo el wordmark) — un paso mas chico que Body a proposito, nunca el texto principal de una pantalla.
- **Mono** (400, 14px, line-height 1.5): datos tabulares y codigo SQL (tablas de lección, bloques de código, el editor de ejercicios). Nunca para prosa.

### Named Rules
**The Display-Is-Rare Rule.** Fredoka se usa solo en el wordmark y en titulos de una linea. Cualquier parrafo o texto de mas de ~6 palabras va en Inter — Fredoka pierde legibilidad en bloques largos.

## Layout

Pantallas centradas vertical y horizontalmente (flex column, `justify-content: center`), con un contenedor de acciones a `max-width: 320px` para que los botones no se estiren infinitamente en tablets/pantallas anchas. Padding exterior fijo de 24px (`--space-lg`). Sin grid multi-columna todavia — cada pantalla es una sola columna de contenido, apta para una app movil vertical.

## Elevation & Depth

Sistema plano por defecto: no hay sombras ambientales ni "cards flotantes". La unica sombra del sistema es estructural, no decorativa — existe solo para simular el borde fisico del boton 3D.

### Shadow Vocabulary
- **3D lip** (`box-shadow: 0 6px 0 0 var(--color-primary-shade)`): simula el borde inferior solido de un boton de juego de mesa. Al presionar (`:active`), el boton baja `translateY(6px)` y la sombra colapsa a `0 0 0 0` — el boton "se hunde" en su propio labio.

### Named Rules
**The Flat-By-Default Rule.** Ninguna superficie tiene sombra en reposo. La profundidad solo aparece como respuesta a una interaccion (el press del boton), nunca como adorno estatico.

## Shapes

Esquinas muy redondeadas en todo lo interactivo: `--radius-lg` (24px) en botones principales, `--radius-md` (16px) reservado para futuras cards/paneles, `--radius-sm` (10px) para elementos chicos. Sin bordes duros en ningun componente de alta atencion — la redondez acompana a la tipografia Fredoka y refuerza la sensacion de "ficha de juego".

## Components

### Buttons
- **Shape:** `--radius-lg` (24px), ancho completo (`width: 100%`) hasta `max-width: 320px`.
- **Primary (unico estilo de alta atencion, clase `.btn-3d`):** fondo Query Cyan, texto Void Navy (10.4:1 de contraste), icono + una sola palabra como label, labio inferior Deep Terminal Teal de 6px, padding 16px 20px (~52px de alto, por encima del minimo 48dp de Android). Al presionar: `translateY(6px)`, la sombra colapsa, transicion 120ms con curva propia (`--ease-out: cubic-bezier(0.23,1,0.32,1)`), nunca `ease` generico.
- **Focus:** anillo visible con Cyan Glow (`--color-primary-tint`) via `:focus-visible` — nunca se remueve el outline por defecto sin reemplazo.
- **Secondary (`ButtonGhost`, clase `.btn-ghost`):** para acciones repetidas de baja atención (ej. "Ejecutar" en un ejercicio, "Ver solución") — fondo Console Panel, borde 1px Faint Circuit Line, texto Terminal White, sin labio 3D, sin cian, `--radius-md` (16px, un escalón menos redondo que el primario), ~40px de alto. Existe específicamente para que una pantalla con varias acciones (ej. 4 ejercicios) no rompa The One Accent Rule.

### [Signature Component] Boton 3D arcade
El boton 3D (`shared/ui/Button3D.tsx`) es el componente que define el sistema: la unica forma de "alta atencion" permitida. Cualquier otra accion importante que se agregue a futuro (continuar leccion, enviar respuesta) debe reusar este mismo componente, no inventar una variante nueva de boton.

### Editor de SQL (`SqlEditor`)
Todo código SQL — tanto los bloques estáticos (`CodeBlock`) como el input editable de un ejercicio (`SqlExercise`) — se renderiza con el mismo componente `shared/ui/SqlEditor.tsx` (CodeMirror + `@codemirror/lang-sql`), nunca un `<pre>`/`<textarea>` plano. El resaltado de sintaxis (tipo DBeaver: `SELECT`/`FROM` como palabra reservada, strings, comentarios) usa **únicamente** los tokens de color ya definidos — palabras reservadas en Cyan Glow (`--color-primary-tint`), strings en Correct Green (`--color-success`), comentarios en Dim Readout muted e itálica, números/tipos en Query Cyan. Sin gutter de líneas ni folding (una lección no necesita ese chrome) — solo el texto coloreado.

### Named Rules
**The No-New-Syntax-Colors Rule.** El resaltado de SQL nunca introduce un color fuera de la paleta ya definida — reusa los mismos tokens que ya tienen un rol (acento, éxito, muted), nunca un hex nuevo solo para "verse como un IDE".

## Do's and Don'ts

### Do:
- **Do** usar iconos (lucide-react / SVG de marca) en vez de texto largo siempre que el icono comunique lo mismo.
- **Do** mantener el acento Query Cyan reservado a una sola accion por pantalla.
- **Do** mapear cualquier color nuevo a una variable en `src/theme/variables.css` antes de usarlo en un componente.
- **Do** respetar `prefers-reduced-motion`: la animacion de entrada se reduce a un fade de opacidad sin movimiento; el feedback de `:active` de un boton se mantiene porque es funcional, no decorativo.

### Don't:
- **Don't** agregar una segunda paleta de acento — el sistema es deliberadamente de un solo color vivo sobre neutros oscuros.
- **Don't** crear un boton "plano" para una accion principal — toda accion de alta atencion usa `.btn-3d`.
- **Don't** agregar sombras ambientales/decorativas a cards o paneles — la unica sombra del sistema es estructural (el labio del boton).
- **Don't** usar la fuente Fredoka para texto de parrafo o UI de uso frecuente.
