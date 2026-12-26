# 1
> El servidor es el ordenador que guarda la web y prepara cada página cuando alguien la pide. Este tema explica cómo trabaja y con qué lenguajes se programa. Sirve para entender qué pasa «al otro lado» de tu pantalla.
El servidor ejecuta código y te devuelve la página ya preparada.
- Una página **estática** es igual para todos. Una **dinámica** se prepara en cada visita, como tu bandeja de correo.
- PHP, Perl, Python, ASP y JSP son lenguajes para programar la parte del servidor. Cambia cómo se escriben, no para qué sirven.
- HTTP son las reglas para pedir y recibir páginas. `GET` se usa para pedir algo y `POST` para enviar datos, como un formulario.
- CGI fue el primer sistema que permitió a un servidor crear páginas en el momento.
- Un IDE es un programa que lo trae todo para programar: escribir, probar y buscar errores.
## 1.1
> Hay dos lugares donde puede funcionar el código: en el ordenador de quien visita la web o en el que la guarda. En esta asignatura se estudia el segundo, donde se hacen las cosas importantes, como comprobar tu contraseña.
La programación web se divide según dónde se ejecuta el código.
- **Lado servidor**: atiende peticiones y genera páginas dinámicas. PHP, ASP, Perl, Python, JSP, servlets.
- **Lado cliente**: muestra lo que llega del servidor. JavaScript, XML, applets.
- El módulo se centra en el servidor.
## 1.2
> Una página estática es como un cartel: todos ven lo mismo hasta que alguien lo cambia a mano. Una dinámica se prepara en cada visita: en tu red social tú ves tus mensajes y otra persona, los suyos.
La diferencia no está en que haya animaciones, sino en si el contenido cambia según la petición.
- **Estática**: HTML y CSS, barata y rápida de hacer, pero hay que editar los archivos y volver a subirlos.
- **Dinámica**: usa un lenguaje de programación y datos de una base de datos; más compleja y costosa.
- Un **CMS** es el panel desde el que se administra el contenido sin tocar el código.
- Una animación no convierte una página en dinámica.
## 1.3
> Una web se hace con varios lenguajes, cada uno con su trabajo: uno pone el contenido, otro los colores, otro el movimiento. Aquí se repasa cuál hace qué, como los oficios de una obra.
En una web conviven lenguajes con papeles distintos. Lo importante es saber para qué sirve cada uno.
- **HTML**: contenido y estructura (HTML5). **CSS**: diseño (CSS3).
- **JavaScript**: interacción; es interpretado.
- **Applets**: pequeños programas Java en el navegador. **Flash**: animación con ActionScript.
- **XML** y **JSON**: intercambio de datos entre aplicaciones; JSON es más sencillo de analizar.
! Applets y Flash ya no funcionan en los navegadores actuales, pero siguen en el temario.
## 1.4
> Es lo que pasa al escribir una dirección y pulsar Intro: tu navegador busca el ordenador correcto, le manda una petición y recibe una respuesta. HTTP son las reglas de esa conversación, para que los dos se entiendan.
Todo empieza con una dirección. El navegador la interpreta, abre una conexión TCP/IP y envía un mensaje HTTP; el servidor responde.
- Partes de una URI: **esquema** (http), **autoridad** (dominio), **ruta**, **consulta** (tras `?`, pares clave=valor) y **fragmento** (tras `#`).
- Desde HTTP/1.1 las conexiones se mantienen abiertas (**keep-alive**).
- `GET` recoge, `HEAD` pide solo información, `POST` envía, `PUT` reemplaza, `PATCH` modifica una parte, `DELETE` borra.
- `CONNECT` crea un túnel, `OPTIONS` dice qué se admite y `TRACE` hace una prueba de ida y vuelta.
## 1.5
> Son los lenguajes con los que se puede programar la parte del servidor: PHP, Python, Java y otros. Todos sirven para lo mismo, preparar páginas. Cambia cómo se escriben y qué programas necesitan para funcionar.
Cada tecnología de servidor tiene su extensión, su forma de ejecutarse y su entorno. Es materia típica de test.
- **PHP** (`.php`): interpretado, se incrusta en el HTML con `<?php ... ?>`.
- **Perl** (`.pl`): interpretado, ligado a los programas CGI.
- **Python** (`.py`): alto nivel, orientado a objetos y con frameworks.
- **ASP** (`.asp`): de Microsoft, con .NET y C#.
- **JSP** (`.jsp`): Java, **compilado**, necesita un motor basado en servlets. Un **servlet** es un programa Java que atiende peticiones HTTP y devuelve HTML.
## 1.6
> Fue el primer sistema para que un servidor pudiera ejecutar un programa y responder con una página hecha en el momento. Gracias a él aparecieron los primeros contadores de visitas y buscadores.
**CGI** fue el primer puente entre la petición del cliente y un programa del servidor que genera el HTML.
- Recorrido: el cliente envía parámetros, el módulo CGI los procesa, consulta los datos y devuelve HTML.
- Objetivo: facilitar la interacción y ofrecer contenido dinámico.
- Límites: seguridad, poca escalabilidad y **sin estado** (cada petición es independiente).
- Tipos: contador, buscador, correo, colaboración, estadísticas y administración.
## 1.7
> Son los programas que usas para escribir código. Los sencillos son como un bloc de notas con colores; los completos traen también herramientas para probar y buscar errores.
Las herramientas de programación hacen el código más legible y reducen errores.
- Aportan coloreado, autocompletado, tabulación, plugins y emparejado de llaves.
- **Editor de texto plano**: ligero, como Sublime Text.
- **IDE**: entorno completo, como Eclipse, NetBeans o Visual Studio.
- Se elige por la licencia (libre o privada) y por lo bien que se integra con el lenguaje.

# 2
> Explica cómo se mezcla código con la página y qué ocurre con él. Lo importante: el código se queda en el servidor y a ti solo te llega la página terminada, como en un restaurante recibes el plato, no la receta.
Cómo se mezcla el código del servidor con la página.
- El código se queda en el servidor. A tu navegador solo llega la página terminada, en HTML.
- Unas marcas avisan de dónde hay código: `<?php ?>` en PHP y `<% %>` en ASP y JSP.
- PHP se lee y ejecuta en cada visita. JSP se traduce antes a un lenguaje que la máquina entiende mejor: a eso se le llama compilar.
- En PHP no dices qué tipo de dato guardas: lo decide él según lo que metas.
- Una variable **local** solo existe dentro de su función. Fuera, es como si no existiera.
## 2.1
> Tu navegador no entiende PHP. Por eso el servidor lee el código, hace lo que pone y te manda una página normal. Por ejemplo, el código dice «escribe la fecha de hoy» y tú recibes ya la fecha escrita.
El navegador no entiende PHP ni Java. El servidor interpreta el código y va generando HTML.
- 1: el usuario provoca un evento y el navegador pide por HTTP.
- 2: el servidor ejecuta los scripts y genera el HTML.
- 3: el HTML completo vuelve al navegador, que lo muestra.
- **Roundtrip**: ida y vuelta al servidor provocada por un evento que modifica la web.
- Muchas peticiones sobrecargan el servidor; **AJAX** reduce ese problema.
## 2.2
> Una página de servidor nace, trabaja y desaparece en cada visita. El ciclo de vida son esos pasos: se prepara, ejecuta el código, se envía y se borra de la memoria. Sirve para saber en qué momento ocurre cada cosa.
El **ciclo de vida** es lo que ocurre desde que se pide una página hasta que se entrega.
- Pasos generales: inicialización, instanciar controles, mantener el estado, ejecutar eventos y enviar la página.
- **PHP**, dos etapas: inicio y cierre del motor, y ciclo de peticiones.
- **ASP/ASP.NET**: mismos principios con sus propios métodos.
- **JSP**, tres fases: **traducción** a servlet, **compilación** y **ejecución**. No es interpretado.
## 2.3
> Son las marcas que avisan de «aquí empieza el código» y «aquí termina». Sin ellas, el servidor no distinguiría el código del texto normal. En PHP son `<?php` y `?>`.
Las etiquetas marcan dónde empieza y acaba el código que debe procesar el servidor.
- PHP: `<?php` abre y `?>` cierra.
- ASP.NET y JSP: `<%` y `%>`.
- En JSP hay **directivas** (instrucciones para procesar la página), **scripting** (código Java), **comentarios** y **acciones** (por ejemplo, redirigir).
- `<script>` también inserta código, indicando el lenguaje.
## 2.4
> El tipo dice qué clase de dato tienes: un número entero, uno con decimales, un texto. Sirve para que el ordenador sepa qué puede hacer con él: dos números se multiplican; dos nombres, no.
El tipo de dato indica cómo interpretar un valor y qué operaciones admite.
- Principales: `char`, `int`, `float`; también booleano, `string` y puntero.
- PHP convierte tipos automáticamente; `settype()` cambia el tipo de forma permanente.
- C# y Java tienen conversiones **implícitas** y **explícitas**.
- La **sintaxis** son las reglas del lenguaje. En uno compilado, incumplirlas impide compilar.
- Línea y sentencia no son lo mismo: la sentencia acaba en `;` y puede ocupar varias líneas.
## 2.5
> Una variable es una caja con nombre donde guardas un dato. El ámbito es dónde puedes usarla: algunas solo valen dentro de una parte del programa, como una llave que solo abre una habitación.
Una variable es un espacio de memoria con nombre. Lo que más se pregunta es dónde se puede usar: su **ámbito**.
- **Constante**: no cambia. Se crea con `define()`, distingue mayúsculas y se escribe en mayúsculas por costumbre.
- **Local**: solo dentro de su función. **Global**: en todo el programa.
- **Estática local**: visible solo en su función, pero dura todo el programa.
- Para usar una global dentro de una función: `global $var;` o `$GLOBALS['var']`. Para sacar un valor local: `return`.
- ASP.NET es de tipado fuerte; PHP es flexible.

# 3
> Es la programación básica en el servidor: decidir, repetir, agrupar código y recoger lo que envía la gente. Con esto ya puedes hacer, por ejemplo, una página que reciba un formulario y responda.
La programación básica: decidir, repetir y recoger datos.
- `if/else` decide entre dos caminos. `switch` elige entre muchos valores, como los días de la semana.
- `for` repite un número fijo de veces, `while` repite mientras se cumpla algo y `foreach` pasa por cada elemento de una lista.
- Una función es una tarea con nombre que escribes una vez y usas muchas.
- Con `GET` los datos se ven en la dirección de la página; con `POST` van dentro del envío y no se ven ahí.
- Los datos se revisan en el navegador (rápido) **y** en el servidor (seguro), porque la primera revisión se puede saltar.
## 3.1
> Sirve para que el programa elija un camino. «Si la contraseña es correcta, entra; si no, muestra un error». Eso es un `if`. Cuando hay muchas opciones, como los días de la semana, se usa `switch`.
Las estructuras condicionales deciden qué parte del código se ejecuta según lo que elige el usuario.
- `if / else`: la condición se cumple o no se cumple.
- `switch / case`: elegir entre varios valores posibles; deja el código más limpio que muchos `if` seguidos.
- Se evalúan condiciones booleanas.
- La sintaxis es casi igual en PHP, Java, JavaScript y ASP.NET.
## 3.2
> Un bucle repite una tarea sin que la escribas muchas veces. Por ejemplo, para mostrar 50 productos escribes una vez cómo se muestra uno y dices «haz esto con todos».
Los bucles repiten un bloque sin tener que escribirlo varias veces.
- **Condicionales**: `while` y `do-while`, mientras se cumpla una condición.
- **Iterativos**: `for`, cuando se conoce el número de vueltas.
- **De recorrido**: `foreach` o `for`, para pasar por los elementos de un array o colección.
- `do-while` se ejecuta como mínimo una vez.
## 3.3
> Un dato simple es uno solo, como una edad. Uno compuesto junta varios, como una ficha con nombre, edad y correo, o una lista de productos. Sirve para manejar junta la información que va junta.
Un dato compuesto reúne varios datos básicos en una sola estructura.
- Ejemplos: **arrays**, enumeraciones, colecciones y los registros que devuelve una consulta SQL.
- Permiten mostrar listas de tamaño variable, como un catálogo.
- **Mapeo de datos**: cada registro de la base de datos se representa como un objeto de una clase.
- Para guardar objetos en la base de datos se **serializan**.
## 3.4
> Una función es un trozo de código con nombre que hace una tarea. En vez de escribir diez veces cómo se calcula el IVA, lo escribes una y lo llamas cuando lo necesites.
Una función encapsula una tarea concreta para poder llamarla desde varios sitios.
- PHP: `function nombre($parametro) { ... return $valor; }`.
- Los parámetros se pasan por valor, **por referencia** (`&$x`, cambia el original) o con un valor **predeterminado**.
- PHP trae muchas hechas, como `phpinfo()` o `mysqli_connect()`.
- En ASP.NET y JSP se indica primero el **tipo de retorno**, luego el nombre y los argumentos.
- `void` significa que no devuelve nada.
## 3.5
> Son las dos formas de enviar datos a una web. Con GET van a la vista en la dirección, como una postal; así funcionan los buscadores. Con POST van dentro del envío, como una carta en un sobre; se usa para contraseñas.
Los datos del navegador llegan al servidor sobre todo con dos métodos HTTP.
- **GET**: pide información; las variables viajan visibles en la **URL**.
- **POST**: envía información; los datos van en el **cuerpo** de la petición.
- POST oculta los datos, pero no es seguro por sí solo: también sufre ataques como la **inyección SQL**.
- Partes de una URL según el libro: protocolo, dominio, directorio y fichero.
- En PHP se leen con `$_GET` y `$_POST`.
## 3.6
> Es cómo llegan al servidor las casillas que rellenas en una web y cómo se comprueban. Se revisan dos veces: en tu navegador, para avisarte rápido, y en el servidor, porque lo primero se puede saltar.
Un formulario reúne muchos datos en una sola petición. El método de envío se indica en la etiqueta `form`.
- Usos: autenticarse, registrar datos o filtrar una consulta (cada campo es un criterio SQL).
- Validación en **cliente**: tipos de `input` de HTML5 y JavaScript con expresiones regulares.
- Validación en **servidor**: comprobar los datos antes de tocar la base de datos.
- Las **restricciones de la base de datos** son la última barrera para la integridad.
## 3.7
> Los comentarios son notas dentro del código que el ordenador ignora. Sirven para explicar qué hace cada parte a quien lo lea después, que muchas veces serás tú.
Los comentarios documentan el código para quien lo mantenga después, incluido tú.
- En PHP: `//` y `#` para una línea, `/* ... */` para varias.
- `TODO` marca algo pendiente de hacer.
- Son la base de la documentación y del trabajo en equipo.
- Deben ser claros, concretos y breves.

# 4
> La web no te recuerda por sí sola: cada clic es como si llegaras por primera vez. Este tema explica cómo consigue recordarte, cómo comprueba que eres tú y cómo decide qué puedes hacer.
Cómo te recuerda una web y cómo sabe quién eres.
- La web olvida todo entre un clic y otro. Para recordarte usa **sesiones** y **cookies**.
- La sesión guarda tus datos en el servidor. La cookie es una notita guardada en tu navegador.
- En PHP, `session_start()` empieza la sesión y `$_SESSION` guarda cosas en ella; `setcookie()` crea una cookie y `$_COOKIE` la lee.
- **Autenticar** es comprobar quién eres, con tu contraseña. El **rol** dice qué puedes hacer: alumno, profesor, administrador.
- Para probar un programa hay dos formas: **caja blanca**, mirando el código por dentro, y **caja negra**, mirando solo si el resultado es correcto.
## 4.1
> Una sesión es la memoria que la web tiene de ti mientras la visitas. Es como la pulsera de un hotel: la enseñas y ya saben quién eres. Sin ella tendrías que poner la contraseña en cada página.
Las **sesiones** conservan los datos del usuario mientras navega, sin pedirle que se identifique en cada página.
- Se mantienen por la **URL** (con un identificador, el SID) o por **cookies**.
- El SID es un número aleatorio que genera el servidor.
- No se crean solas: en PHP se llama a `session_start()` al principio del código.
- `$_SESSION['nombre']` guarda un dato, `unset()` lo elimina y `session_destroy()` cierra la sesión.
## 4.2
> Una cookie es una notita que la web deja guardada en tu navegador. La próxima vez la lee y te reconoce. Sirve para recordar tu idioma o tu usuario, y también para mostrarte publicidad.
Una cookie es un pequeño archivo que el navegador guarda con datos del usuario.
- `setcookie()` la crea: nombre, valor, tiempo de vida, ruta, dominio y seguro.
- `$_COOKIE['nombre']` la lee. Para cambiarla se vuelve a guardar con otro valor.
- Se usan también para conocer intereses y mostrar publicidad; la ley obliga a **avisar** al usuario.
- Cuidado con guardar datos sensibles.
! El libro la elimina con `unset()`. Eso solo la quita del script; para borrarla del navegador hay que enviarla con una fecha pasada.
## 4.3
> Trata de quién puede entrar y qué puede hacer cada uno. En un instituto, el alumno ve sus notas y el profesor las cambia. En una web se hace igual: se reparten permisos por grupos de usuarios.
La seguridad empieza por saber qué usuario entra y a qué recursos tiene permiso.
- Los usuarios se agrupan en **perfiles o roles** con permisos.
- La **ACL** (lista de control de acceso) recoge esos permisos de forma jerárquica.
- La ACL puede actuar entre el cliente y la base de datos.
- Las cookies no leen los datos de tu equipo ni instalan programas.
## 4.4
> Autenticar es comprobar que eres quien dices ser, normalmente con usuario y contraseña. También explica el botón «Entrar con Google», que sirve para no tener que crear una cuenta nueva en cada web.
Autenticar es comprobar la identidad, normalmente con un formulario de usuario y contraseña.
- Problema: recordar una cuenta distinta para cada web.
- **OpenID** y **OAuth** permiten entrar con una plataforma ya verificada, como Google o Facebook.
- La plataforma externa verifica y se usan **tokens** de acceso.
- Inconveniente: dependes de que ese servicio externo funcione y sea fiable.
## 4.5
> Es partir de una web que ya existe y ajustarla a lo que se necesita ahora. Antes de darla por buena, hay que revisar que trate bien los datos personales y que sea segura.
Una web necesita adaptarse continuamente, y muchas nuevas parten de otras que ya existen.
- Hay normas obligatorias que conviene revisar al terminar el desarrollo.
- Revisa autenticación, **privacidad** de los datos y envío por canales cifrados.
- Estudiar webs con la misma función ayuda a diseñar la tuya.
## 4.6
> Probar es usar el programa a propósito para ver si falla. Depurar es investigar por qué falla, siguiendo el código paso a paso, como un detective. Sirve para encontrar los errores antes que tus usuarios.
Probar es comparar el resultado obtenido con el esperado. Depurar es seguir la ejecución para encontrar la causa del fallo.
- **Caja blanca**: valida la parte lógica del código.
- **Caja negra**: valida interfaces o servicios, sin mirar el interior.
- **Pruebas unitarias**: comprueban una parte concreta de forma aislada; muy útiles en proyectos largos.
- La **depuración** muestra en tiempo real las variables y el flujo, y necesita un IDE como Eclipse o Visual Studio.

# 5
> Trata de cómo ordenar una aplicación por partes. En un restaurante hay sala, cocina y almacén: si cambias la decoración, la cocina sigue igual. En una web se separan la pantalla, las reglas y los datos.
Cómo ordenar una aplicación en partes para poder cambiarla sin romperla.
- Se divide en tres capas: **presentación** (lo que ves), **negocio** (las reglas, lo que decide) y **datos** (lo que se guarda).
- **MVC** es una forma de hacerlo: el Modelo son los datos, la Vista es la pantalla y el Controlador los coordina.
- Los controles de servidor son piezas de pantalla ya hechas, como un calendario.
- AJAX cambia un trozo de la página sin recargarla entera.
- `.htaccess` es un archivo que decide quién entra en una carpeta. `robots.txt` dice a los buscadores qué pueden mirar.
## 5.1
> Es dividir la aplicación en tres partes: lo que ves, lo que decide y lo que guarda. Sirve para poder cambiar una sin romper las otras, y para que varias personas trabajen a la vez.
Dividir la aplicación en capas hace que cada cambio afecte solo a su parte.
- **Presentación**: lo que el usuario ve y toca. Habla con la capa de negocio.
- **Negocio**: procesa las peticiones y aplica las reglas. Habla con las otras dos.
- **Datos**: accede a la base de datos y devuelve la información.
- El patrón **Modelo-Vista-Controlador** se apoya en esta separación de responsabilidades.
## 5.2
> Son piezas de pantalla ya hechas, como un calendario o una tabla, que el servidor coloca en la página. Sirven para no tener que construirlas desde cero.
Son componentes web ya hechos (cuadrículas, calendarios, menús) que el servidor procesa y convierte en HTML.
- Simplifican el trabajo: generan un modelo de objetos (DOM).
- **Detectan el navegador** y se adaptan a él.
- Permiten plantillas de diseño y controlan **cuándo** se envían los datos.
- Pueden guardar en caché datos de un formulario antes de enviarlos.
- ASP.NET los documenta muy bien; PHP ofrece funciones para conexiones, variables y permisos.
## 5.3
> Son las formas de crear pantallas que cambian según quién las pide. También se decide quién hace el trabajo: el servidor o tu navegador. Repartirlo bien hace que la web vaya más rápida.
Una web dinámica adapta el contenido a cada petición. Hay que decidir cuánto trabajo hace el cliente y cuánto el servidor.
- Navegador como cliente: ligero, habitual y fácil de implantar; el servidor carga con más trabajo.
- Un cliente que procesa más alivia al servidor, pero es más complejo.
- **JavaServer Faces** y los controles de ASP.NET buscan el equilibrio.
- En cliente: JavaScript, jQuery y CSS. **AJAX** hace peticiones asíncronas y actualiza solo una zona.
## 5.4
> Son los ajustes para que la web funcione bien en internet: que tenga un nombre fácil, que no se pueda entrar en carpetas privadas, que cargue rápido y que los buscadores sepan qué pueden mirar.
Antes de publicar hay que configurar dominio, accesos, caché y relación con los buscadores.
- El **dominio** es el nombre que el **DNS** traduce a la IP del servidor.
- **`.htaccess`**: restringe directorios y controla la caché.
- La **caché** guarda documentos ya pedidos: carga más rápida y menos trabajo para el servidor.
- **`robots.txt`**: en la raíz, indica a los buscadores qué pueden rastrear.
- Conviene probar que todos los servicios son accesibles.
## 5.5
> Repite la idea del 4.6: antes de dar algo por terminado hay que probarlo y, si falla, buscar la causa paso a paso. Aquí se aplica a las pantallas que genera el servidor.
Un recordatorio de lo visto en el 4.6: probar y depurar acompaña a todo el desarrollo.
- Las pruebas comprueban que el código hace lo esperado y detectan errores a tiempo.
- La depuración sigue el programa paso a paso.
- Repasa en el 4.6 caja blanca, caja negra y pruebas unitarias.

# 6
> Una base de datos es como un armario de fichas muy ordenado donde la web guarda usuarios, productos o mensajes. Este tema enseña a abrirlo, buscar, añadir y cambiar fichas sin estropear nada.
Cómo pide y guarda información una web en una base de datos.
- Los pasos son siempre los mismos: conectar, preparar la orden, ejecutarla, leer el resultado y cerrar.
- Para conectar hacen falta cuatro cosas: en qué ordenador está (**host**), **usuario**, **contraseña** y qué **base de datos** quieres.
- SQL es el idioma para hablar con ella: `SELECT` busca, `INSERT` añade, `UPDATE` cambia y `DELETE` borra.
- A cada usuario se le dan solo los permisos que necesita. Así, si alguien roba su cuenta, hace menos daño.
- Una **transacción** es un grupo de pasos que se hacen todos o ninguno, como en una transferencia de dinero.
## 6.1
> Son las herramientas que hacen de puente entre tu programa y el armario de datos. Unas guardan los datos, otras te dan órdenes ya hechas para pedirlos y otras traducen las fichas al lenguaje de tu programa.
Hay varias tecnologías para que la aplicación llegue a los datos, y la elección influye mucho en el rendimiento.
- **DBMS** (gestor de base de datos): MySQL, Oracle, SQL Server.
- **API**: funciones para acceder a los servicios.
- **ORM** (mapeo objeto-relacional): relaciona cada **clase** con una **tabla**. Ejemplos: Hibernate, Java Persistence, Doctrine.
- Pasos: comunicarse con el gestor, preparar el SQL, ejecutarlo y recorrer los registros.
## 6.2
> Antes de pedir datos hay que «llamar» a la base de datos y presentarse: dónde está, quién eres, tu contraseña y qué base quieres usar. Es como abrir la puerta del archivo antes de buscar una ficha.
La conexión es el canal entre la aplicación y el servidor de base de datos. Sin ella no se ejecuta ninguna sentencia.
- **Host**: equipo donde está el gestor; en local, `localhost`.
- **Usuario** y **contraseña**: con permiso de acceso. Por defecto suele ser `root`.
- **Base de datos**: nombre del esquema.
- Se abre, se usa y se cierra. En PHP, por ejemplo, con `mysqli_connect()`.
## 6.3
> SQL es el idioma con el que se habla con una base de datos. Se parece al inglés: `SELECT nombre FROM alumnos` significa «dame el nombre de los alumnos». Sirve para buscar, añadir, cambiar y borrar.
SQL es el lenguaje estándar para hablar con la base de datos. Se divide según lo que hace cada comando.
- **DDL** define estructuras, **DML** maneja los datos y **DCL** gestiona permisos.
- `SELECT` consulta, `INSERT` añade, `UPDATE` modifica y `DELETE` elimina.
- `UPDATE` y `DELETE` sin `WHERE` afectan a **toda** la tabla.
- La sentencia se guarda en una variable (preparar) y después se ejecuta.
## 6.4
> Normalmente no quieres todos los datos, sino algo concreto: «los 10 productos más baratos». Aquí ves cómo ordenar, contar, agrupar y pedir solo unos pocos, que es lo que hay detrás de cualquier filtro de una tienda.
Obtener datos no basta: SQL también los agrupa, ordena, cuenta y limita antes de mostrarlos.
- `GROUP BY` agrupa por un criterio; `DISTINCT` quita duplicados.
- `ORDER BY` ordena: `ASC` ascendente, `DESC` descendente.
- `COUNT` cuenta filas; `MAX` y `MIN` dan el mayor y el menor.
- `LIMIT` acota el número de registros; es la base de la **paginación**.
## 6.5
> Si una web deja que la gente escriba en la base de datos, hay que controlar quién y qué. Es como dar llaves: a cada uno, solo la del cajón que necesita. Así, si alguien hace trampa, el daño es pequeño.
Permitir que una web escriba en la base de datos exige controlar quién puede hacerlo.
- Los **roles** definen quién lee, quién escribe o ambas cosas.
- **Administradores** gestionan el contenido; los **usuarios** añaden registros de forma controlada con formularios.
- Crea usuarios con los permisos justos y no uses el administrador para todo: limita daños como la inyección SQL.
- `GRANT` concede permisos, `REVOKE` los quita y `FLUSH PRIVILEGES` los refresca en MySQL.
- La escritura tiene dos etapas: el formulario envía y el servidor valida y ejecuta el SQL.
## 6.6
> Una transacción es un grupo de pasos que va junto: o se hacen todos o ninguno. En un pago hay que quitar dinero de una cuenta y ponerlo en otra. Si se corta a la mitad, se deshace todo y nadie pierde dinero.
Una transacción agrupa operaciones que deben salir bien **todas** o ninguna.
- Ejemplo: en una transferencia, restar de una cuenta y sumar en la otra.
- `BEGIN TRAN` empieza, `COMMIT TRAN` confirma y guarda, `ROLLBACK TRAN` deshace.
- Propiedades: **atomicidad, consistencia, aislamiento y durabilidad**.
- Si falla la conexión, los datos vuelven al estado inicial.
! El libro escribe el principio como «ACAD»; lo verás casi siempre por sus siglas en inglés, **ACID**.
## 6.7
> Es comprobar que lo que lee y guarda datos lo hace bien. Se prueba parte por parte, para saber exactamente dónde está el fallo en lugar de buscarlo por todo el programa.
Las pruebas se hacen de forma periódica para encontrar errores cuanto antes.
- Divide el código en funcionalidades independientes para aislar los fallos.
- Las **pruebas unitarias** ejecutan solo una parte, por ejemplo un `UPDATE` dentro de una transacción.
- La **depuración** sigue la ejecución, las variables y los recursos en tiempo real.
- Hace falta un IDE compatible con el lenguaje.

# 7
> Un servicio web es una ventanilla donde un programa pide algo a otro programa. Cuando una app muestra el tiempo, se lo ha pedido a un servicio de meteorología. Sirve para que programas distintos compartan información.
Un servicio web deja que un programa pida información a otro.
- Da igual en qué lenguaje esté hecho cada programa, porque se comunican con las mismas reglas de la web (HTTP).
- **SOAP** es una forma de pedir estricta y segura, con mensajes largos. Se usa en bancos.
- **REST** es más sencilla y rápida, y por eso la más usada. Aprovecha las órdenes de la web: `GET` pide, `POST` crea, `PUT` cambia y `DELETE` borra.
- **WSDL** es el manual del servicio: qué puedes pedirle. **UDDI** es la guía donde se busca qué servicios existen.
- Al probarlo importa cuánto tarda en contestar y si aguanta a muchos a la vez.
## 7.1
> Es un programa que no está hecho para personas, sino para que otros programas le pregunten. Da igual en qué lenguaje esté hecho cada uno, porque han acordado una forma común de hablar.
Un servicio web es un conjunto de protocolos y estándares para que las aplicaciones intercambien datos.
- Debe ser **accesible**, **describirse** a sí mismo y estar bien **localizado**.
- Nace de la necesidad de comunicar aplicaciones con lenguajes y plataformas distintos.
- Centraliza el acceso a un recurso para todas ellas.
- OASIS es responsable de su arquitectura y reglamentación.
## 7.2
> Aquí se explica por qué merece la pena usarlos: aprovechas algo que ya funciona, sirve para cualquier programa y, si se mejora, mejora para todos los que lo usan. Es como enchufar algo a la luz en vez de fabricar electricidad.
Su gran ventaja es que cualquier aplicación puede usarlos, esté hecha como esté.
- Independencia de **plataforma y lenguaje**.
- Al usar **HTTP**, los cortafuegos casi siempre los dejan pasar.
- Bajo coste de computación: descargan al servidor.
- Se desarrolla más rápido y las actualizaciones no afectan a los clientes.
- Atienden muchos usuarios a la vez.
## 7.3
> Un protocolo son las reglas de una conversación. SOAP y REST son dos formas de pedir cosas a otro programa. SOAP es como un trámite con formulario oficial; REST, como una pregunta rápida. Por eso REST se usa más.
Los servicios web usan protocolos estandarizados. Los dos importantes son **SOAP** y **REST**.
- **SOAP**: mensajes en XML con el método y sus argumentos. Más complejo, con seguridad alta: banca y telecomunicaciones.
- **REST**: sobre HTTP, **no guarda estado**, así que cada petición lleva todo lo necesario. Aprovecha la caché y responde en XML o JSON.
- REST es más simple y escalable; por eso es el más usado.
- Otros: **FTP** (archivos), **SMTP** (correo), **UDDI** (directorio de servicios).
## 7.4
> Son los pasos para montar tu propia ventanilla: preparar los datos, escribir el programa que contesta y comprobar que contesta bien.
Crear un servicio web sigue unos pasos parecidos en todos los lenguajes.
- 1: configurar la base de datos.
- 2: crear el servicio, con archivos de **configuración**, **conexión**, **petición** (consultas SQL) y **resultados**.
- 3: comprobar que la respuesta es correcta.
- El **espacio de nombres** del servicio debe ser único.
- ASP.NET, PHP y Java tienen herramientas que automatizan gran parte.
## 7.5
> WSDL es el manual de instrucciones de un servicio web. Dice qué puedes pedirle, qué datos tienes que darle y qué te va a devolver. Lo leen los programas para saber cómo usarlo.
**WSDL** es el documento XML que explica cómo comunicarse con un servicio.
- Describe el formato de los mensajes, el nombre del método, los **parámetros** con su tipo y el **valor de retorno**.
- Comunicación **bidireccional**: se espera respuesta.
- **Unidireccional**: el cliente no recibe nada, ni siquiera errores.
- Puede incluir la dirección del servicio (URL o correo).
## 7.6
> La interfaz es la parte visible de la ventanilla: qué se puede pedir y cómo. Aquí se ve además cómo comprobar que responde rápido y que aguanta a muchos pidiendo a la vez.
La interfaz define qué ofrece el servicio y cómo pedirlo. Está bien hecha si el cliente sabe de antemano cómo y dónde acceder.
- Suele escribirse en XML; IDE como Eclipse ayudan con herramientas WSDL.
- Pasa las peticiones a la **lógica de negocio**.
- En las pruebas son clave el **tiempo de respuesta**, la disponibilidad y las peticiones simultáneas.
- También se revisan la navegación, las áreas de contenido e interacción y la experiencia del usuario.

# 8
> Junta todo lo anterior: páginas que responden a lo que haces, usando a la vez tu navegador y el servidor. También cuenta los pasos para crear una web desde la idea hasta publicarla.
Cómo trabajan juntos tu navegador y el servidor, y cómo se crea una web completa.
- Tú haces algo, por ejemplo pulsar un botón; el servidor ejecuta su código y te devuelve la página cambiada.
- Cada lenguaje necesita su programa: ASP usa IIS, que es de Windows; PHP funciona en casi cualquier sistema; JSP necesita Tomcat, que ejecuta Java.
- XAMPP y WAMP convierten tu ordenador en un servidor de prueba, para practicar sin publicar nada.
- **Front-end** es la parte que ves. **Back-end** es la que trabaja por detrás.
- Las seis fases: decidir qué hace falta, dibujar las pantallas, preparar los datos, programar, publicar y probar.
## 8.1
> Explica cómo se reparten el trabajo tu navegador y el servidor. Tú pulsas «comprar» (navegador), el servidor comprueba que quedan unidades y te devuelve la página con el pedido hecho.
La aplicación está en un servidor con una IP. El cliente la abre desde el navegador y ahí empieza el intercambio.
- **Código de cliente**: lo que se ve y lo que el usuario introduce.
- **Código de servidor**: los scripts que se ejecutan al recibir una petición.
- También hay scripts **programados**, que se lanzan solos y suelen ser pesados o de administración.
- Tu propio ordenador puede hacer de servidor para uso personal.
## 8.2
> Cada lenguaje de servidor necesita ciertos programas instalados para funcionar, igual que un juego pide una consola concreta. Aquí ves qué necesita cada uno y qué instalar en tu ordenador para practicar.
La tecnología que elijas determina los requisitos para ejecutar la aplicación.
- **ASP**: Windows e IIS. **ASP.NET**: además, el framework .NET.
- **PHP**: cualquier sistema con el módulo de PHP; lo habitual es Linux y Apache.
- **JSP**: cualquier sistema, con un servidor como Tomcat y el kit de Java.
- Servidor local para pruebas: XAMPP, WAMP, EasyPHP.
- Librerías: jQuery, ReactJS, PolymerJS y **Bootstrap** (diseño adaptable).
## 8.3
> Una página interactiva es la que responde a lo que haces: comentas, votas, llenas un carrito. Aquí se explica qué ocurre por detrás para que la página cambie según lo que pides.
Una página interactiva cambia su aspecto y comportamiento según lo que pide el usuario.
- El navegador pide, el servidor ejecuta el código y devuelve una página nueva.
- Se parte de HTML y se combina con PHP, JavaScript, ASP o Perl.
- **Web colaborativa**: el usuario aporta contenido, como comentarios o carritos.
- Las **cookies** identifican al navegador y permiten recordar el nombre, el idioma o el carrito.
## 8.4
> Es el recorrido de lo que escribes en una web: rellenas las casillas, pulsas enviar, el servidor lo revisa y lo guarda. Así funcionan un registro o la pantalla de entrar con tu cuenta.
Los formularios son la forma habitual de recoger datos del usuario y enviarlos al servidor.
- El envío se lanza con un evento, normalmente un botón.
- Primero se **valida** y después se guarda en la base de datos.
- Ejemplo: en un acceso, el servidor busca usuario y contraseña y, si coinciden, redirige.
- Se pueden programar en HTML, PHP, Perl, Java o .NET.
## 8.5
> En muchas webs la página no existe hasta que la pides: se monta en ese momento con los datos que hay. Por eso una tienda muestra siempre los precios y productos actuales.
En una web dinámica el contenido no está fijado: se compone al recibir la petición.
- Una parte de la página ya está hecha; el resto se obtiene de distintas fuentes.
- El **intérprete** del lenguaje, instalado en el servidor, convierte la petición en la información que corresponde.
- Ejemplos: carritos de compra, noticias, blogs y foros.
## 8.6
> Son los pasos para hacer una web completa, en orden: decidir qué hace falta, dibujar las pantallas, preparar los datos, programar, publicar y probar. Como construir una casa: primero los planos.
Crear una aplicación web completa sigue unas fases ordenadas.
- 1 identificar el alojamiento y los lenguajes; 2 diseñar la **interfaz**; 3 crear la **base de datos**.
- 4 desarrollar el código (**lógica de negocio**); 5 publicar; 6 probar y mantener.
- A diferencia de otro software, la interfaz suele hacerse antes que la lógica.
- **Front-end**: diseño e interfaces. **Back-end**: lógica y datos en el servidor.

# 9
> Trata de webs que se comportan como una app del móvil y de cómo aprovechar cosas que otros ya han hecho. Sirve para llegar a más gente con menos trabajo.
Webs que se comportan como apps y cómo aprovechar lo que ya existe.
- Una app **híbrida** se hace con tecnología web, pero puede usar la cámara o la ubicación del móvil.
- Se hace una vez y vale para Android y iPhone. Es más barata, aunque algo más lenta que una hecha para cada uno.
- Para reutilizar código hay que tenerlo ordenado: en funciones y con comentarios que lo expliquen.
- Una librería es código de otra persona que puedes usar en tu programa.
- **UDDI** es una guía para encontrar servicios web. Una **API** es la lista de cosas que un programa te deja pedirle.
## 9.1
> Una aplicación híbrida está hecha como una web, pero se instala y puede usar la cámara o la ubicación. La haces una vez y sirve para Android y iPhone, en lugar de hacer dos distintas.
Una aplicación híbrida une la versatilidad web con la integración en el dispositivo. Con un solo desarrollo llegas a todos.
- Usa HTML5 y accede a cámara, GPS o contactos.
- Ventaja: **menor coste** que una app nativa por sistema. Inconveniente: **rendimiento**, porque no gestiona los recursos internos.
- Para reutilizar: constantes en un mismo fichero, funciones, comentarios y librerías externas.
- Reutilizar da un código más limpio y escalable.
## 9.2
> Es una especie de guía de páginas amarillas de servicios web. Quien ofrece un servicio lo apunta ahí y quien lo necesita lo busca y ve cómo conectarse.
**UDDI** es un catálogo donde se publican servicios web y donde los clientes los encuentran.
- Etapas: publicar en el directorio, descubrir el servicio y conocer su URL.
- Los servicios se comunican con mensajes XML sobre HTTP.
- Si la descripción publicada no coincide con el servicio, no hay comunicación.
- Conexión por **HTTP** (GET y POST, la más común) o por **SOAP** (XML, añade seguridad y complejidad).
## 9.3
> La idea era tener un único sitio donde encontrar todos los servicios web. En la práctica casi no se usa: cada empresa explica los suyos en su propia página.
Un repositorio común de servicios web sigue siendo más una idea que una práctica extendida.
- La mayoría de empresas publica sus servicios en **su propio dominio**.
- UDDI aspira a unificarlos en un mismo repositorio.
- Motivo: los servicios nacen de necesidades propias de cada empresa y se integran en su aplicación.
## 9.4
> Una API es una lista de cosas que un programa te deja pedirle, como la carta de un restaurante: eliges de la carta, no entras en la cocina. Sirve, por ejemplo, para poner un mapa de Google en tu web.
Una **API** es la interfaz que permite usar los métodos de una aplicación desde otra.
- Se acompaña de documentación: qué métodos hay y qué tipos de datos maneja.
- Va dirigida sobre todo a **desarrolladores**.
- Si las funciones del lenguaje no bastan, se programan otras nuevas para ampliar el servicio.
- Ejemplo: entrar en una web con tu cuenta de una red social.
## 9.5
> Aclara una confusión habitual: una aplicación es lo que usa la persona; un servicio es una pieza que trabaja por detrás. Una app de viajes, por ejemplo, usa un servicio para los vuelos y otro para el pago.
Servicio web y aplicación web no son lo mismo: una aplicación puede contener varios servicios.
- El servicio se ejecuta cuando el cliente pide un recurso.
- Convierte los datos del cliente a un formato que el servidor entiende.
- Programarlo entero a mano es complejo: hay que respetar las normas de los protocolos.
- Algunos IDE lo crean y publican desde una interfaz que oculta esa complejidad.
## 9.6
> Recuerda que probar, corregir y dejar explicado el código se hace durante todo el proyecto, no solo al final. Así los fallos se encuentran pronto, cuando es más fácil arreglarlos.
Cierre del módulo: probar, depurar y documentar acompaña al proyecto de principio a fin.
- No son pasos sueltos del final, sino actividades continuas.
- Ayudan a detectar errores a tiempo y a entender el código.
- El resultado es una aplicación más estable y de mayor calidad.
- El detalle está en el 6.7 (pruebas unitarias y depuración).
