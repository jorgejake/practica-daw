# 1
> Una interfaz es todo lo que ves y tocas en una web. Este tema enseña a pensarla antes de programarla: qué poner, dónde y con qué colores, para que la gente entienda la página a la primera.
Pensar la pantalla antes de programarla.
- Una página existe para **comunicar** algo. Lo que no ayuda a eso, distrae.
- Los colores se escriben con un código: `#FF0000` es rojo. Se recomienda no usar más de tres tipos de letra.
- Casi todas las páginas tienen cuatro zonas: cabecera (logo), navegación (menú), cuerpo (contenido) y pie (contacto).
- Primero se dibuja el **mapa de navegación**, que es el plano de las páginas, y un **prototipo**, que es el boceto. Corregir un dibujo es barato.
- Las cosas se colocan con cajas (`div`) y CSS. Antes se usaban tablas, pero daban muchos problemas.
## 1.1
> Antes de leer, ya te haces una idea de la página por cómo se ve. Aquí se aprende a colocar las cosas con orden para que se vea primero lo importante, como en un buen cartel.
Lo primero que percibe el usuario es lo visual. Tamaño, posición, color y letra cambian cómo se interpreta la página.
- Busca el **equilibrio** entre elementos.
- Lo innecesario es **ruido**: demasiadas animaciones distraen del mensaje.
- Primero decide qué quieres comunicar; luego define el **área de diseño** y su tamaño.
- Una composición puede combinar texto, imágenes y espacios en blanco.
## 1.2
> Tres cosas cambian mucho el aspecto de una web: los colores, el tipo de letra y los dibujitos (iconos). Aquí ves cómo elegirlos. Los colores se escriben con un código, por ejemplo `#FF0000` es rojo.
Son los tres recursos visuales más visibles, y deben elegirse según lo que quieres transmitir.
- Color en HTML: modelo **RGB**, en hexadecimal de `00` a `FF`. `#FF0000` rojo, `#00FF00` verde, `#0000FF` azul.
- Blanco `#FFFFFF` (todos al máximo) y negro `#000000` (ninguno). Rojo más verde da amarillo.
- Tipografía: como mucho **tres** fuentes por sitio; cuida tamaño, color e interlineado.
- Propiedades CSS: `font-family`, `font-size`, `font-weight`, `font-style`.
- Los iconos resumen una acción o idea: deben entenderse de un vistazo.
## 1.3
> Estudia cómo se entienden las personas y las máquinas. Si no encuentras el botón de pagar, el fallo es del diseño, no tuyo. Sirve para crear pantallas en las que la gente no se pierda.
La **interacción persona-ordenador** (IPO) estudia cómo intercambian información el usuario y la máquina.
- Buena comunicación significa menos errores y más satisfacción.
- El éxito de un sistema interactivo depende en gran parte de su **interfaz**.
- Diseña pensando en las necesidades del usuario.
- Cada persona tiene un nivel distinto: la interfaz debe adaptarse al máximo posible.
## 1.4
> Es el libro de normas del diseño: qué colores, qué letra y cómo son los botones. Sirve para que toda la web parezca hecha por la misma persona aunque trabajen muchas.
La **guía de estilo** es el documento con las normas de diseño y calidad de un sitio web.
- Garantiza la **coherencia** del sitio.
- Une a todo el equipo en torno a un mismo objetivo.
- Recoge colores, tipografías, accesibilidad y diseño gráfico.
- Va dirigida a quienes diseñan y programan la interfaz.
- El diseño de interfaces se apoya en dos actividades: **planificación** y **coordinación**.
## 1.5
> Un CMS es un programa para llevar una web sin programar: escribes un artículo, pulsas publicar y ya está. WordPress es el más famoso; el libro cita Joomla y Drupal.
Un **CMS** (gestor de contenidos) permite crear y administrar un sitio sin partir de cero ni saber mucha programación.
- Ejemplos: Joomla, Drupal, OpenCMS.
- Guarda el contenido en una **base de datos** y lo separa del diseño.
- Muchos son libres y usan PHP y MySQL.
- Las plantillas prediseñadas aceleran el trabajo.
## 1.6
> Son los programas que ayudan a hacer una web: unos para dibujar, otros para escribir código y otros para comprobar que no hay errores. Aquí se ve para qué sirve cada grupo.
Hay herramientas para cada parte del trabajo: planificar, diseñar, desarrollar y mantener.
- **Generales**: para cualquier usuario. **Diseño**: creación de páginas.
- **Multimedia**: animaciones. **Programación**: para desarrolladores.
- **Editores y validadores** de HTML y de CSS: escribir y comprobar el código.
- La ventaja es no empezar desde cero.
## 1.7
> Un lenguaje de marcas sirve para decir qué es cada parte de un texto: «esto es un título», «esto es un párrafo». HTML es el de las webs. No hace cuentas ni toma decisiones, solo organiza.
Un lenguaje de marcas combina texto con etiquetas. No tiene variables ni operaciones aritméticas.
- Ejemplos: **HTML**, XML, RDF.
- Las etiquetas van entre `< >`, normalmente con apertura y cierre.
- Evolución: HTML 2.0 (1995) trae imágenes, tablas y formularios; HTML 4.0 (**1998**) incorpora CSS y scripts.
- El **W3C** crea los estándares web. **WHATWG** (Mozilla, Opera y Apple, 2004) impulsó **HTML5**.
## 1.8
> Casi todas las webs tienen las mismas zonas: arriba el logo y el menú, en medio el contenido y abajo los datos de contacto. Se respeta ese orden porque la gente ya sabe dónde buscar.
Las webs se han ido unificando y casi todas comparten las mismas zonas. El usuario ya sabe dónde buscar.
- **Cabecera**: identifica el sitio, con el logotipo arriba a la izquierda.
- **Navegación**: menús de árbol, de pestañas o de lista; si hay muchas opciones, mejor jerarquizarlas.
- **Cuerpo**: el contenido, en la zona central.
- **Pie**: contacto, enlaces legales y datos secundarios.
- Los **espacios en blanco** separan y dan descanso visual.
## 1.9
> El mapa de navegación es el plano de la web: qué páginas hay y cómo se pasa de una a otra. El prototipo es un boceto para enseñarla antes de hacerla. Cambiar un dibujo cuesta mucho menos que cambiar la web hecha.
Antes de construir el sitio se dibuja su estructura y se hace un borrador. Corregir ahí es mucho más barato.
- **Mapa de navegación**: esquema de las páginas y sus enlaces, con la principal como raíz. Es como el índice de un libro.
- **Prototipo**: borrador de cómo quedará, para validarlo con el cliente.
- El prototipo aclara qué elementos tiene cada página, cuáles son comunes y en qué orden se ven.
- Después llega el desarrollo, con plantilla o desde cero.
## 1.10
> Maquetar es colocar cada cosa en su sitio en la página, como en una revista. Se hace con cajas que contienen textos o fotos, y se les dice dónde ir y qué tamaño tienen.
Maquetar es colocar los elementos en el espacio de la página, separando contenido y presentación.
- Antes se usaban **tablas**: código confuso y problemas entre navegadores.
- Ahora se usan **capas** (`div`) colocadas con **CSS**.
- Las capas son contenedores de texto e imágenes y se pueden **anidar**.
- Cambiando la hoja de estilos cambias la posición sin tocar el contenido.
## 1.11
> Una plantilla es un diseño ya hecho que rellenas con lo tuyo, como las de una presentación. Sirve para ir rápido, aunque después hay que adaptarla para que no parezca la web de otro.
Una plantilla es un sitio prediseñado que se usa como base.
- Ahorra tiempo y simplifica el trabajo.
- Hay que **adaptarla** a las necesidades del proyecto; no se usa tal cual.
- Muchos sitios las ofrecen baratas, a veces con alojamiento gratuito durante un tiempo.

# 2
> CSS es lo que viste a la página. HTML pone el contenido y CSS decide los colores, tamaños y posiciones. Sirve para cambiar el aspecto de toda una web tocando un solo archivo.
CSS decide el aspecto: colores, tamaños y posiciones.
- Una regla dice a quién y qué: `p { color: blue; }` significa «todos los párrafos, en azul».
- `p` es una etiqueta. `.nombre` es una clase, que puedes poner a muchos elementos. `#nombre` es un identificador, para uno solo.
- Si dos reglas se contradicen, gana la escrita en el propio elemento; después, la de la página, y por último, la del archivo aparte.
- `!important` hace que una regla gane a las demás.
- Un **framework** (Bootstrap, Tailwind) te da estilos ya hechos para ir más rápido.
- Un **preprocesador** (SASS) te deja escribir CSS de forma más cómoda y luego lo convierte en CSS normal.
## 2.1
> Para dar estilo tienes que decir a qué se lo das. Eso es el selector: «a todos los párrafos», «a los que tengan esta etiqueta» o «solo a este». Después dices el estilo: `color: blue` lo pone azul.
El **selector** dice a qué elementos se aplica el estilo.
- **Etiqueta**: `p { color: blue; }` afecta a todos los párrafos.
- **Clase**: `.color { }` y `class="color"`. Se puede reutilizar en muchos elementos.
- `h1.color` solo afecta a los `h1` con esa clase.
- **Identificador**: `#cabecera { }` e `id="cabecera"`. Para **un único** elemento de la página.
- Varios selectores se separan con comas. Si una declaración está mal escrita, el navegador la ignora.
## 2.2
> El estilo se puede escribir en tres sitios: pegado al elemento, al principio de la página o en un archivo aparte. Lo mejor es el archivo aparte, porque sirve para todas las páginas a la vez.
Tres formas de añadir CSS. La externa es la más práctica porque sirve para todas las páginas.
- **En línea**: atributo `style` en la etiqueta; solo afecta a ese elemento.
- **Interno**: `<style>` dentro de `<head>`; afecta a esa página.
- **Externo**: archivo `.css` enlazado con `<link rel="stylesheet" href="...">`.
- Si no chocan, se suman. Si chocan, manda el en línea, luego el interno y luego el externo.
- `!important` impide que otra regla la sustituya; `@import` une hojas de estilo.
## 2.3
> Es pasarle el corrector a tu código, como el de ortografía. Una página del W3C lo revisa y te dice qué está mal escrito. Sirve para que la web se vea bien en todos los navegadores.
Validar es comprobar que tu código cumple los estándares del W3C.
- Hay validadores para **HTML** y también para **CSS** (Jigsaw).
- Se introduce la URL del sitio y se revisan los errores.
- Si todo es correcto, puedes mostrar el **icono de validación**.
- Un sitio válido es más **interoperable**: funciona mejor en distintos navegadores.
## 2.4
> Es el documento de normas de aspecto, pero explicando también cómo se han escrito en CSS. Así, quien llegue nuevo sabe qué color usar y con qué código.
Aplicada a CSS, la guía de estilo documenta las decisiones visuales y cómo se han programado.
- Ayuda a diseñadores y desarrolladores a **tomar decisiones**.
- Recoge colores, textos, tipos de letra y características de cada página.
- Detalla también las **clases CSS** y cómo se han implementado.
## 2.5
> Un framework es una caja de piezas ya hechas: botones, menús, columnas. En vez de diseñarlas, las usas. Bootstrap es el más conocido. Sirve para montar una web decente en poco tiempo.
Un **framework CSS** es un conjunto de estilos y componentes ya preparados para ir más rápido.
- Bases de CSS: **selectores**, **cascada** (gana lo más reciente o específico), **herencia** de padres a hijos y modularidad.
- Ventajas: tiempo, consistencia, compatibilidad y documentación.
- **Bootstrap**: el más popular, muchos componentes. **Foundation**: flexible, para proyectos complejos.
- **Tailwind**: clases de utilidad, sin componentes hechos. **Materialize**: Material Design de Google. **Bulma**: ligero, basado en Flexbox.
## 2.6
> CSS puede ser repetitivo. Un preprocesador te deja escribirlo de forma más cómoda, por ejemplo guardar tu color principal con un nombre y usarlo en todas partes. Luego lo traduce a CSS normal.
Un preprocesador amplía CSS con funciones de programación. Lo que escribes se **compila** a CSS normal.
- **Variables**: guardan colores o tamaños; cambias uno y cambia todo.
- **Anidación**: reglas dentro de reglas, como la estructura HTML.
- **Mixins**: bloques de estilos reutilizables. **Funciones**: calculan valores, como `lighten()` o `darken()`.
- Permiten dividir el código en varios archivos.
- El más popular es **SASS**. El navegador solo lee el CSS compilado.

# 3
> Trata de las fotos, sonidos y vídeos de una web. Enseña a elegir el tipo de archivo, a que pesen poco para que la página cargue rápido y a no usar cosas de otros sin permiso.
Fotos, sonidos y vídeos: qué archivo elegir y qué puedes usar.
- Una imagen de **mapa de bits** está hecha de puntitos y se ve borrosa al ampliarla. Una **vectorial** está hecha de líneas calculadas y siempre se ve nítida.
- JPG para fotos, PNG para fondos transparentes y GIF para imágenes que se mueven.
- Cuanto menos pesa una imagen, antes se abre la página. Hay que reducirla sin que se note.
- **Copyright**: necesitas permiso. **Copyleft**: puedes usarla y compartirla. **Creative Commons**: el autor dice qué te deja hacer.
- Cada navegador entiende unos archivos de vídeo y sonido, así que se ponen varios y cada uno usa el suyo.
## 3.1
> Hay dos clases de imagen. Unas están hechas de puntitos, como una foto: si las amplías mucho, se ven borrosas. Otras están hechas de líneas calculadas, como un logo: las amplías lo que quieras y siguen nítidas.
Elegir el tipo de imagen es equilibrar calidad y peso.
- **Mapa de bits** (raster, matricial o bitmap): hecho de **píxeles**, ideal para fotos. `.gif`, `.jpg`, `.png`.
- **Vectorial**: hecho con fórmulas; se amplía **sin perder calidad** y suele pesar menos. Para dibujos, esquemas y planos.
- Existe un tercer tipo: las imágenes animadas.
- Que algo esté en internet no significa que puedas usarlo gratis.
## 3.2
> Que una foto esté en internet no significa que puedas usarla. Quien la hizo tiene derechos. Aquí ves qué permisos existen y cómo leerlos, para no meterte en un lío.
Toda obra tiene derechos. Antes de usarla hay que saber qué permite su autor.
- **Morales**: autoría e integridad; son **irrenunciables**. **Económicos**: explotación de la obra y compensaciones.
- **Copyright ©**: derechos de explotación reservados. **Copyleft**: permite compartir y reutilizar.
- **Creative Commons**: punto intermedio; el autor elige las condiciones.
- Condiciones: **BY** (citar al autor), **NC** (no comercial), **ND** (sin obras derivadas), **SA** (compartir con la misma licencia).
- La licencia de software es un contrato entre quien tiene los derechos y el usuario.
## 3.3
> El formato es la forma de guardar una imagen, y se nota en las letras finales del archivo (`.jpg`, `.png`). Resumen rápido: foto, JPG; fondo transparente, PNG; que se mueva, GIF.
Cada formato tiene su uso. Aprende las diferencias, porque es una pregunta segura.
- **GIF**: hasta 256 colores, sin pérdida, transparencia de 1 bit y **animación**.
- **JPEG**: 24 bits, compresión **con pérdida**, sin transparencia ni animación. Para fotos.
- **PNG**: sin pérdida, **canal alfa** (transparencia variable), sin animación.
- Vectoriales: `.svg`, `.eps`, `.pdf`, `.swf`...
- `<img>`: `src` es obligatorio, `alt` es el texto alternativo y `width`/`height` agilizan la carga.
## 3.4
> Son los programas para crear y retocar imágenes. Los hay de pago, gratuitos y otros que funcionan directamente en el navegador, sin instalar nada.
Hay programas de escritorio y herramientas en línea para crear y retocar imágenes.
- **Photoshop**: el más conocido, de pago; formatos propios PSD y PDD.
- **GIMP**: alternativa **libre y gratuita**.
- En línea: **Pixlr** (X básico, E avanzado), **Canva** (diseño con plantillas), **Fotor**, **Photopea** (parecido a Photoshop, abre PSD) y **Remove.bg** (quita fondos).
## 3.5
> Optimizar es hacer que la imagen pese menos sin que se note. Una foto del móvil es enorme para una web: si la reduces, la página se abre antes, sobre todo con mala conexión.
Una imagen optimizada carga rápido en cualquier conexión y dispositivo sin verse mal.
- El peso depende de **dimensiones, colores, resolución y formato**.
- El libro recomienda no pasar de **96 ppp** para pantalla.
- Redimensiona **antes** de insertarla y reduce la paleta si puedes.
- Guarda el original sin comprimir y trabaja con copias.
- Para logotipos y dibujos de pocos colores, GIF.
## 3.6
> Explica cómo guardar y poner música y vídeos en una web. No todos los navegadores leen los mismos archivos, así que se ofrecen varias versiones y cada uno usa la que entiende.
En audio y vídeo hay que distinguir el archivo de cómo está comprimido, y pensar en qué soporta cada navegador.
- **Formato**: la estructura del archivo. **Códec**: la forma de comprimirlo.
- **MP3**: con pérdida, el más popular. **OGG**: libre de patentes. **WAV**: sin comprimir, ocupa mucho. **WMA**: de Microsoft.
- En HTML5: `<audio>` y `<video>` con varias etiquetas `<source>`; cada navegador usa la que puede.
- **Audacity**: libre, graba, edita y convierte audio.
## 3.7
> Una animación es una serie de imágenes que cambian rápido y parecen moverse, como un folioscopio. Aquí ves con qué se hacían antes (Flash) y con qué se hacen ahora.
Una animación da sensación de movimiento cambiando la imagen poco a poco.
- Formatos: GIF, SVG, **SWF** (Flash, vectorial) y **MNG** (extensión de PNG, sin derechos).
- Elementos: **objetos gráficos** (los fotogramas) y **elementos propios de la animación** (los cambios entre ellos).
- Hoy se hacen con **HTML5, CSS3 y JavaScript**, o con jQuery: valen para ordenador y móvil.
- Herramientas: Adobe Edge, Hype, Sencha. Para convertir Flash: Wallaby y Swiffy.
! Flash dejó de funcionar en los navegadores a finales de 2020.
## 3.8
> Flash era un programa para hacer animaciones y juegos para webs. Este apartado cuenta cómo se le añadían sonidos y vídeos. Ya no se usa, pero puede salir en el examen.
Cómo se añadían sonido y vídeo a una animación de **Flash**. Quédate con los pasos y los tipos de sincronismo.
- Audio: WAV y MP3. Vídeo: **FLV** y **F4V**.
- Pasos: importar a la biblioteca, crear una **capa** por sonido, crear un fotograma clave y arrastrar el archivo.
- Sincronismo **Evento**: suena hasta el final y puede solaparse. **Inicio**: igual, pero evita duplicados.
- **Detener**: corta en el fotograma indicado. **Flujo**: se descarga mientras se reproduce.
- El vídeo puede ir como componente de reproducción o en la línea de tiempo.
## 3.9
> Es la parte del libro de normas que habla de fotos, logos e iconos: qué tamaño, qué estilo, dónde van. Sirve para que todas las imágenes de la web parezcan de la misma familia.
La guía de estilo también fija cómo se usan imágenes, logos e iconos para que todo el sitio se vea uniforme.
- El diseño gráfico abarca **tipografía, colores y espacios en blanco**.
- La guía incluye fotografías, logos, iconos, combinaciones de color y maquetación.
- Se dirige a diseño y desarrollo, y orienta a quien se incorpora después.
- Ayuda a decidir en cualquier fase, también en el mantenimiento.

# 4
> Enseña a que la página reaccione: que algo aparezca, se deslice o cambie al pulsar. Se usa jQuery, un código ya hecho que permite conseguirlo con muy pocas líneas.
Hacer que la página reaccione usando jQuery, que es código ya hecho.
- Para crear una página bastan un programa donde escribir (**editor**) y uno donde verla (**navegador**).
- `$()` sirve para elegir algo de la página. `$(document).ready()` espera a que la página esté lista antes de tocar nada.
- `on()` dice «cuando pase esto, haz esto», y `off()` lo anula.
- Hay efectos preparados: `show/hide` muestra y esconde, `fadeIn/fadeOut` lo hace poco a poco y `slideDown/slideUp` despliega y recoge.
- Un **callback** es una tarea que se hace justo cuando termina otra, por ejemplo avisar cuando el menú ya se ha cerrado.
## 4.1
> Un editor es donde escribes la página. Vale hasta el Bloc de notas, si guardas el archivo terminado en `.html`. Los avanzados ponen colores y te ayudan a ver los errores.
Los editores de HTML van desde el más simple hasta los que te ayudan a no equivocarte.
- **Simples**: Bloc de notas. Sirve si guardas el archivo como **`.html`**.
- **Avanzados**: Notepad++, Sublime Text. Colorean el código y ayudan a localizar errores.
- El último paso es ver el resultado en un navegador.
! El libro dice que ambos son de código libre; Notepad++ lo es, pero Sublime Text es un programa de pago.
## 4.2
> El navegador es el programa con el que se ven las webs. Antes necesitaba añadidos para mostrar vídeos o juegos. Aquí se recuerda que hay que probar tu página en varios, porque no son iguales.
El navegador es la herramienta que muestra la página, y debe estar preparado para los contenidos que use.
- Algunos contenidos necesitaban complementos, como **Flash** o **Java**.
- Cada navegador tiene su propia ruta y opciones de configuración.
- Conviene probar la web en varios.
## 4.3
> Aquí se empieza a usar jQuery. La idea es siempre la misma: eliges algo de la página y dices qué le pasa. Por ejemplo, `$("#menu").hide()` significa «busca el menú y escóndelo».
La interacción es una acción recíproca entre usuario y elemento. Aquí se hace con **jQuery**, una biblioteca libre de JavaScript.
- Se descarga (comprimida o sin comprimir) y se enlaza con `<script src="...">`.
- `$(document).ready(function(){ ... })` espera a que cargue el HTML, **no** las imágenes.
- Selectores: `$("p")` etiqueta, `$("#id")` identificador, `$(".clase")` clase; varios separados por comas.
- `on()` asocia uno o varios eventos y `off()` los elimina; sustituyen a `bind()` y `unbind()` desde la 1.7.
- `toggle()` alterna entre dos comportamientos.
## 4.4
> A veces quieres que algo ocurra justo al terminar otra cosa: primero se esconde el menú y después sale el aviso. Un callback es eso, una tarea que dejas apuntada para cuando acabe la anterior.
JavaScript va línea a línea, pero no espera a que un efecto termine. Eso puede provocar errores.
- Una función **callback** se ejecuta **después** de que acabe el efecto.
- Se pasa como parámetro: `$("p").hide("slow", function(){ alert("Listo"); });`.
- Sin callback, el aviso saldría antes de que el elemento se ocultara.
## 4.5
> Es la lista de efectos ya preparados: mostrar, esconder, aparecer poco a poco, desplegar. Solo tienes que poner el nombre del efecto y, si quieres, cuánto dura.
Repertorio de efectos y eventos de jQuery. Los parámetros se repiten: duración, `easing` (ritmo) y callback, todos opcionales.
- `show()` y `hide()` muestran y ocultan. La duración es `slow`, `fast` o milisegundos.
- **Fading** (opacidad): `fadeIn()`, `fadeOut()`, `fadeToggle()` y `fadeTo()`, que va de 0 a 1.
- **Sliding** (altura): `slideDown()` despliega, `slideUp()` recoge, `slideToggle()` alterna.
- `animate()` anima propiedades con valor numérico, `delay()` retrasa y `stop()` detiene.
- Ratón: `click`, `dblclick`, `mouseenter`, `mouseleave`. Teclado: `keydown`, `keypress`, `keyup`.

# 5
> Tiene dos partes. La primera: que pueda usar tu web cualquier persona, también quien no ve o no puede usar el ratón. La segunda: que la gente la encuentre al buscar en Google.
Que cualquiera pueda usar tu web y que la gente la encuentre.
- **Accesibilidad** significa que la pueda usar todo el mundo, también quien no ve o no puede mover el ratón.
- El W3C pone las normas de la web. Su grupo **WAI** se dedica a la accesibilidad, y su lista de reglas se llama **WCAG**.
- Las reglas se resumen en cuatro: que se pueda ver u oír (**perceptible**), manejar (**operable**), entender (**comprensible**) y que funcione en cualquier aparato (**robusto**).
- Hay tres notas: **A** es lo mínimo, **AA** está bien y **AAA** es lo máximo.
- **SEO** es salir arriba en Google sin pagar. **SEM** es pagar anuncios para salir.
## 5.1
> El W3C es la organización que pone las reglas de cómo deben hacerse las webs. Sirve para que una página funcione igual en cualquier navegador y para cualquier persona. Una parte suya, WAI, se dedica a la accesibilidad.
El **W3C** es la asociación internacional que desarrolla los estándares de la web.
- Su misión: guiar la web hacia su máximo potencial con protocolos y pautas.
- Defiende una web **para todos** y desde **cualquier dispositivo**.
- Impulsa la web colaborativa (2.0) y la semántica (3.0), además de la seguridad y la privacidad.
- **WAI** es su iniciativa de accesibilidad.
## 5.2
> Son las reglas para que una web la pueda usar todo el mundo. Se resumen en cuatro ideas: que se pueda percibir, que se pueda manejar, que se entienda y que funcione en cualquier aparato.
Las pautas pasaron de una lista de catorce puntos a cuatro grandes principios.
- **WCAG 1.0** (1999): **14** principios. Entre ellos: alternativas al contenido visual y sonoro, no depender solo del color, navegación clara y documentos sencillos.
- **WCAG 2.0**: **4** principios.
- **Perceptible**: se puede ver u oír. **Operable**: se puede manejar.
- **Comprensible**: se entiende. **Robusto**: funciona con distintas tecnologías y ayudas técnicas.
! El libro fecha WCAG 2.0 en 2009; el W3C la publicó en diciembre de 2008.
## 5.3
> Convierte esas cuatro ideas en consejos concretos. Por ejemplo, poner una descripción escrita a las fotos para que un lector de pantalla se la lea a una persona ciega.
Cada principio de WCAG 2.0 se concreta en pautas. Lo importante es saber a qué principio pertenece cada una.
- **Perceptible**: texto alternativo, alternativas para multimedia, contenido adaptable y fácil de distinguir.
- **Operable**: todo con el **teclado**, tiempo suficiente, nada que provoque ataques (destellos) y ayudas para navegar.
- **Comprensible**: texto legible, páginas predecibles y ayuda con los errores.
- **Robusto**: compatible con navegadores actuales y futuros.
## 5.4
> No todas las webs cumplen igual, así que hay tres notas: A (lo mínimo), AA (bien) y AAA (excelente). Aquí se ve qué hay que hacer para conseguir cada una.
Cada pauta tiene **criterios de éxito**, y cada criterio un nivel de adecuación.
- **A** es el mínimo, **AA** el intermedio y **AAA** el más alto.
- Todo contenido no textual necesita una **alternativa en texto**.
- Nivel A: subtítulos pregrabados, no usar solo el color para informar.
- Nivel AA: contraste mínimo, ampliar el texto, subtítulos en directo.
- Nivel AAA: contraste mejorado, audiodescripción extendida.
## 5.5
> Son los pasos para comprobar si tu web la puede usar todo el mundo: eliges unas páginas, las pruebas de varias maneras, usas programas que buscan fallos y apuntas lo que hay que arreglar.
Evaluar la accesibilidad se hace por pasos, combinando herramientas y revisión de personas.
- 1: elegir una muestra de páginas.
- 2: verlas en navegadores gráficos con distintas configuraciones.
- 3: probar con navegadores de **voz o de texto**.
- 4: pasar herramientas de evaluación.
- 5: resumir los resultados.
## 5.6
> Hay programas que buscan problemas de accesibilidad, pero no lo ven todo. Saben si una foto tiene descripción, pero no si esa descripción tiene sentido. Por eso siempre tiene que mirarlo también una persona.
Las herramientas automáticas ayudan, pero **ninguna garantiza** que un sitio sea accesible al 100 %.
- Pueden dar **falsos positivos**.
- Hay que completar siempre con una evaluación **manual**.
- Combina las dos: la herramienta localiza y la persona decide.
## 5.7
> Son pequeños añadidos del navegador que te ayudan a encontrar fallos: textos que casi no se leen por el color, fotos sin descripción... Los activas en tu página y te señalan qué corregir.
Las extensiones del navegador facilitan la revisión manual: contraste, tamaños, estructura...
- **Lighthouse**: integrada en Chrome; también analiza SEO.
- **WAVE** (WebAIM): marca los errores sobre la propia página.
- **axe DevTools** (Deque): análisis a fondo desde las herramientas de desarrollo.
- **Accessibility Insights** (Microsoft), **Siteimprove** y **Web Developer** (Firefox).
- **Color Contrast Analyzer**: comprueba el contraste entre texto y fondo.
## 5.8
> SEO es todo lo que haces para salir arriba en Google sin pagar: escribir buen contenido, que la web cargue rápido, que otros te enlacen. Sirve para que te encuentre gente que busca lo que ofreces.
**SEO** es el conjunto de técnicas para aparecer mejor en los resultados **sin pagar anuncios**.
- Da visibilidad, tráfico orgánico y confianza.
- **On-Page** (dentro de tu web): palabras clave, contenido, `<title>` y meta descripción, velocidad, diseño adaptable y enlaces internos.
- **Off-Page** (fuera): enlaces desde otros sitios (**link building**), redes sociales y contenidos en otras webs.
- Los enlaces externos funcionan como votos de confianza.
## 5.9
> Hay dos formas de salir en Google: ganártelo poco a poco (SEO) o pagar un anuncio y salir hoy mismo (SEM). Aquí se explica cómo combinarlas y cómo medir si está funcionando.
La mejor estrategia combina **SEO** (gratis por clic, a largo plazo) y **SEM** (anuncios, resultados inmediatos).
- Empieza por objetivos **SMART**: específicos, medibles, alcanzables, relevantes y con plazo.
- Investiga palabras clave y repártelas entre SEO y SEM.
- Optimiza páginas y contenido, y lanza campañas en **Google Ads**.
- Comparte datos: si una palabra funciona en anuncios, crea contenido para ella.
- Mide y ajusta: tráfico, conversiones y retorno de la inversión.

# 6
> Usabilidad significa que algo sea fácil de usar. Este tema explica cómo conseguir que la gente encuentre lo que busca en tu web sin pensar demasiado ni enfadarse.
Que tu web sea fácil de usar.
- **Usabilidad** es que alguien consiga lo que quiere sin pensar demasiado ni enfadarse.
- Se comprueba viendo a personas distintas usarla **antes** de publicarla.
- Los estándares son normas comunes: hacen que la página funcione en todos los navegadores y sea más fácil de mantener.
- **UI** es lo que ves y tocas, como botones y colores. **UX** es cómo te sientes al usarlo.
- Si cuesta encontrar algo, la gente se va a otra web.
## 6.1
> Una puerta que no sabes si empujar o tirar tiene mala usabilidad. En una web pasa igual: si la gente duda, está mal hecha. La forma de saberlo es ver a personas reales usándola antes de publicarla.
La usabilidad es la facilidad con la que alguien usa algo para conseguir un objetivo concreto.
- El sitio debe cumplir las expectativas en **navegación, contenido y organización**.
- Haz una **prueba de usabilidad** antes de ponerlo en marcha.
- Incluye usuarios distintos, también personas con **discapacidad**.
## 6.2
> Un estándar es una norma común, como que todos los enchufes de un país sean iguales. En la web sirve para que tu página funcione en cualquier navegador, móvil o lector de pantalla.
Los estándares web son reglas comunes, promovidas por el **W3C**, para que las páginas funcionen en todas partes.
- **Compatibilidad** entre navegadores y dispositivos.
- **Accesibilidad**: etiquetas semánticas como `<header>` o `<nav>` ayudan a los lectores de pantalla.
- **Mantenimiento** más fácil, mejor **SEO** (por ejemplo, con `alt`) y carga más rápida.
- En muchos países son una exigencia **legal**, sobre todo en sitios públicos.
## 6.3
> Ayuda a decidir qué cuidar primero, según para qué es la web y cómo se conecta la gente. Una web de noticias, una tienda y un juego no tienen las mismas prioridades.
Para decidir qué cuidar primero, parte de los cuatro principios, del objetivo del sitio y de cómo se conecta el usuario.
- Principios: perceptibilidad, operatividad, comprensibilidad y robustez.
- Objetivo del sitio: **informativo**, **comercial**, de **ocio** o **colaborativo** (web 2.0).
- Conexiones: línea telefónica (dial-up, hasta **56 kbps**), xDSL, cable, satélite e inalámbricas.
- Cuanto más lenta es la conexión, más importa que la página sea ligera.
## 6.4
> Antes de diseñar, piensa en quién la va a usar. No es lo mismo una web para personas mayores que para informáticos. Aquí ves qué hace que la gente se marche y qué tipos de visitantes hay.
Cada usuario es distinto. Define el perfil del que va a usar tu web: expectativas, capacidades y limitaciones técnicas.
- Abandonan si la portada tarda **más de tres segundos** y no se puede saltar.
- Tampoco gustan el exceso de decoración, las interrupciones ni los bloques enormes de texto.
- Steve Krug: algo es usable si una persona de capacidad media puede usarlo sin frustrarse.
- Tipos: **visitante**, **registrado** y **experto o administrador**.
## 6.5
> Navegar es moverse por la web: menús, enlaces, botones. Si está bien organizada, encuentras lo que buscas en pocos clics, como en un supermercado con los pasillos bien señalados.
Encontrar la información debe ser fácil. Se consigue con contenidos organizados y buena navegación.
- El **menú** reúne lo más importante.
- Enlaces **internos** (mismo sitio) y **externos** (otros).
- Todo contenido debe ser accesible desde el menú o desde algún enlace.
- Nada de enlaces **rotos**, y cada enlace debe llevar a lo que promete.
## 6.6
> UI es lo que ves: botones, colores, letras. UX es cómo te sientes al usarlo. Una app puede ser preciosa (buena UI) y desesperante de usar (mala UX). Hay que cuidar las dos.
**UI** y **UX** se usan juntas, pero no son lo mismo.
- **UI** (interfaz): botones, menús, iconos, colores, tipografía. Lo visual y lo que tocas.
- **UX** (experiencia): cómo se siente el usuario durante todo el proceso, incluida la usabilidad y la arquitectura de la información.
- Una buena UI da buena primera impresión y evita errores; una buena UX hace que vuelva.
- Influyen en la **conversión**, la retención y la confianza.
- Al desarrollador le sirve para colaborar con diseño y reducir costes futuros.
