# 1
Planificar una interfaz antes de programarla: qué elementos lleva, cómo se colocan y cómo se comunican con el usuario.
- El objetivo es **comunicar**: equilibrio y nada que distraiga.
- Color en RGB o hexadecimal; no más de tres tipografías.
- Partes de una página: cabecera, navegación, cuerpo y pie.
- Antes de desarrollar: **mapa de navegación** y **prototipo**.
- Se maqueta con capas (`div`) y CSS, no con tablas.
## 1.1
Lo primero que percibe el usuario es lo visual. Tamaño, posición, color y letra cambian cómo se interpreta la página.
- Busca el **equilibrio** entre elementos.
- Lo innecesario es **ruido**: demasiadas animaciones distraen del mensaje.
- Primero decide qué quieres comunicar; luego define el **área de diseño** y su tamaño.
- Una composición puede combinar texto, imágenes y espacios en blanco.
## 1.2
Son los tres recursos visuales más visibles, y deben elegirse según lo que quieres transmitir.
- Color en HTML: modelo **RGB**, en hexadecimal de `00` a `FF`. `#FF0000` rojo, `#00FF00` verde, `#0000FF` azul.
- Blanco `#FFFFFF` (todos al máximo) y negro `#000000` (ninguno). Rojo más verde da amarillo.
- Tipografía: como mucho **tres** fuentes por sitio; cuida tamaño, color e interlineado.
- Propiedades CSS: `font-family`, `font-size`, `font-weight`, `font-style`.
- Los iconos resumen una acción o idea: deben entenderse de un vistazo.
## 1.3
La **interacción persona-ordenador** (IPO) estudia cómo intercambian información el usuario y la máquina.
- Buena comunicación significa menos errores y más satisfacción.
- El éxito de un sistema interactivo depende en gran parte de su **interfaz**.
- Diseña pensando en las necesidades del usuario.
- Cada persona tiene un nivel distinto: la interfaz debe adaptarse al máximo posible.
## 1.4
La **guía de estilo** es el documento con las normas de diseño y calidad de un sitio web.
- Garantiza la **coherencia** del sitio.
- Une a todo el equipo en torno a un mismo objetivo.
- Recoge colores, tipografías, accesibilidad y diseño gráfico.
- Va dirigida a quienes diseñan y programan la interfaz.
- El diseño de interfaces se apoya en dos actividades: **planificación** y **coordinación**.
## 1.5
Un **CMS** (gestor de contenidos) permite crear y administrar un sitio sin partir de cero ni saber mucha programación.
- Ejemplos: Joomla, Drupal, OpenCMS.
- Guarda el contenido en una **base de datos** y lo separa del diseño.
- Muchos son libres y usan PHP y MySQL.
- Las plantillas prediseñadas aceleran el trabajo.
## 1.6
Hay herramientas para cada parte del trabajo: planificar, diseñar, desarrollar y mantener.
- **Generales**: para cualquier usuario. **Diseño**: creación de páginas.
- **Multimedia**: animaciones. **Programación**: para desarrolladores.
- **Editores y validadores** de HTML y de CSS: escribir y comprobar el código.
- La ventaja es no empezar desde cero.
## 1.7
Un lenguaje de marcas combina texto con etiquetas. No tiene variables ni operaciones aritméticas.
- Ejemplos: **HTML**, XML, RDF.
- Las etiquetas van entre `< >`, normalmente con apertura y cierre.
- Evolución: HTML 2.0 (1995) trae imágenes, tablas y formularios; HTML 4.0 (**1998**) incorpora CSS y scripts.
- El **W3C** crea los estándares web. **WHATWG** (Mozilla, Opera y Apple, 2004) impulsó **HTML5**.
## 1.8
Las webs se han ido unificando y casi todas comparten las mismas zonas. El usuario ya sabe dónde buscar.
- **Cabecera**: identifica el sitio, con el logotipo arriba a la izquierda.
- **Navegación**: menús de árbol, de pestañas o de lista; si hay muchas opciones, mejor jerarquizarlas.
- **Cuerpo**: el contenido, en la zona central.
- **Pie**: contacto, enlaces legales y datos secundarios.
- Los **espacios en blanco** separan y dan descanso visual.
## 1.9
Antes de construir el sitio se dibuja su estructura y se hace un borrador. Corregir ahí es mucho más barato.
- **Mapa de navegación**: esquema de las páginas y sus enlaces, con la principal como raíz. Es como el índice de un libro.
- **Prototipo**: borrador de cómo quedará, para validarlo con el cliente.
- El prototipo aclara qué elementos tiene cada página, cuáles son comunes y en qué orden se ven.
- Después llega el desarrollo, con plantilla o desde cero.
## 1.10
Maquetar es colocar los elementos en el espacio de la página, separando contenido y presentación.
- Antes se usaban **tablas**: código confuso y problemas entre navegadores.
- Ahora se usan **capas** (`div`) colocadas con **CSS**.
- Las capas son contenedores de texto e imágenes y se pueden **anidar**.
- Cambiando la hoja de estilos cambias la posición sin tocar el contenido.
## 1.11
Una plantilla es un sitio prediseñado que se usa como base.
- Ahorra tiempo y simplifica el trabajo.
- Hay que **adaptarla** a las necesidades del proyecto; no se usa tal cual.
- Muchos sitios las ofrecen baratas, a veces con alojamiento gratuito durante un tiempo.

# 2
CSS separa el aspecto del contenido. Aprende a seleccionar elementos, a enlazar estilos y a saber cuál gana cuando se contradicen.
- Regla: `selector { propiedad: valor; }`.
- Etiqueta `p`, clase `.nombre`, identificador `#nombre`.
- Prioridad: **en línea**, luego interno y por último externo; `!important` gana a todos.
- **Frameworks** (Bootstrap, Tailwind) dan estilos ya hechos.
- **Preprocesadores** (SASS) añaden variables, mixins y anidación, y se compilan a CSS.
## 2.1
El **selector** dice a qué elementos se aplica el estilo.
- **Etiqueta**: `p { color: blue; }` afecta a todos los párrafos.
- **Clase**: `.color { }` y `class="color"`. Se puede reutilizar en muchos elementos.
- `h1.color` solo afecta a los `h1` con esa clase.
- **Identificador**: `#cabecera { }` e `id="cabecera"`. Para **un único** elemento de la página.
- Varios selectores se separan con comas. Si una declaración está mal escrita, el navegador la ignora.
## 2.2
Tres formas de añadir CSS. La externa es la más práctica porque sirve para todas las páginas.
- **En línea**: atributo `style` en la etiqueta; solo afecta a ese elemento.
- **Interno**: `<style>` dentro de `<head>`; afecta a esa página.
- **Externo**: archivo `.css` enlazado con `<link rel="stylesheet" href="...">`.
- Si no chocan, se suman. Si chocan, manda el en línea, luego el interno y luego el externo.
- `!important` impide que otra regla la sustituya; `@import` une hojas de estilo.
## 2.3
Validar es comprobar que tu código cumple los estándares del W3C.
- Hay validadores para **HTML** y también para **CSS** (Jigsaw).
- Se introduce la URL del sitio y se revisan los errores.
- Si todo es correcto, puedes mostrar el **icono de validación**.
- Un sitio válido es más **interoperable**: funciona mejor en distintos navegadores.
## 2.4
Aplicada a CSS, la guía de estilo documenta las decisiones visuales y cómo se han programado.
- Ayuda a diseñadores y desarrolladores a **tomar decisiones**.
- Recoge colores, textos, tipos de letra y características de cada página.
- Detalla también las **clases CSS** y cómo se han implementado.
## 2.5
Un **framework CSS** es un conjunto de estilos y componentes ya preparados para ir más rápido.
- Bases de CSS: **selectores**, **cascada** (gana lo más reciente o específico), **herencia** de padres a hijos y modularidad.
- Ventajas: tiempo, consistencia, compatibilidad y documentación.
- **Bootstrap**: el más popular, muchos componentes. **Foundation**: flexible, para proyectos complejos.
- **Tailwind**: clases de utilidad, sin componentes hechos. **Materialize**: Material Design de Google. **Bulma**: ligero, basado en Flexbox.
## 2.6
Un preprocesador amplía CSS con funciones de programación. Lo que escribes se **compila** a CSS normal.
- **Variables**: guardan colores o tamaños; cambias uno y cambia todo.
- **Anidación**: reglas dentro de reglas, como la estructura HTML.
- **Mixins**: bloques de estilos reutilizables. **Funciones**: calculan valores, como `lighten()` o `darken()`.
- Permiten dividir el código en varios archivos.
- El más popular es **SASS**. El navegador solo lee el CSS compilado.

# 3
Preparar imágenes, audio, vídeo y animaciones para la web: qué formato elegir, cómo reducir peso y qué puedes usar legalmente.
- **Mapa de bits**: píxeles, pierde calidad al ampliar. **Vectorial**: fórmulas, no la pierde.
- GIF anima, JPG va bien para fotos y PNG tiene transparencia variable.
- Regla de oro: que pese poco y se vea bien.
- **Copyright**, **copyleft** y **Creative Commons** no son lo mismo.
- Ofrece audio y vídeo en varios formatos para cubrir todos los navegadores.
## 3.1
Elegir el tipo de imagen es equilibrar calidad y peso.
- **Mapa de bits** (raster, matricial o bitmap): hecho de **píxeles**, ideal para fotos. `.gif`, `.jpg`, `.png`.
- **Vectorial**: hecho con fórmulas; se amplía **sin perder calidad** y suele pesar menos. Para dibujos, esquemas y planos.
- Existe un tercer tipo: las imágenes animadas.
- Que algo esté en internet no significa que puedas usarlo gratis.
## 3.2
Toda obra tiene derechos. Antes de usarla hay que saber qué permite su autor.
- **Morales**: autoría e integridad; son **irrenunciables**. **Económicos**: explotación de la obra y compensaciones.
- **Copyright ©**: derechos de explotación reservados. **Copyleft**: permite compartir y reutilizar.
- **Creative Commons**: punto intermedio; el autor elige las condiciones.
- Condiciones: **BY** (citar al autor), **NC** (no comercial), **ND** (sin obras derivadas), **SA** (compartir con la misma licencia).
- La licencia de software es un contrato entre quien tiene los derechos y el usuario.
## 3.3
Cada formato tiene su uso. Aprende las diferencias, porque es una pregunta segura.
- **GIF**: hasta 256 colores, sin pérdida, transparencia de 1 bit y **animación**.
- **JPEG**: 24 bits, compresión **con pérdida**, sin transparencia ni animación. Para fotos.
- **PNG**: sin pérdida, **canal alfa** (transparencia variable), sin animación.
- Vectoriales: `.svg`, `.eps`, `.pdf`, `.swf`...
- `<img>`: `src` es obligatorio, `alt` es el texto alternativo y `width`/`height` agilizan la carga.
## 3.4
Hay programas de escritorio y herramientas en línea para crear y retocar imágenes.
- **Photoshop**: el más conocido, de pago; formatos propios PSD y PDD.
- **GIMP**: alternativa **libre y gratuita**.
- En línea: **Pixlr** (X básico, E avanzado), **Canva** (diseño con plantillas), **Fotor**, **Photopea** (parecido a Photoshop, abre PSD) y **Remove.bg** (quita fondos).
## 3.5
Una imagen optimizada carga rápido en cualquier conexión y dispositivo sin verse mal.
- El peso depende de **dimensiones, colores, resolución y formato**.
- El libro recomienda no pasar de **96 ppp** para pantalla.
- Redimensiona **antes** de insertarla y reduce la paleta si puedes.
- Guarda el original sin comprimir y trabaja con copias.
- Para logotipos y dibujos de pocos colores, GIF.
## 3.6
En audio y vídeo hay que distinguir el archivo de cómo está comprimido, y pensar en qué soporta cada navegador.
- **Formato**: la estructura del archivo. **Códec**: la forma de comprimirlo.
- **MP3**: con pérdida, el más popular. **OGG**: libre de patentes. **WAV**: sin comprimir, ocupa mucho. **WMA**: de Microsoft.
- En HTML5: `<audio>` y `<video>` con varias etiquetas `<source>`; cada navegador usa la que puede.
- **Audacity**: libre, graba, edita y convierte audio.
## 3.7
Una animación da sensación de movimiento cambiando la imagen poco a poco.
- Formatos: GIF, SVG, **SWF** (Flash, vectorial) y **MNG** (extensión de PNG, sin derechos).
- Elementos: **objetos gráficos** (los fotogramas) y **elementos propios de la animación** (los cambios entre ellos).
- Hoy se hacen con **HTML5, CSS3 y JavaScript**, o con jQuery: valen para ordenador y móvil.
- Herramientas: Adobe Edge, Hype, Sencha. Para convertir Flash: Wallaby y Swiffy.
! Flash dejó de funcionar en los navegadores a finales de 2020.
## 3.8
Cómo se añadían sonido y vídeo a una animación de **Flash**. Quédate con los pasos y los tipos de sincronismo.
- Audio: WAV y MP3. Vídeo: **FLV** y **F4V**.
- Pasos: importar a la biblioteca, crear una **capa** por sonido, crear un fotograma clave y arrastrar el archivo.
- Sincronismo **Evento**: suena hasta el final y puede solaparse. **Inicio**: igual, pero evita duplicados.
- **Detener**: corta en el fotograma indicado. **Flujo**: se descarga mientras se reproduce.
- El vídeo puede ir como componente de reproducción o en la línea de tiempo.
## 3.9
La guía de estilo también fija cómo se usan imágenes, logos e iconos para que todo el sitio se vea uniforme.
- El diseño gráfico abarca **tipografía, colores y espacios en blanco**.
- La guía incluye fotografías, logos, iconos, combinaciones de color y maquetación.
- Se dirige a diseño y desarrollo, y orienta a quien se incorpora después.
- Ayuda a decidir en cualquier fase, también en el mantenimiento.

# 4
Dar vida a la página con jQuery: detectar lo que hace el usuario y responder con efectos.
- Para hacer una web bastan un **editor** y un **navegador**.
- `$()` selecciona elementos; `$(document).ready()` espera a que cargue el HTML.
- `on()` asocia eventos y `off()` los quita.
- Efectos: `show/hide`, `fadeIn/fadeOut`, `slideDown/slideUp`, `animate`.
- Un **callback** se ejecuta cuando el efecto ha terminado.
## 4.1
Los editores de HTML van desde el más simple hasta los que te ayudan a no equivocarte.
- **Simples**: Bloc de notas. Sirve si guardas el archivo como **`.html`**.
- **Avanzados**: Notepad++, Sublime Text. Colorean el código y ayudan a localizar errores.
- El último paso es ver el resultado en un navegador.
! El libro dice que ambos son de código libre; Notepad++ lo es, pero Sublime Text es un programa de pago.
## 4.2
El navegador es la herramienta que muestra la página, y debe estar preparado para los contenidos que use.
- Algunos contenidos necesitaban complementos, como **Flash** o **Java**.
- Cada navegador tiene su propia ruta y opciones de configuración.
- Conviene probar la web en varios.
## 4.3
La interacción es una acción recíproca entre usuario y elemento. Aquí se hace con **jQuery**, una biblioteca libre de JavaScript.
- Se descarga (comprimida o sin comprimir) y se enlaza con `<script src="...">`.
- `$(document).ready(function(){ ... })` espera a que cargue el HTML, **no** las imágenes.
- Selectores: `$("p")` etiqueta, `$("#id")` identificador, `$(".clase")` clase; varios separados por comas.
- `on()` asocia uno o varios eventos y `off()` los elimina; sustituyen a `bind()` y `unbind()` desde la 1.7.
- `toggle()` alterna entre dos comportamientos.
## 4.4
JavaScript va línea a línea, pero no espera a que un efecto termine. Eso puede provocar errores.
- Una función **callback** se ejecuta **después** de que acabe el efecto.
- Se pasa como parámetro: `$("p").hide("slow", function(){ alert("Listo"); });`.
- Sin callback, el aviso saldría antes de que el elemento se ocultara.
## 4.5
Repertorio de efectos y eventos de jQuery. Los parámetros se repiten: duración, `easing` (ritmo) y callback, todos opcionales.
- `show()` y `hide()` muestran y ocultan. La duración es `slow`, `fast` o milisegundos.
- **Fading** (opacidad): `fadeIn()`, `fadeOut()`, `fadeToggle()` y `fadeTo()`, que va de 0 a 1.
- **Sliding** (altura): `slideDown()` despliega, `slideUp()` recoge, `slideToggle()` alterna.
- `animate()` anima propiedades con valor numérico, `delay()` retrasa y `stop()` detiene.
- Ratón: `click`, `dblclick`, `mouseenter`, `mouseleave`. Teclado: `keydown`, `keypress`, `keyup`.

# 5
Hacer webs que pueda usar todo el mundo y que además se encuentren en los buscadores.
- **Accesibilidad**: acceso universal, también para personas con discapacidad.
- W3C crea los estándares; su iniciativa **WAI** se ocupa de la accesibilidad y las **WCAG** son las pautas.
- Cuatro principios: **perceptible, operable, comprensible y robusto**.
- Niveles: **A**, **AA** y **AAA**, de menor a mayor exigencia.
- **SEO** es posicionamiento orgánico; **SEM**, anuncios de pago.
## 5.1
El **W3C** es la asociación internacional que desarrolla los estándares de la web.
- Su misión: guiar la web hacia su máximo potencial con protocolos y pautas.
- Defiende una web **para todos** y desde **cualquier dispositivo**.
- Impulsa la web colaborativa (2.0) y la semántica (3.0), además de la seguridad y la privacidad.
- **WAI** es su iniciativa de accesibilidad.
## 5.2
Las pautas pasaron de una lista de catorce puntos a cuatro grandes principios.
- **WCAG 1.0** (1999): **14** principios. Entre ellos: alternativas al contenido visual y sonoro, no depender solo del color, navegación clara y documentos sencillos.
- **WCAG 2.0**: **4** principios.
- **Perceptible**: se puede ver u oír. **Operable**: se puede manejar.
- **Comprensible**: se entiende. **Robusto**: funciona con distintas tecnologías y ayudas técnicas.
! El libro fecha WCAG 2.0 en 2009; el W3C la publicó en diciembre de 2008.
## 5.3
Cada principio de WCAG 2.0 se concreta en pautas. Lo importante es saber a qué principio pertenece cada una.
- **Perceptible**: texto alternativo, alternativas para multimedia, contenido adaptable y fácil de distinguir.
- **Operable**: todo con el **teclado**, tiempo suficiente, nada que provoque ataques (destellos) y ayudas para navegar.
- **Comprensible**: texto legible, páginas predecibles y ayuda con los errores.
- **Robusto**: compatible con navegadores actuales y futuros.
## 5.4
Cada pauta tiene **criterios de éxito**, y cada criterio un nivel de adecuación.
- **A** es el mínimo, **AA** el intermedio y **AAA** el más alto.
- Todo contenido no textual necesita una **alternativa en texto**.
- Nivel A: subtítulos pregrabados, no usar solo el color para informar.
- Nivel AA: contraste mínimo, ampliar el texto, subtítulos en directo.
- Nivel AAA: contraste mejorado, audiodescripción extendida.
## 5.5
Evaluar la accesibilidad se hace por pasos, combinando herramientas y revisión de personas.
- 1: elegir una muestra de páginas.
- 2: verlas en navegadores gráficos con distintas configuraciones.
- 3: probar con navegadores de **voz o de texto**.
- 4: pasar herramientas de evaluación.
- 5: resumir los resultados.
## 5.6
Las herramientas automáticas ayudan, pero **ninguna garantiza** que un sitio sea accesible al 100 %.
- Pueden dar **falsos positivos**.
- Hay que completar siempre con una evaluación **manual**.
- Combina las dos: la herramienta localiza y la persona decide.
## 5.7
Las extensiones del navegador facilitan la revisión manual: contraste, tamaños, estructura...
- **Lighthouse**: integrada en Chrome; también analiza SEO.
- **WAVE** (WebAIM): marca los errores sobre la propia página.
- **axe DevTools** (Deque): análisis a fondo desde las herramientas de desarrollo.
- **Accessibility Insights** (Microsoft), **Siteimprove** y **Web Developer** (Firefox).
- **Color Contrast Analyzer**: comprueba el contraste entre texto y fondo.
## 5.8
**SEO** es el conjunto de técnicas para aparecer mejor en los resultados **sin pagar anuncios**.
- Da visibilidad, tráfico orgánico y confianza.
- **On-Page** (dentro de tu web): palabras clave, contenido, `<title>` y meta descripción, velocidad, diseño adaptable y enlaces internos.
- **Off-Page** (fuera): enlaces desde otros sitios (**link building**), redes sociales y contenidos en otras webs.
- Los enlaces externos funcionan como votos de confianza.
## 5.9
La mejor estrategia combina **SEO** (gratis por clic, a largo plazo) y **SEM** (anuncios, resultados inmediatos).
- Empieza por objetivos **SMART**: específicos, medibles, alcanzables, relevantes y con plazo.
- Investiga palabras clave y repártelas entre SEO y SEM.
- Optimiza páginas y contenido, y lanza campañas en **Google Ads**.
- Comparte datos: si una palabra funciona en anuncios, crea contenido para ella.
- Mide y ajusta: tráfico, conversiones y retorno de la inversión.

# 6
Que la web sea fácil de usar: conocer al usuario, seguir estándares y cuidar tanto la interfaz como la experiencia.
- **Usabilidad**: facilidad para lograr un objetivo sin frustrarse.
- Se prueba con usuarios reales y variados **antes** de publicar.
- Los estándares dan compatibilidad, accesibilidad, SEO y mantenimiento.
- **UI** es lo que se ve y se toca; **UX**, lo que se siente al usarlo.
- Si cuesta encontrar algo, el usuario se va.
## 6.1
La usabilidad es la facilidad con la que alguien usa algo para conseguir un objetivo concreto.
- El sitio debe cumplir las expectativas en **navegación, contenido y organización**.
- Haz una **prueba de usabilidad** antes de ponerlo en marcha.
- Incluye usuarios distintos, también personas con **discapacidad**.
## 6.2
Los estándares web son reglas comunes, promovidas por el **W3C**, para que las páginas funcionen en todas partes.
- **Compatibilidad** entre navegadores y dispositivos.
- **Accesibilidad**: etiquetas semánticas como `<header>` o `<nav>` ayudan a los lectores de pantalla.
- **Mantenimiento** más fácil, mejor **SEO** (por ejemplo, con `alt`) y carga más rápida.
- En muchos países son una exigencia **legal**, sobre todo en sitios públicos.
## 6.3
Para decidir qué cuidar primero, parte de los cuatro principios, del objetivo del sitio y de cómo se conecta el usuario.
- Principios: perceptibilidad, operatividad, comprensibilidad y robustez.
- Objetivo del sitio: **informativo**, **comercial**, de **ocio** o **colaborativo** (web 2.0).
- Conexiones: línea telefónica (dial-up, hasta **56 kbps**), xDSL, cable, satélite e inalámbricas.
- Cuanto más lenta es la conexión, más importa que la página sea ligera.
## 6.4
Cada usuario es distinto. Define el perfil del que va a usar tu web: expectativas, capacidades y limitaciones técnicas.
- Abandonan si la portada tarda **más de tres segundos** y no se puede saltar.
- Tampoco gustan el exceso de decoración, las interrupciones ni los bloques enormes de texto.
- Steve Krug: algo es usable si una persona de capacidad media puede usarlo sin frustrarse.
- Tipos: **visitante**, **registrado** y **experto o administrador**.
## 6.5
Encontrar la información debe ser fácil. Se consigue con contenidos organizados y buena navegación.
- El **menú** reúne lo más importante.
- Enlaces **internos** (mismo sitio) y **externos** (otros).
- Todo contenido debe ser accesible desde el menú o desde algún enlace.
- Nada de enlaces **rotos**, y cada enlace debe llevar a lo que promete.
## 6.6
**UI** y **UX** se usan juntas, pero no son lo mismo.
- **UI** (interfaz): botones, menús, iconos, colores, tipografía. Lo visual y lo que tocas.
- **UX** (experiencia): cómo se siente el usuario durante todo el proceso, incluida la usabilidad y la arquitectura de la información.
- Una buena UI da buena primera impresión y evita errores; una buena UX hace que vuelva.
- Influyen en la **conversión**, la retención y la confianza.
- Al desarrollador le sirve para colaborar con diseño y reducir costes futuros.
