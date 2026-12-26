# 1
> Cuando abres una web hay dos ordenadores hablando: el tuyo, que la muestra, y otro lejano, que la guarda. Este tema explica qué hace cada uno. Sirve para saber dónde va a funcionar el código que escribas: en tu navegador o en el otro ordenador.
Una web se reparte entre tu navegador, que la muestra, y otro ordenador, que la guarda.
- El navegador se llama **cliente** porque pide. El otro ordenador se llama **servidor** porque sirve lo que le piden.
- Una página tiene tres capas: **HTML** pone el contenido, **CSS** lo decora y **JavaScript** hace que se mueva y responda.
- El navegador está hecho de varias piezas: una descarga la página, otra la dibuja y otra ejecuta el JavaScript.
- El código se mete en la página con la etiqueta `<script>`. Lo mejor es tenerlo en un archivo aparte (`.js`), para usarlo en varias páginas.
- JavaScript funciona en tu ordenador, no en el servidor. Por eso no puede guardar archivos allí.
## 1.1
> Piensa en un restaurante: tú pides (cliente) y la cocina prepara y te lo trae (servidor). En la web, tu navegador pide una página y el servidor, un ordenador siempre encendido, se la envía. Sirve para entender por qué una web necesita a los dos.
Una web se reparte entre dos máquinas: el servidor guarda y sirve los recursos, y el cliente los pide y los muestra desde el navegador.
- El W3C es el consorcio que crea y mantiene los estándares web.
- El diseño web combina cuatro campos: **visual**, **tecnología**, **distribución** (velocidad y fiabilidad) y **propósito**.
- La solicitud la hace siempre la máquina cliente a través del navegador.
- El servidor debe estar disponible siempre y atender muchas peticiones a la vez, por eso conviene un lenguaje con multihilo.
## 1.2
> Hay código que se ejecuta en tu navegador y código que se ejecuta en el ordenador que guarda la web. El primero sirve para lo que ves y tocas al momento, como avisarte de que falta un campo. El segundo, para lo delicado, como guardar tu cuenta.
Hay lenguajes que ejecuta el navegador y lenguajes que ejecuta el servidor. No compiten: se complementan.
- Para formato y estilo: HTML y CSS. Para comportamiento: lenguajes de script como **JavaScript**.
- Ejemplo típico: el cliente valida el formulario y el servidor guarda los datos en la base de datos.
- Capas del cliente, de abajo arriba: contenido, estructura (DOM/HTML), presentación (CSS) y comportamiento (JavaScript).
- Se elige JavaScript porque lo soportan casi todos los navegadores y sistemas.
## 1.3
> El navegador (Chrome, Firefox...) parece un solo programa, pero por dentro es un equipo: una pieza descarga la página, otra la dibuja y otra ejecuta el código. Saberlo sirve para entender qué parte falla cuando algo se ve mal.
Desde que escribes una dirección hasta que ves la página, trabajan varios componentes del navegador. Cada navegador tiene su arquitectura, pero casi todos comparten una **arquitectura de referencia**.
- **Motor del buscador**: carga la URL, permite ir atrás, adelante o recargar, y muestra las alertas de JavaScript.
- **Motor de renderizado**: interpreta HTML, CSS, XML e imágenes y los dibuja.
- **Intérprete de JavaScript**: analiza y ejecuta el código.
- **Parser XML**: carga en memoria el árbol DOM.
- **Subsistema de comunicaciones**: implementa los protocolos. **Persistencia de datos**: historial, sesiones, cookies y certificados.
## 1.4
> JavaScript es el lenguaje que da vida a una página: menús que se abren, avisos, cambios sin recargar. Este apartado dice qué puede hacer y qué no. Por ejemplo, puede cambiar un color, pero no guardar un archivo en el ordenador de la web.
JavaScript mejora la experiencia del usuario en el navegador, pero tiene límites claros y la web no debería depender por completo de él.
- Sirve para dar respuesta desde formularios, procesar datos antes de enviarlos y cambiar estilos y contenidos.
- **No puede escribir ficheros en el servidor**: solo prepara o cede los datos a otro lenguaje.
- La web debe seguir siendo navegable con JavaScript desactivado.
- El contenido dinámico de fondo lo gestionan los lenguajes de servidor.
## 1.5
> Una página se escribe con etiquetas, que son marcas como `<p>`. La etiqueta `<script>` le dice al navegador: «lo que viene ahora no es texto, es código que tienes que ejecutar». Sirve para meter JavaScript en la página.
Un guion (script) es código JavaScript metido entre `<script>` y `</script>` dentro del HTML.
- Puede ir en el `<head>` o en el `<body>`.
- Al abrir `<script>` el navegador espera JavaScript; al cerrarla vuelve a esperar HTML.
- `type="text/javascript"` indica que es texto con formato JavaScript.
- El punto y coma (`;`) marca el final de una instrucción.
## 1.6
> Puedes escribir el código dentro de la propia página o en un archivo aparte y enlazarlo. Lo segundo es como tener una receta en una hoja suelta: la usas en muchas páginas y, si la corriges, se corrige en todas.
Dos formas de unir JavaScript y HTML: escribirlo dentro de la página o enlazar un fichero externo. La recomendada es la externa.
- Externo: `<script src="js/ejemplo.js"></script>`, con una etiqueta por cada fichero.
- Ventajas del externo: se reutiliza en varias páginas, se depura mejor y separa estructura, formato y comportamiento.
- La ruta puede ser **relativa** (desde la carpeta actual, `../` sube un nivel) o **absoluta**.
- `<noscript>` muestra un aviso a quien no tiene JavaScript activo.
## 1.7
> Para programar páginas necesitas dos cosas: un programa donde escribir el código (editor) y un navegador donde ver el resultado. Este apartado explica qué editor elegir y qué pasos seguir: escribir, guardar, probar y comprobar errores.
Para programar en cliente basta un editor y un navegador; ni siquiera hace falta conexión a internet.
- Elige editores de **código**, no de diseño visual tipo FrontPage o Dreamweaver.
- Ayudan el coloreado, la revisión de sintaxis y los bloques de código. Ejemplos: Notepad++, Eclipse, NetBeans.
- Prueba en dos o tres navegadores distintos.
- Pasos: escribir el código, guardarlo y ejecutarlo en los navegadores, y al final **validarlo** con la herramienta del W3C.

# 2
> Es la gramática de JavaScript: cómo guardar datos, hacer cuentas, tomar decisiones y repetir cosas. Sin esto no se puede escribir ningún programa, igual que no se puede escribir una frase sin palabras ni reglas.
Las reglas básicas para escribir JavaScript.
- Una variable es una caja con nombre. En JavaScript la misma caja puede guardar un número y después un texto.
- Para comparar hay dos signos: `==` mira solo si el valor es igual (`5 == "5"` es verdadero). `===` mira también si es el mismo tipo de dato (`5 === "5"` es falso).
- Para decidir se usa `if` («si pasa esto, haz esto; si no, lo otro»). Para elegir entre muchas opciones, `switch`.
- Para repetir se usa `for` si sabes cuántas veces, y `while` si depende de algo.
- `do...while` hace la tarea y pregunta después, así que siempre se ejecuta al menos una vez.
- `parseInt()` saca de un texto el número sin decimales; `parseFloat()`, con ellos.
## 2.1
> Antes de empezar un proyecto se elige en qué lenguaje se va a programar. Aquí es JavaScript, porque es el que entienden todos los navegadores. También cuenta de dónde viene su nombre, que suele caer en los test.
Elegir el lenguaje marca la tecnología del proyecto. Aquí es JavaScript, con una sintaxis emparentada con la del lenguaje C.
- Lo creó **Netscape**. Se llamó Mocha, luego LiveScript y por fin **JavaScript**.
- JScript es la variante de Microsoft.
- Quien viene de C o lenguajes similares lo aprende rápido porque las sentencias se parecen.
- No confundas Java con JavaScript: son lenguajes distintos.
## 2.2
> Un dato puede ser un número (`5`), un texto (`"hola"`) o un sí/no (`true` o `false`). Eso es el tipo. Importa porque el ordenador no trata igual `5 + 5`, que da 10, que `"5" + "5"`, que da `"55"`.
Cada valor tiene un tipo, aunque no lo declares. JavaScript convierte tipos por su cuenta, y a veces tendrás que hacerlo tú.
- Primitivos principales: **String**, **Number** y **Boolean**. Compuesto: **Object**.
- `undefined`: variable declarada pero sin inicializar. `null`: valor vacío asignado a propósito.
- `parseInt("98.76")` da 98, sin redondear; `parseFloat("98.76")` da 98.76.
- De número a texto: basta con concatenar una cadena vacía.
## 2.3
> Una variable es como una caja con una etiqueta: guardas algo dentro y luego lo usas por su nombre. Por ejemplo, `var edad = 20;` guarda el 20 en la caja «edad». Sirve para recordar datos mientras funciona el programa.
Una variable es un espacio de memoria con nombre donde guardas un dato.
- Se declara con `var` y se le puede dar valor en el mismo momento: `var numero = 5;`.
- No se indica el tipo, así que puede guardar valores de tipos distintos.
- El nombre no lleva espacios ni signos de puntuación, **no empieza por número** y no puede ser una palabra reservada (`if`, `class`, `return`...).
- Usa nombres que expliquen el dato que contienen.
! El libro usa `var`. Hoy se prefieren `let` y `const`, pero en el examen verás sobre todo `var`.
## 2.4
> Asignar es meter un valor en la caja. En `edad = 20`, el signo `=` no significa «es igual», sino «guarda esto aquí». También hay atajos: `puntos += 5` significa «suma 5 a los puntos que ya había».
Asignar es guardar en la variable de la izquierda el valor de la expresión de la derecha, con `=`.
- `x += 3` es la forma corta de `x = x + 3`; igual con `-=`, `*=`, `/=` y `%=`.
- `y = x++` asigna primero y suma después; `y = ++x` suma primero y asigna después.
- No confundas `=` (asigna) con `==` (compara).
## 2.5
> Los operadores son los signos con los que haces cuentas o preguntas. `+` suma, `>` pregunta si es mayor y `&&` significa «y además». Sirven, por ejemplo, para comprobar si alguien es mayor de edad **y** ha aceptado las condiciones.
Los operadores combinan valores (operandos) para calcular, comparar o decidir.
- **Comparación**: `<`, `<=`, `>`, `>=`, `==`, `!=`, `===`, `!==`. Devuelven `true` o `false`.
- `5 == "5"` es verdadero; `5 === "5"` es falso porque cambia el tipo.
- **Aritméticos**: `+ - * /`, `%` (resto), `++` y `--`.
- **Lógicos**: `&&` exige que todo sea verdadero, `||` que lo sea al menos uno y `!` invierte.
- Al comparar textos importan mayúsculas y minúsculas.
## 2.6
> Una sentencia es una orden completa para el ordenador, como una frase para nosotros. «Guarda este número» es una sentencia y «muestra este aviso» es otra. Un programa es una lista de órdenes una detrás de otra.
Un programa es una lista de sentencias. Pueden ocupar varias líneas o ir varias en una sola, separadas por punto y coma.
- Las llaves `{ }` agrupan sentencias en un bloque.
- `break` sale del bucle o del `switch`; `continue` salta a la vuelta siguiente.
- `return` devuelve el valor de una función.
- `for...in` recorre las propiedades de un objeto; `import` y `export` comparten código entre scripts.
- `debugger` detiene la ejecución si hay un depurador disponible.
## 2.7
> Sirven para que el programa decida o repita. Decidir: «si está lloviendo, coge paraguas; si no, no» (`if`). Repetir: «haz esto 10 veces» (`for`) o «sigue mientras quede algo» (`while`).
Rompen la ejecución línea a línea: permiten elegir un camino o repetir un bloque.
- `if / else` elige según una condición; se pueden anidar o encadenar con `else if`.
- `switch` compara una expresión con varios `case`. Cada uno acaba en `break`, y `default` recoge el resto.
- `for`: cuando sabes cuántas vueltas dar. Lleva inicio, condición e incremento.
- `while` comprueba **antes** de ejecutar; `do...while` comprueba **después**, así que se ejecuta mínimo una vez.
- Sin llaves, el `if` solo afecta a la instrucción siguiente.
## 2.8
> Un comentario es una nota que dejas dentro del código para ti o para tus compañeros. El ordenador se la salta. Sirve para recordar, meses después, por qué escribiste algo así.
Los comentarios son notas para personas: el intérprete los ignora, pero quedan en el código fuente.
- Una línea: `// comentario`.
- Varias líneas: `/* comentario */`.
- Sirven para explicar decisiones. No los confundas con los de HTML, `<!-- -->`.
## 2.9
> Son los programas donde escribes código. Como un procesador de textos, pero pensado para programar: ponen colores, completan palabras y avisan de errores. Hay desde muy simples hasta los que lo traen todo.
Cualquier editor sirve, pero los específicos ahorran errores y tiempo.
- Ventajas: coloreado, plegar bloques, buscar y reemplazar en varios archivos, autocorrección, abreviaturas y extensiones.
- **Multipropósito** (ligeros): Sublime Text, Notepad++, Geany.
- **Para web**: Visual Studio Code, Atom, Brackets.
- **IDE** (completos y más pesados): WebStorm, NetBeans, Komodo, Visual Studio.
- **WYSIWYG**: ves el resultado mientras editas («lo que ves es lo que obtienes»).

# 3
> Un objeto es algo que reúne información y acciones. Un coche tiene color (información) y arranca (acción). JavaScript ya trae objetos hechos para manejar textos, fechas o la ventana del navegador, y así no los tienes que programar tú.
JavaScript trae objetos ya hechos, que son herramientas listas para usar.
- Para datos: `String` maneja textos, `Math` hace cuentas, `Number` trata números y `Date`, fechas.
- Para el navegador: `window` es la ventana, `document` es la página y `screen` es la pantalla. `window` contiene a los demás.
- El punto sirve para pedirle algo a un objeto: `texto.length` dice cuántas letras tiene un texto.
- Una clase (`class`) es un molde para crear objetos parecidos. `constructor` es lo que se ejecuta al crear cada uno.
- `extends` hace un molde a partir de otro, y `super` llama al molde original.
- Una cookie es una notita que la web guarda en tu navegador para reconocerte después.
## 3.1
> Son herramientas que ya vienen dentro de JavaScript, como una caja de herramientas de serie. Una sabe de fechas (`Date`), otra de matemáticas (`Math`) y otra de textos (`String`). Sirven, por ejemplo, para saber qué día es o redondear un número.
Un objeto agrupa propiedades (datos) y métodos (acciones). Los nativos vienen con el lenguaje, sin depender del navegador.
- **String**: su propiedad es `length`; métodos como `charAt()` o `indexOf()`.
- **Math**: cálculos. No se crea con `new`; se usa directamente: `Math.PI`, `Math.sqrt(16)`, `Math.pow(x, y)`, `Math.random()`.
- **Number**: límites y valores especiales, como `MAX_VALUE`, `MIN_VALUE` o `NaN`.
- **Date**: fechas y horas; se crea con `new Date()`.
## 3.2
> Son los objetos que representan el navegador: la ventana, la página, la pantalla. Con ellos tu código puede mostrar un aviso, saber el ancho de la pantalla o cambiar el título de la página.
Son los objetos que representan el navegador y la página abierta. `window` está por encima de todos.
- **navigator**: datos del navegador. `javaEnabled()` dice si permite Java.
- **document**: la página cargada. Ahí están `cookie`, `title`, `URL`, `getElementById()` y `write()`.
- **screen**: la pantalla del usuario; solo propiedades de **lectura** y ningún método.
- **window**: es implícito, puedes omitir su nombre. `alert()` avisa, `confirm()` pide aceptar o cancelar y `prompt()` pide un texto.
## 3.3
> Una clase es un molde y los objetos son las piezas que salen de él. Con el molde «Coche» creas muchos coches, cada uno con su color. La herencia sirve para hacer un molde nuevo a partir de otro: «Deportivo» es un Coche con algo más.
Las clases son una forma más clara de crear objetos y herencia. Por debajo JavaScript sigue funcionando con **prototipos**.
- Se declaran con `class Nombre { }`.
- `constructor` inicializa el objeto y **solo puede haber uno**; con dos salta un `SyntaxError`.
- Hay que declararlas antes de usarlas: si no, `ReferenceError`. Las funciones declaradas sí se pueden llamar antes.
- `extends` crea una clase hija y `super` llama al constructor del padre.
- `static` define métodos que se llaman desde la clase, no desde el objeto.
## 3.4
> Tu código puede abrir otra ventana del navegador, como las emergentes de publicidad, y también cerrarla. Se usa para mostrar una ayuda o un documento sin salir de la página principal.
Desde un script no puedes crear la ventana principal, pero sí abrir y cerrar ventanas secundarias.
- `window.open(url, nombre, apariencia)` abre una ventana.
- Guarda el resultado en una variable para poder manejarla después.
- `variable.close()` la cierra.
- `self` se refiere a la propia ventana y normalmente se puede omitir.
## 3.5
> Al abrir una ventana nueva puedes decir cómo quieres que sea: ancho, alto y si muestra barras o menús. Por ejemplo, una ventanita pequeña solo con el mensaje.
Al abrir una ventana puedes decidir su tamaño y qué barras muestra.
- `width` y `height` van en **píxeles**.
- El resto se activa o desactiva con 1 o 0: `menubar`, `toolbar`, `status`, `scrollbars`, `resizable`.
- `menubar` es la barra de menú, `toolbar` la de herramientas y `status` la de estado.
! Los navegadores actuales ignoran varias de estas opciones, aunque sigan entrando en el temario.
## 3.6
> Si una ventana abre otra, queda como «madre» de la segunda y puede manejarla: cambiar lo que muestra o cerrarla. Sirve para que las dos se pasen información, por ejemplo elegir una fecha en la pequeña y que aparezca en la grande.
La ventana principal abre las secundarias y puede manejarlas gracias a la variable donde las guardó.
- No es del todo bidireccional: la principal abre y cierra secundarias, pero no al revés, por **seguridad**.
- La secundaria accede a la principal con `window.opener`.
- Cambiar `location` de la secundaria hace que cargue otra dirección.
## 3.7
> Es hacer que el código escriba parte de la página. En vez de tener el texto fijo, JavaScript lo añade en el momento. Por ejemplo, saludar con «Buenos días» o «Buenas noches» según la hora.
JavaScript puede escribir HTML mientras se carga la página, y así pasa de estática a dinámica.
- `document.write()` escribe texto o etiquetas HTML.
- Funciona en la ventana actual o en otra: `ventana.document.write(...)`.
- Uso clásico: detectar el navegador y mostrar un contenido u otro.
## 3.8
> Un marco es una ventanita dentro de la página que muestra otra página. El caso más conocido hoy es un mapa o un vídeo de otra web metido en la tuya. Los marcos antiguos casi no se usan ya.
Un marco (frame) divide la ventana en zonas que cargan archivos HTML distintos.
- Cada marco es un objeto `frame` y va dentro de `<frameset>`.
- `iframe` incrusta una página dentro de otra.
- Propiedades: `src`, `name`, `width`, `height`, `scrolling`, `noResize`; `contentDocument` da el documento que contiene.
- **Están en desuso**: complican la página para los buscadores y los dispositivos.
## 3.9
> Una cookie es una notita que la web guarda en tu navegador para reconocerte después. Sin ella, la web te olvidaría en cada clic. Sirve para recordar tu idioma, tu carrito o que ya has entrado con tu cuenta.
HTTP no recuerda nada entre peticiones. Las cookies son pequeños textos guardados en el cliente que viajan en cada petición y permiten recordar datos.
- Límites según el libro: **4 KB** por cookie y **20 cookies** por dominio.
- Se crean y leen con `document.cookie = "usuario=ilerna"`.
- Mismo nombre y otro valor: se modifica.
- Sin fecha se borran al cerrar el navegador; con `expires` duran hasta esa fecha.
- Para borrar una cookie se le pone una fecha de expiración **pasada**.

# 4
> Tres formas de no repetir trabajo: listas para guardar muchos datos juntos (arrays), trozos de código que se reutilizan (funciones) y moldes propios para representar cosas reales (objetos).
Cómo guardar muchos datos juntos y no repetir código.
- Un array es una lista con casillas numeradas. Se empieza a contar en **0**, así que la quinta casilla es `notas[4]`.
- `push()` añade al final de la lista y `pop()` quita el último. `unshift()` añade al principio y `shift()` quita el primero.
- Una función es una tarea con nombre: recibe datos (parámetros) y devuelve un resultado con `return`.
- Si pasas un número a una función, esta recibe una copia: el tuyo no cambia. Si pasas una lista o un objeto, puede cambiarte el original.
- `new` crea un objeto a partir de un molde, y `this` significa «este objeto en el que estoy».
## 4.1
> Un array es una lista. En vez de crear una caja para cada nota, tienes una sola con casillas numeradas. Ojo: la primera casilla es la 0. El apartado incluye además pequeñas utilidades que JavaScript ya trae, como convertir un texto en número.
El tema arranca con los **arrays** (varios valores bajo un mismo nombre) y sigue con las funciones que el lenguaje ya trae hechas.
- Crear: `var marca = ["Seat", "BMW"]` o `new Array(...)`. `length` da el número de elementos.
- `for` es la forma natural de rellenarlos y recorrerlos.
- Métodos: `push`, `pop`, `shift`, `unshift`, `concat`, `join`, `reverse`, `sort`, `slice`, `splice`.
- Funciones predefinidas: `eval()` ejecuta un texto como código, `isFinite()`, `Number()`, `String()`, `parseInt()`, `parseFloat()`.
! `isNaN(x)` devuelve `true` cuando el valor **no** es un número.
## 4.2
> Una función es una receta con nombre: la escribes una vez y la usas cuando quieras. Le das unos ingredientes (parámetros) y te devuelve un resultado. Por ejemplo, `sumar(2, 3)` devuelve 5.
Una función es un bloque de código con nombre que ejecutas cuando lo llamas. Evita repetir y ordena el programa.
- `function nombre(a, b) { return a + b; }` y se llama con `nombre(2, 3)`. Los paréntesis van siempre.
- Lo que haya después de `return` no se ejecuta. Sin valor devuelto, el resultado es `undefined`.
- Puedes pasar más o menos argumentos de los previstos.
- Un primitivo cambiado dentro no cambia fuera; el contenido de un objeto o array, sí.
- Si guardas una función en una variable, se llama por el nombre de la **variable**.
## 4.3
> Aquí creas tus propios moldes. Si tu programa trata de coches, inventas el objeto Coche con su marca y su modelo, y luego creas todos los que necesites. Sirve para que el código se parezca a la realidad y sea fácil de entender.
Cuando los objetos de JavaScript no bastan, defines los tuyos con sus propiedades y métodos.
- Se declaran con una función constructora: `function Coche(marca, modelo) { this.marca = marca; ... }`.
- `new Coche("Seat", "Ibiza")` crea una **instancia**.
- `this` apunta al objeto que se está creando o usando.
- Añadir una propiedad a una instancia (`miCoche.color = "rojo"`) solo afecta a esa instancia.
- Un objeto puede contener otro: un Concesionario con sus Coches.

# 5
> Explica cómo se entera la página de que has hecho algo (un clic, una tecla) y cómo recoge lo que escribes. Es lo que hay detrás de cualquier botón, registro o buscador.
Cómo se entera la página de lo que haces y cómo revisa lo que escribes.
- Un **evento** es algo que ocurre, como un clic (`click`). El **manejador** es el código que responde a ese clic (`onclick`).
- Hay eventos de ratón, de teclado y de la propia página, como «ya he terminado de cargar».
- `addEventListener()` es la forma recomendada de decir «cuando pase esto, haz esto». Permite poner varias respuestas al mismo clic.
- Los datos se revisan dos veces: en el navegador para avisarte rápido, y en el servidor porque lo primero se puede saltar.
- Una expresión regular es un patrón para comprobar la forma de un texto, por ejemplo que un teléfono tenga 9 números.
## 5.1
> Un evento es algo que pasa en la página: un clic, pulsar una tecla, que termine de cargar. Tu código puede estar atento y reaccionar, como un timbre: alguien llama y tú abres la puerta.
El usuario actúa, se produce un evento y se ejecuta la función que le hayas asociado.
- **Ratón**: `onclick`, `ondblclick`, `onmousedown`, `onmouseup`, `onmouseover` (entra), `onmouseout` (sale), `onmousemove`.
- **Teclado**: `onkeydown` (pulsa), `onkeypress` (tecla de carácter), `onkeyup` (suelta).
- **HTML**: carga, envío o cambios, como `onload`, `onsubmit`, `onchange`, `onfocus`, `onblur`.
- El DOM organiza los elementos en jerarquía y permite actuar sin recargar la página.
## 5.2
> Es la forma de decirle a la página «cuando pase esto, haz esto otro». Por ejemplo: «cuando pulsen este botón, muestra el menú». Hay varias maneras de escribirlo y aquí ves cuál es mejor.
Hay varias formas de conectar un evento con su función. Cambian en lo bien que separan HTML y JavaScript.
- **En línea**: `<a onclick="...">`. Mezcla código y contenido; no se recomienda.
- **Tradicional**: `elemento.onclick = hacerAlgo;` **sin paréntesis**, porque con ellos se ejecutaría en el momento. Se quita asignando `null`.
- **W3C**: `elemento.addEventListener("click", hacerAlgo, false)`, con tres argumentos: evento, función y booleano de captura.
- Con W3C puedes añadir varias funciones al mismo evento.
- `return false` en un enlace evita que se siga la dirección.
## 5.3
> Un formulario son las casillas que rellenas en una web: nombre, contraseña, opciones. Sirve para que la persona envíe datos. Este apartado enseña qué tipos de casilla hay y cómo se mandan.
Un formulario recoge datos del usuario y los envía al servidor.
- `<form action="..." method="...">`: `action` es el destino y `method` la forma de envío.
- **GET** muestra los datos en la URL; **POST** los manda en el cuerpo de la petición.
- Tipos de `input`: `text`, `password`, `checkbox` (varias opciones), `radio` (solo una), `submit`, `reset`, `file`, `hidden`.
- Sin `name`, el servidor no puede identificar el campo.
- `disabled` no envía el dato; `readonly` impide cambiarlo pero sí lo envía.
## 5.4
> Los formularios salen feos por defecto. Aquí se ve cómo cambiar su aspecto (colores, márgenes, tamaño) para que encajen con el resto de la web y se rellenen con comodidad.
Los formularios traen un aspecto por defecto. Con CSS los adaptas al estilo de la web.
- Pon una `class` al elemento y define su estilo en CSS.
- `padding` separa el texto del borde del campo.
- Para alinear campos es mejor usar bloques `<div>` con CSS que tablas: se reutiliza y se mantiene mejor.
- También puedes cambiar el comportamiento, por ejemplo al recibir el foco.
## 5.5
> Validar es comprobar que lo escrito tiene sentido antes de aceptarlo: que no falte el nombre, que la edad sea un número. Es el típico aviso en rojo de «este campo es obligatorio».
Validar es comprobar que los datos son correctos antes de aceptarlos.
- **Cliente** (JavaScript): respuesta inmediata y menos carga para el servidor.
- **Servidor** (PHP, ASP...): más seguro. Es la comprobación definitiva.
- `onsubmit="return validarForm()"`: si la función devuelve `false`, no se envía.
- Casos típicos: campo obligatorio, solo números con `isNaN()`, checkbox marcado con `checked`, formato de correo.
## 5.6
> Es una plantilla para comprobar cómo es un texto. En vez de comparar con una palabra exacta, describes la forma: «9 números seguidos» para un teléfono. Parece jeroglífico, pero cada signo significa una sola cosa.
Una expresión regular describe un **patrón** de texto. Sirve para comprobar correos, teléfonos, códigos postales...
- Se escribe entre barras y sin comillas: `/^\d{9}$/`.
- `^` inicio, `$` final, `.` cualquier carácter salvo salto de línea.
- `*` cero o más, `+` una o más, `?` cero o una, `{n}` exactamente n, `{n,m}` entre n y m.
- `\d` dígito, `\D` no dígito, `\w` letra, dígito o guion bajo, `\s` espacio; `[abc]` uno de esos y `[^abc]` ninguno.
- También se crean con `new RegExp(...)`, útil cuando el patrón cambia.

# 6
> El navegador convierte la página en una especie de árbol genealógico: cada elemento tiene padre e hijos. A eso se le llama DOM. Sirve para que tu código encuentre una parte de la página y la cambie sin recargarla.
El navegador guarda la página como un árbol de piezas que tu código puede cambiar.
- A ese árbol se le llama **DOM**. Cada pieza (una etiqueta, un texto, un comentario) es un **nodo**, y la primera de todas es `document`.
- Para encontrar una pieza por su nombre único se usa `getElementById()`. Las otras formas, por nombre o por etiqueta, devuelven varias.
- `createElement()` crea una pieza, `appendChild()` la coloca en la página y `removeChild()` la quita.
- La página tiene que haber cargado antes; si no, tu código busca algo que todavía no existe.
- Hay cuatro formas de conectar un clic con su código: en la etiqueta, la tradicional, la del W3C (la recomendada) y la antigua de Microsoft.
## 6.1
> Es el mapa de la página en forma de árbol: la página contiene un cuerpo, el cuerpo contiene párrafos y cada párrafo, su texto. Gracias a ese mapa, JavaScript sabe dónde está cada cosa y puede cambiarla.
El **DOM** (Document Object Model) representa la página como un árbol de objetos relacionados.
- El navegador transforma el HTML en nodos automáticamente.
- Tres partes: **núcleo**, **XML DOM** y **HTML DOM**.
- No es exclusivo de JavaScript: es independiente del lenguaje y también sirve para XML.
- Cada nodo tiene un padre por el que se llega hasta la raíz.
## 6.2
> Cada pieza del árbol se llama nodo. Un nodo puede ser una etiqueta, un texto o un comentario. Aquí ves qué clases hay y cómo pasar de una a otra: del padre al hijo o de un hermano al siguiente.
Hay doce tipos de nodo, pero se usan sobre todo cinco. Todos comparten la interfaz `Node`.
- **Document** (raíz), **Element** (etiqueta), **Attr** (atributo), **Text** (texto) y **Comment** (comentario).
- Element es el único que puede tener atributos.
- `nodeType` devuelve un número: 1 elemento, 2 atributo, 3 texto, 8 comentario, 9 documento.
- Moverse: `parentNode`, `childNodes`, `firstChild`, `lastChild`, `nextSibling`, `previousSibling`.
- `appendChild()` añade al final, `insertBefore()` antes de otro, `replaceChild()` sustituye y `removeChild()` elimina.
## 6.3
> Es buscar un elemento de la página para leerlo o cambiarlo. Lo normal es ponerle un nombre único y pedirlo por él, como llamar a alguien por su nombre: `getElementById("titulo")`.
Puedes llegar a un nodo bajando por el árbol desde la raíz o, más habitual, ir directo a él.
- `getElementById("x")` devuelve **un** nodo; el id debe ser único.
- `getElementsByName()` y `getElementsByTagName()` devuelven una **colección**: se recorre con índices desde 0, pero no tiene `push` ni `pop`.
- `attributes` da los atributos, con `nodeName` y `nodeValue`.
- El texto de un elemento es un nodo hijo: se alcanza con `childNodes`.
- Espera a que la página esté cargada.
## 6.4
> Es lo que hace que la página responda. El código se queda esperando a que ocurra algo y entonces actúa. Sin eventos, la página sería como un folleto: se lee, pero no reacciona.
Sin eventos casi no hay interactividad: el usuario hace algo y la página reacciona.
- JavaScript necesita saber **qué** acción vigilar y **qué** función ejecutar.
- No todos vienen del usuario: `load` salta solo cuando termina la carga.
- Los navegadores no siempre gestionan los eventos igual, así que hay que comprobarlo.
## 6.5
> A lo largo de los años ha habido cuatro formas de conectar un clic con el código que responde. Se estudian porque aún las verás en webs antiguas, aunque hoy se usa sobre todo una: `addEventListener`.
Cuatro maneras de registrar eventos. Fíjate en cómo se añade y se quita cada uno.
- **En línea**: atributo en la etiqueta; desaconsejado por mezclar estructura y código.
- **Tradicional**: `elemento.onclick = funcion`; se elimina con `null`.
- **W3C** (el estándar): `addEventListener()` y `removeEventListener()`; permite elegir captura o burbujeo.
- **Microsoft**: `attachEvent()` y `detachEvent()`; el evento lleva «on» delante, siempre burbujea y no sirve `this`.

# 7
> AJAX es la técnica que permite a una web pedir información nueva sin recargarse. Cuando escribes en un buscador y salen sugerencias al momento, es eso. Sirve para que las webs vayan fluidas, casi como una app.
AJAX pide datos nuevos y cambia un trozo de la página sin recargarla entera.
- `XMLHttpRequest` es el mensajero: va al servidor a por los datos mientras tú sigues usando la página.
- Se usa en orden: lo creas, le dices adónde ir (`open()`), lo envías (`send()`) y lees lo que trae.
- `readyState` es un número del 0 al 4 que dice por dónde va el pedido. El 4 significa «ya ha llegado todo».
- `status` dice si salió bien. **200** es «correcto»; el famoso 404 es «no encontrado».
- Los datos suelen venir en **JSON**, una forma sencilla de escribirlos, como `{"nombre": "Ana"}`.
- jQuery es código ya hecho que permite todo esto en una línea, por ejemplo con `$.get()`.
## 7.1
> No es un programa ni un lenguaje: es una forma de combinar cosas que ya existían para actualizar solo un trozo de la página. Por ejemplo, llegan correos nuevos a tu bandeja sin que recargues.
**AJAX** (JavaScript asíncrono y XML) no es un lenguaje, sino varias tecnologías trabajando juntas.
- XHTML y CSS presentan, el DOM modifica, XML y JSON transportan datos, `XMLHttpRequest` los pide y JavaScript lo une todo.
- Evita recargar la página entera en cada acción.
- Existe como término desde 2005; ejemplos: Gmail y Google Maps.
- Ventajas: estándares abiertos y válido en cualquier plataforma o navegador.
## 7.2
> Asíncrono quiere decir «sin quedarse esperando». Es como pedir en un bar con avisador: haces el pedido, sigues charlando y el aparato vibra cuando está listo. Así la página no se congela mientras llegan los datos.
En una web clásica el usuario pide y espera. Con comunicación asíncrona sigue usando la página mientras llega la respuesta.
- Ciclo clásico: el usuario pide, el servidor procesa y devuelve el resultado.
- El **motor AJAX** se coloca en medio: gestiona las peticiones y habla con el servidor.
- El navegador no se bloquea y no hay que mirar el indicador de carga.
## 7.3
> Es la herramienta de JavaScript que hace de mensajero: va al servidor, pide algo y vuelve con la respuesta. Aquí aprendes las órdenes para enviarlo y para leer lo que trae.
`XMLHttpRequest` es el objeto que hace las peticiones. Hay que saber sus métodos y propiedades.
- `open(método, url, async)` prepara la petición; con `true` es asíncrona.
- `send(datos)` la envía: con GET, `null`; con POST, los datos.
- `abort()` cancela y `setRequestHeader()` añade cabeceras.
- `responseText` da la respuesta como texto y `responseXML` como documento XML.
- `readyState` y `status` informan de la situación; en Internet Explorer antiguo se creaba con `ActiveXObject`.
## 7.4
> Como la respuesta tarda, no puedes usarla nada más pedirla: aún no ha llegado. Aquí se ve cómo saber en qué punto está el pedido y cuándo ya puedes leerlo.
En modo asíncrono el código sigue sin esperar la respuesta. Si lees el resultado justo después de `send()`, todavía estará vacío.
- La solución no es esperar un tiempo fijo, sino vigilar el estado de la petición con `onreadystatechange`.
- Estados de `readyState`: 0 sin iniciar, 1 abierta, 2 enviada, 3 recibiendo, 4 completada.
- Cuando vale 4, comprueba que `status` sea 200.
- Solo entonces usa `responseText` o `responseXML` para cambiar la página.
## 7.5
> Cuando dos ordenadores se mandan datos, tienen que escribirlos de una forma que ambos entiendan. JSON y XML son dos formas de hacerlo. Por ejemplo, `{"nombre": "Ana", "edad": 20}` es JSON.
Pese a su nombre, `XMLHttpRequest` puede intercambiar datos en cualquier formato.
- **XML**: se recibe en `responseXML`, ya como objeto DOM.
- **JSON**: ligero, legible y rápido. Tiene objetos (clave y valor) y arrays, y las claves van entre **comillas dobles**.
- Serializar es convertir un objeto en texto para guardarlo o enviarlo: `JSON.stringify()`; lo contrario es `JSON.parse()`.
- **FormData** envía pares clave-valor, incluidos archivos.
- Con GET los parámetros van en la URL (queryString); con POST, en el cuerpo.
## 7.6
> Una librería es código que ya ha hecho otra persona y que puedes usar en tu web. jQuery, la más conocida de este tema, permite hacer en una línea lo que a mano ocuparía muchas.
Las librerías ahorran código y resuelven las diferencias entre navegadores. La protagonista es **jQuery**.
- Lema: «escribe menos, haz más». Es gratuita y con muchos plugins.
- `$.ajax()` es la función completa: `url`, `type`, `data`, `success`, `error`.
- Atajos: `.load()` mete la respuesta en un elemento, `$.get()` usa GET y `$.post()` usa POST.
- `$.getJSON()` recibe directamente datos JSON.
- Cargarla desde un servidor común (CDN) aprovecha la caché.
