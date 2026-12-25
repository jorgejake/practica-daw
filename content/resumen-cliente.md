# 1
Qué se ejecuta en el navegador y qué en el servidor, y por qué JavaScript es el lenguaje del lado cliente. Es el tema que sitúa todo lo demás: quién pide, quién responde y dónde vive tu código.
- El **cliente** (navegador) pide; el **servidor** procesa y responde.
- HTML da la estructura, CSS la presentación y JavaScript el comportamiento.
- El navegador se compone de piezas: interfaz, motores, intérprete de JavaScript, comunicaciones y persistencia.
- JavaScript se inserta con `<script>`, mejor desde un fichero `.js` externo.
- JavaScript de cliente no puede escribir ficheros en el servidor.
## 1.1
Una web se reparte entre dos máquinas: el servidor guarda y sirve los recursos, y el cliente los pide y los muestra desde el navegador.
- El W3C es el consorcio que crea y mantiene los estándares web.
- El diseño web combina cuatro campos: **visual**, **tecnología**, **distribución** (velocidad y fiabilidad) y **propósito**.
- La solicitud la hace siempre la máquina cliente a través del navegador.
- El servidor debe estar disponible siempre y atender muchas peticiones a la vez, por eso conviene un lenguaje con multihilo.
## 1.2
Hay lenguajes que ejecuta el navegador y lenguajes que ejecuta el servidor. No compiten: se complementan.
- Para formato y estilo: HTML y CSS. Para comportamiento: lenguajes de script como **JavaScript**.
- Ejemplo típico: el cliente valida el formulario y el servidor guarda los datos en la base de datos.
- Capas del cliente, de abajo arriba: contenido, estructura (DOM/HTML), presentación (CSS) y comportamiento (JavaScript).
- Se elige JavaScript porque lo soportan casi todos los navegadores y sistemas.
## 1.3
Desde que escribes una dirección hasta que ves la página, trabajan varios componentes del navegador. Cada navegador tiene su arquitectura, pero casi todos comparten una **arquitectura de referencia**.
- **Motor del buscador**: carga la URL, permite ir atrás, adelante o recargar, y muestra las alertas de JavaScript.
- **Motor de renderizado**: interpreta HTML, CSS, XML e imágenes y los dibuja.
- **Intérprete de JavaScript**: analiza y ejecuta el código.
- **Parser XML**: carga en memoria el árbol DOM.
- **Subsistema de comunicaciones**: implementa los protocolos. **Persistencia de datos**: historial, sesiones, cookies y certificados.
## 1.4
JavaScript mejora la experiencia del usuario en el navegador, pero tiene límites claros y la web no debería depender por completo de él.
- Sirve para dar respuesta desde formularios, procesar datos antes de enviarlos y cambiar estilos y contenidos.
- **No puede escribir ficheros en el servidor**: solo prepara o cede los datos a otro lenguaje.
- La web debe seguir siendo navegable con JavaScript desactivado.
- El contenido dinámico de fondo lo gestionan los lenguajes de servidor.
## 1.5
Un guion (script) es código JavaScript metido entre `<script>` y `</script>` dentro del HTML.
- Puede ir en el `<head>` o en el `<body>`.
- Al abrir `<script>` el navegador espera JavaScript; al cerrarla vuelve a esperar HTML.
- `type="text/javascript"` indica que es texto con formato JavaScript.
- El punto y coma (`;`) marca el final de una instrucción.
## 1.6
Dos formas de unir JavaScript y HTML: escribirlo dentro de la página o enlazar un fichero externo. La recomendada es la externa.
- Externo: `<script src="js/ejemplo.js"></script>`, con una etiqueta por cada fichero.
- Ventajas del externo: se reutiliza en varias páginas, se depura mejor y separa estructura, formato y comportamiento.
- La ruta puede ser **relativa** (desde la carpeta actual, `../` sube un nivel) o **absoluta**.
- `<noscript>` muestra un aviso a quien no tiene JavaScript activo.
## 1.7
Para programar en cliente basta un editor y un navegador; ni siquiera hace falta conexión a internet.
- Elige editores de **código**, no de diseño visual tipo FrontPage o Dreamweaver.
- Ayudan el coloreado, la revisión de sintaxis y los bloques de código. Ejemplos: Notepad++, Eclipse, NetBeans.
- Prueba en dos o tres navegadores distintos.
- Pasos: escribir el código, guardarlo y ejecutarlo en los navegadores, y al final **validarlo** con la herramienta del W3C.

# 2
Las piezas básicas del lenguaje: datos, variables, operadores, sentencias y estructuras de control. Si dominas este tema puedes leer cualquier código JavaScript sencillo.
- JavaScript no obliga a declarar el tipo: una variable puede cambiar de tipo.
- Diferencia clave: `==` compara valor; `===` compara valor **y tipo**.
- Decidir: `if`, `else`, `switch`. Repetir: `for`, `while`, `do...while`.
- `do...while` se ejecuta al menos una vez.
- `parseInt()` se queda con la parte entera; `parseFloat()` conserva los decimales.
## 2.1
Elegir el lenguaje marca la tecnología del proyecto. Aquí es JavaScript, con una sintaxis emparentada con la del lenguaje C.
- Lo creó **Netscape**. Se llamó Mocha, luego LiveScript y por fin **JavaScript**.
- JScript es la variante de Microsoft.
- Quien viene de C o lenguajes similares lo aprende rápido porque las sentencias se parecen.
- No confundas Java con JavaScript: son lenguajes distintos.
## 2.2
Cada valor tiene un tipo, aunque no lo declares. JavaScript convierte tipos por su cuenta, y a veces tendrás que hacerlo tú.
- Primitivos principales: **String**, **Number** y **Boolean**. Compuesto: **Object**.
- `undefined`: variable declarada pero sin inicializar. `null`: valor vacío asignado a propósito.
- `parseInt("98.76")` da 98, sin redondear; `parseFloat("98.76")` da 98.76.
- De número a texto: basta con concatenar una cadena vacía.
## 2.3
Una variable es un espacio de memoria con nombre donde guardas un dato.
- Se declara con `var` y se le puede dar valor en el mismo momento: `var numero = 5;`.
- No se indica el tipo, así que puede guardar valores de tipos distintos.
- El nombre no lleva espacios ni signos de puntuación, **no empieza por número** y no puede ser una palabra reservada (`if`, `class`, `return`...).
- Usa nombres que expliquen el dato que contienen.
! El libro usa `var`. Hoy se prefieren `let` y `const`, pero en el examen verás sobre todo `var`.
## 2.4
Asignar es guardar en la variable de la izquierda el valor de la expresión de la derecha, con `=`.
- `x += 3` es la forma corta de `x = x + 3`; igual con `-=`, `*=`, `/=` y `%=`.
- `y = x++` asigna primero y suma después; `y = ++x` suma primero y asigna después.
- No confundas `=` (asigna) con `==` (compara).
## 2.5
Los operadores combinan valores (operandos) para calcular, comparar o decidir.
- **Comparación**: `<`, `<=`, `>`, `>=`, `==`, `!=`, `===`, `!==`. Devuelven `true` o `false`.
- `5 == "5"` es verdadero; `5 === "5"` es falso porque cambia el tipo.
- **Aritméticos**: `+ - * /`, `%` (resto), `++` y `--`.
- **Lógicos**: `&&` exige que todo sea verdadero, `||` que lo sea al menos uno y `!` invierte.
- Al comparar textos importan mayúsculas y minúsculas.
## 2.6
Un programa es una lista de sentencias. Pueden ocupar varias líneas o ir varias en una sola, separadas por punto y coma.
- Las llaves `{ }` agrupan sentencias en un bloque.
- `break` sale del bucle o del `switch`; `continue` salta a la vuelta siguiente.
- `return` devuelve el valor de una función.
- `for...in` recorre las propiedades de un objeto; `import` y `export` comparten código entre scripts.
- `debugger` detiene la ejecución si hay un depurador disponible.
## 2.7
Rompen la ejecución línea a línea: permiten elegir un camino o repetir un bloque.
- `if / else` elige según una condición; se pueden anidar o encadenar con `else if`.
- `switch` compara una expresión con varios `case`. Cada uno acaba en `break`, y `default` recoge el resto.
- `for`: cuando sabes cuántas vueltas dar. Lleva inicio, condición e incremento.
- `while` comprueba **antes** de ejecutar; `do...while` comprueba **después**, así que se ejecuta mínimo una vez.
- Sin llaves, el `if` solo afecta a la instrucción siguiente.
## 2.8
Los comentarios son notas para personas: el intérprete los ignora, pero quedan en el código fuente.
- Una línea: `// comentario`.
- Varias líneas: `/* comentario */`.
- Sirven para explicar decisiones. No los confundas con los de HTML, `<!-- -->`.
## 2.9
Cualquier editor sirve, pero los específicos ahorran errores y tiempo.
- Ventajas: coloreado, plegar bloques, buscar y reemplazar en varios archivos, autocorrección, abreviaturas y extensiones.
- **Multipropósito** (ligeros): Sublime Text, Notepad++, Geany.
- **Para web**: Visual Studio Code, Atom, Brackets.
- **IDE** (completos y más pesados): WebStorm, NetBeans, Komodo, Visual Studio.
- **WYSIWYG**: ves el resultado mientras editas («lo que ves es lo que obtienes»).

# 3
JavaScript trae objetos ya hechos para trabajar con textos, números, fechas y con el propio navegador. Aprende qué hace cada uno y cómo se usan ventanas, marcos, clases y cookies.
- Objetos del lenguaje: `String`, `Math`, `Number`, `Date`.
- Objetos del navegador: `window` (el principal), `document`, `navigator`, `screen`, `location`, `history`.
- Con el punto accedes a propiedades (`texto.length`) y métodos (`texto.charAt(0)`).
- `class`, `constructor`, `extends` y `super` crean clases y herencia.
- Las cookies guardan pequeños datos en el equipo del usuario.
## 3.1
Un objeto agrupa propiedades (datos) y métodos (acciones). Los nativos vienen con el lenguaje, sin depender del navegador.
- **String**: su propiedad es `length`; métodos como `charAt()` o `indexOf()`.
- **Math**: cálculos. No se crea con `new`; se usa directamente: `Math.PI`, `Math.sqrt(16)`, `Math.pow(x, y)`, `Math.random()`.
- **Number**: límites y valores especiales, como `MAX_VALUE`, `MIN_VALUE` o `NaN`.
- **Date**: fechas y horas; se crea con `new Date()`.
## 3.2
Son los objetos que representan el navegador y la página abierta. `window` está por encima de todos.
- **navigator**: datos del navegador. `javaEnabled()` dice si permite Java.
- **document**: la página cargada. Ahí están `cookie`, `title`, `URL`, `getElementById()` y `write()`.
- **screen**: la pantalla del usuario; solo propiedades de **lectura** y ningún método.
- **window**: es implícito, puedes omitir su nombre. `alert()` avisa, `confirm()` pide aceptar o cancelar y `prompt()` pide un texto.
## 3.3
Las clases son una forma más clara de crear objetos y herencia. Por debajo JavaScript sigue funcionando con **prototipos**.
- Se declaran con `class Nombre { }`.
- `constructor` inicializa el objeto y **solo puede haber uno**; con dos salta un `SyntaxError`.
- Hay que declararlas antes de usarlas: si no, `ReferenceError`. Las funciones declaradas sí se pueden llamar antes.
- `extends` crea una clase hija y `super` llama al constructor del padre.
- `static` define métodos que se llaman desde la clase, no desde el objeto.
## 3.4
Desde un script no puedes crear la ventana principal, pero sí abrir y cerrar ventanas secundarias.
- `window.open(url, nombre, apariencia)` abre una ventana.
- Guarda el resultado en una variable para poder manejarla después.
- `variable.close()` la cierra.
- `self` se refiere a la propia ventana y normalmente se puede omitir.
## 3.5
Al abrir una ventana puedes decidir su tamaño y qué barras muestra.
- `width` y `height` van en **píxeles**.
- El resto se activa o desactiva con 1 o 0: `menubar`, `toolbar`, `status`, `scrollbars`, `resizable`.
- `menubar` es la barra de menú, `toolbar` la de herramientas y `status` la de estado.
! Los navegadores actuales ignoran varias de estas opciones, aunque sigan entrando en el temario.
## 3.6
La ventana principal abre las secundarias y puede manejarlas gracias a la variable donde las guardó.
- No es del todo bidireccional: la principal abre y cierra secundarias, pero no al revés, por **seguridad**.
- La secundaria accede a la principal con `window.opener`.
- Cambiar `location` de la secundaria hace que cargue otra dirección.
## 3.7
JavaScript puede escribir HTML mientras se carga la página, y así pasa de estática a dinámica.
- `document.write()` escribe texto o etiquetas HTML.
- Funciona en la ventana actual o en otra: `ventana.document.write(...)`.
- Uso clásico: detectar el navegador y mostrar un contenido u otro.
## 3.8
Un marco (frame) divide la ventana en zonas que cargan archivos HTML distintos.
- Cada marco es un objeto `frame` y va dentro de `<frameset>`.
- `iframe` incrusta una página dentro de otra.
- Propiedades: `src`, `name`, `width`, `height`, `scrolling`, `noResize`; `contentDocument` da el documento que contiene.
- **Están en desuso**: complican la página para los buscadores y los dispositivos.
## 3.9
HTTP no recuerda nada entre peticiones. Las cookies son pequeños textos guardados en el cliente que viajan en cada petición y permiten recordar datos.
- Límites según el libro: **4 KB** por cookie y **20 cookies** por dominio.
- Se crean y leen con `document.cookie = "usuario=ilerna"`.
- Mismo nombre y otro valor: se modifica.
- Sin fecha se borran al cerrar el navegador; con `expires` duran hasta esa fecha.
- Para borrar una cookie se le pone una fecha de expiración **pasada**.

# 4
Guardar muchos datos en un array, reutilizar código con funciones y modelar cosas reales con objetos propios. Es la base para escribir programas ordenados.
- Los índices del array empiezan en **0**: el quinto elemento es `notas[4]`.
- `push()` y `pop()` trabajan al final; `unshift()` y `shift()`, al principio.
- Una función recibe parámetros y devuelve un resultado con `return`.
- Los tipos primitivos se copian; los objetos y arrays comparten referencia.
- `this` es el objeto actual y `new` crea una instancia.
## 4.1
El tema arranca con los **arrays** (varios valores bajo un mismo nombre) y sigue con las funciones que el lenguaje ya trae hechas.
- Crear: `var marca = ["Seat", "BMW"]` o `new Array(...)`. `length` da el número de elementos.
- `for` es la forma natural de rellenarlos y recorrerlos.
- Métodos: `push`, `pop`, `shift`, `unshift`, `concat`, `join`, `reverse`, `sort`, `slice`, `splice`.
- Funciones predefinidas: `eval()` ejecuta un texto como código, `isFinite()`, `Number()`, `String()`, `parseInt()`, `parseFloat()`.
! `isNaN(x)` devuelve `true` cuando el valor **no** es un número.
## 4.2
Una función es un bloque de código con nombre que ejecutas cuando lo llamas. Evita repetir y ordena el programa.
- `function nombre(a, b) { return a + b; }` y se llama con `nombre(2, 3)`. Los paréntesis van siempre.
- Lo que haya después de `return` no se ejecuta. Sin valor devuelto, el resultado es `undefined`.
- Puedes pasar más o menos argumentos de los previstos.
- Un primitivo cambiado dentro no cambia fuera; el contenido de un objeto o array, sí.
- Si guardas una función en una variable, se llama por el nombre de la **variable**.
## 4.3
Cuando los objetos de JavaScript no bastan, defines los tuyos con sus propiedades y métodos.
- Se declaran con una función constructora: `function Coche(marca, modelo) { this.marca = marca; ... }`.
- `new Coche("Seat", "Ibiza")` crea una **instancia**.
- `this` apunta al objeto que se está creando o usando.
- Añadir una propiedad a una instancia (`miCoche.color = "rojo"`) solo afecta a esa instancia.
- Un objeto puede contener otro: un Concesionario con sus Coches.

# 5
Cómo reacciona la página a lo que hace el usuario y cómo se recogen y comprueban los datos de un formulario antes de enviarlos.
- Un **evento** es lo que ocurre (`click`); el **manejador** es lo que lo atiende (`onclick`).
- Hay eventos de ratón, teclado, HTML y DOM.
- El registro recomendado es `addEventListener()`.
- Validar en cliente es rápido; validar en servidor es lo seguro. Se hacen las dos.
- Las expresiones regulares comprueban si un texto cumple un patrón.
## 5.1
El usuario actúa, se produce un evento y se ejecuta la función que le hayas asociado.
- **Ratón**: `onclick`, `ondblclick`, `onmousedown`, `onmouseup`, `onmouseover` (entra), `onmouseout` (sale), `onmousemove`.
- **Teclado**: `onkeydown` (pulsa), `onkeypress` (tecla de carácter), `onkeyup` (suelta).
- **HTML**: carga, envío o cambios, como `onload`, `onsubmit`, `onchange`, `onfocus`, `onblur`.
- El DOM organiza los elementos en jerarquía y permite actuar sin recargar la página.
## 5.2
Hay varias formas de conectar un evento con su función. Cambian en lo bien que separan HTML y JavaScript.
- **En línea**: `<a onclick="...">`. Mezcla código y contenido; no se recomienda.
- **Tradicional**: `elemento.onclick = hacerAlgo;` **sin paréntesis**, porque con ellos se ejecutaría en el momento. Se quita asignando `null`.
- **W3C**: `elemento.addEventListener("click", hacerAlgo, false)`, con tres argumentos: evento, función y booleano de captura.
- Con W3C puedes añadir varias funciones al mismo evento.
- `return false` en un enlace evita que se siga la dirección.
## 5.3
Un formulario recoge datos del usuario y los envía al servidor.
- `<form action="..." method="...">`: `action` es el destino y `method` la forma de envío.
- **GET** muestra los datos en la URL; **POST** los manda en el cuerpo de la petición.
- Tipos de `input`: `text`, `password`, `checkbox` (varias opciones), `radio` (solo una), `submit`, `reset`, `file`, `hidden`.
- Sin `name`, el servidor no puede identificar el campo.
- `disabled` no envía el dato; `readonly` impide cambiarlo pero sí lo envía.
## 5.4
Los formularios traen un aspecto por defecto. Con CSS los adaptas al estilo de la web.
- Pon una `class` al elemento y define su estilo en CSS.
- `padding` separa el texto del borde del campo.
- Para alinear campos es mejor usar bloques `<div>` con CSS que tablas: se reutiliza y se mantiene mejor.
- También puedes cambiar el comportamiento, por ejemplo al recibir el foco.
## 5.5
Validar es comprobar que los datos son correctos antes de aceptarlos.
- **Cliente** (JavaScript): respuesta inmediata y menos carga para el servidor.
- **Servidor** (PHP, ASP...): más seguro. Es la comprobación definitiva.
- `onsubmit="return validarForm()"`: si la función devuelve `false`, no se envía.
- Casos típicos: campo obligatorio, solo números con `isNaN()`, checkbox marcado con `checked`, formato de correo.
## 5.6
Una expresión regular describe un **patrón** de texto. Sirve para comprobar correos, teléfonos, códigos postales...
- Se escribe entre barras y sin comillas: `/^\d{9}$/`.
- `^` inicio, `$` final, `.` cualquier carácter salvo salto de línea.
- `*` cero o más, `+` una o más, `?` cero o una, `{n}` exactamente n, `{n,m}` entre n y m.
- `\d` dígito, `\D` no dígito, `\w` letra, dígito o guion bajo, `\s` espacio; `[abc]` uno de esos y `[^abc]` ninguno.
- También se crean con `new RegExp(...)`, útil cuando el patrón cambia.

# 6
El DOM convierte la página en un árbol de nodos que JavaScript puede leer y modificar. Es la herramienta para que la página cambie sin recargarse.
- Cada etiqueta, atributo, texto y comentario es un **nodo**; la raíz es `document`.
- Acceso directo: `getElementById()`, `getElementsByName()`, `getElementsByTagName()`.
- Crear, añadir y borrar: `createElement()`, `appendChild()`, `removeChild()`.
- El árbol tiene que estar cargado antes de usarlo.
- Cuatro modelos de eventos: en línea, tradicional, W3C y Microsoft.
## 6.1
El **DOM** (Document Object Model) representa la página como un árbol de objetos relacionados.
- El navegador transforma el HTML en nodos automáticamente.
- Tres partes: **núcleo**, **XML DOM** y **HTML DOM**.
- No es exclusivo de JavaScript: es independiente del lenguaje y también sirve para XML.
- Cada nodo tiene un padre por el que se llega hasta la raíz.
## 6.2
Hay doce tipos de nodo, pero se usan sobre todo cinco. Todos comparten la interfaz `Node`.
- **Document** (raíz), **Element** (etiqueta), **Attr** (atributo), **Text** (texto) y **Comment** (comentario).
- Element es el único que puede tener atributos.
- `nodeType` devuelve un número: 1 elemento, 2 atributo, 3 texto, 8 comentario, 9 documento.
- Moverse: `parentNode`, `childNodes`, `firstChild`, `lastChild`, `nextSibling`, `previousSibling`.
- `appendChild()` añade al final, `insertBefore()` antes de otro, `replaceChild()` sustituye y `removeChild()` elimina.
## 6.3
Puedes llegar a un nodo bajando por el árbol desde la raíz o, más habitual, ir directo a él.
- `getElementById("x")` devuelve **un** nodo; el id debe ser único.
- `getElementsByName()` y `getElementsByTagName()` devuelven una **colección**: se recorre con índices desde 0, pero no tiene `push` ni `pop`.
- `attributes` da los atributos, con `nodeName` y `nodeValue`.
- El texto de un elemento es un nodo hijo: se alcanza con `childNodes`.
- Espera a que la página esté cargada.
## 6.4
Sin eventos casi no hay interactividad: el usuario hace algo y la página reacciona.
- JavaScript necesita saber **qué** acción vigilar y **qué** función ejecutar.
- No todos vienen del usuario: `load` salta solo cuando termina la carga.
- Los navegadores no siempre gestionan los eventos igual, así que hay que comprobarlo.
## 6.5
Cuatro maneras de registrar eventos. Fíjate en cómo se añade y se quita cada uno.
- **En línea**: atributo en la etiqueta; desaconsejado por mezclar estructura y código.
- **Tradicional**: `elemento.onclick = funcion`; se elimina con `null`.
- **W3C** (el estándar): `addEventListener()` y `removeEventListener()`; permite elegir captura o burbujeo.
- **Microsoft**: `attachEvent()` y `detachEvent()`; el evento lleva «on» delante, siempre burbujea y no sirve `this`.

# 7
AJAX pide datos al servidor en segundo plano y actualiza solo una parte de la página, sin recargarla y sin bloquear al usuario.
- La pieza central es el objeto `XMLHttpRequest`.
- Proceso: crear el objeto, `open()`, `send()` y tratar la respuesta.
- `readyState` va de 0 a 4 (4 es completado) y `status` 200 significa correcto.
- Formatos: texto, HTML, XML y sobre todo **JSON**.
- jQuery simplifica todo con `$.ajax()`, `.load()`, `$.get()` y `$.post()`.
## 7.1
**AJAX** (JavaScript asíncrono y XML) no es un lenguaje, sino varias tecnologías trabajando juntas.
- XHTML y CSS presentan, el DOM modifica, XML y JSON transportan datos, `XMLHttpRequest` los pide y JavaScript lo une todo.
- Evita recargar la página entera en cada acción.
- Existe como término desde 2005; ejemplos: Gmail y Google Maps.
- Ventajas: estándares abiertos y válido en cualquier plataforma o navegador.
## 7.2
En una web clásica el usuario pide y espera. Con comunicación asíncrona sigue usando la página mientras llega la respuesta.
- Ciclo clásico: el usuario pide, el servidor procesa y devuelve el resultado.
- El **motor AJAX** se coloca en medio: gestiona las peticiones y habla con el servidor.
- El navegador no se bloquea y no hay que mirar el indicador de carga.
## 7.3
`XMLHttpRequest` es el objeto que hace las peticiones. Hay que saber sus métodos y propiedades.
- `open(método, url, async)` prepara la petición; con `true` es asíncrona.
- `send(datos)` la envía: con GET, `null`; con POST, los datos.
- `abort()` cancela y `setRequestHeader()` añade cabeceras.
- `responseText` da la respuesta como texto y `responseXML` como documento XML.
- `readyState` y `status` informan de la situación; en Internet Explorer antiguo se creaba con `ActiveXObject`.
## 7.4
En modo asíncrono el código sigue sin esperar la respuesta. Si lees el resultado justo después de `send()`, todavía estará vacío.
- La solución no es esperar un tiempo fijo, sino vigilar el estado de la petición con `onreadystatechange`.
- Estados de `readyState`: 0 sin iniciar, 1 abierta, 2 enviada, 3 recibiendo, 4 completada.
- Cuando vale 4, comprueba que `status` sea 200.
- Solo entonces usa `responseText` o `responseXML` para cambiar la página.
## 7.5
Pese a su nombre, `XMLHttpRequest` puede intercambiar datos en cualquier formato.
- **XML**: se recibe en `responseXML`, ya como objeto DOM.
- **JSON**: ligero, legible y rápido. Tiene objetos (clave y valor) y arrays, y las claves van entre **comillas dobles**.
- Serializar es convertir un objeto en texto para guardarlo o enviarlo: `JSON.stringify()`; lo contrario es `JSON.parse()`.
- **FormData** envía pares clave-valor, incluidos archivos.
- Con GET los parámetros van en la URL (queryString); con POST, en el cuerpo.
## 7.6
Las librerías ahorran código y resuelven las diferencias entre navegadores. La protagonista es **jQuery**.
- Lema: «escribe menos, haz más». Es gratuita y con muchos plugins.
- `$.ajax()` es la función completa: `url`, `type`, `data`, `success`, `error`.
- Atajos: `.load()` mete la respuesta en un elemento, `$.get()` usa GET y `$.post()` usa POST.
- `$.getJSON()` recibe directamente datos JSON.
- Cargarla desde un servidor común (CDN) aprovecha la caché.
