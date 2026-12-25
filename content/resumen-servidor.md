# 1
Qué hace el servidor cuando alguien pide una página y con qué lenguajes se programa. La idea central: el servidor ejecuta código y devuelve HTML ya preparado.
- **Estática**: contenido fijo. **Dinámica**: se genera en cada visita con programación y base de datos.
- Lenguajes de servidor: PHP, Perl, Python, ASP, JSP y servlets.
- Cliente y servidor se entienden con HTTP: `GET` pide, `POST` envía.
- CGI fue la primera tecnología para generar páginas dinámicas.
- Un IDE reúne en un programa todo lo necesario para desarrollar.
## 1.1
La programación web se divide según dónde se ejecuta el código.
- **Lado servidor**: atiende peticiones y genera páginas dinámicas. PHP, ASP, Perl, Python, JSP, servlets.
- **Lado cliente**: muestra lo que llega del servidor. JavaScript, XML, applets.
- El módulo se centra en el servidor.
## 1.2
La diferencia no está en que haya animaciones, sino en si el contenido cambia según la petición.
- **Estática**: HTML y CSS, barata y rápida de hacer, pero hay que editar los archivos y volver a subirlos.
- **Dinámica**: usa un lenguaje de programación y datos de una base de datos; más compleja y costosa.
- Un **CMS** es el panel desde el que se administra el contenido sin tocar el código.
- Una animación no convierte una página en dinámica.
## 1.3
En una web conviven lenguajes con papeles distintos. Lo importante es saber para qué sirve cada uno.
- **HTML**: contenido y estructura (HTML5). **CSS**: diseño (CSS3).
- **JavaScript**: interacción; es interpretado.
- **Applets**: pequeños programas Java en el navegador. **Flash**: animación con ActionScript.
- **XML** y **JSON**: intercambio de datos entre aplicaciones; JSON es más sencillo de analizar.
! Applets y Flash ya no funcionan en los navegadores actuales, pero siguen en el temario.
## 1.4
Todo empieza con una dirección. El navegador la interpreta, abre una conexión TCP/IP y envía un mensaje HTTP; el servidor responde.
- Partes de una URI: **esquema** (http), **autoridad** (dominio), **ruta**, **consulta** (tras `?`, pares clave=valor) y **fragmento** (tras `#`).
- Desde HTTP/1.1 las conexiones se mantienen abiertas (**keep-alive**).
- `GET` recoge, `HEAD` pide solo información, `POST` envía, `PUT` reemplaza, `PATCH` modifica una parte, `DELETE` borra.
- `CONNECT` crea un túnel, `OPTIONS` dice qué se admite y `TRACE` hace una prueba de ida y vuelta.
## 1.5
Cada tecnología de servidor tiene su extensión, su forma de ejecutarse y su entorno. Es materia típica de test.
- **PHP** (`.php`): interpretado, se incrusta en el HTML con `<?php ... ?>`.
- **Perl** (`.pl`): interpretado, ligado a los programas CGI.
- **Python** (`.py`): alto nivel, orientado a objetos y con frameworks.
- **ASP** (`.asp`): de Microsoft, con .NET y C#.
- **JSP** (`.jsp`): Java, **compilado**, necesita un motor basado en servlets. Un **servlet** es un programa Java que atiende peticiones HTTP y devuelve HTML.
## 1.6
**CGI** fue el primer puente entre la petición del cliente y un programa del servidor que genera el HTML.
- Recorrido: el cliente envía parámetros, el módulo CGI los procesa, consulta los datos y devuelve HTML.
- Objetivo: facilitar la interacción y ofrecer contenido dinámico.
- Límites: seguridad, poca escalabilidad y **sin estado** (cada petición es independiente).
- Tipos: contador, buscador, correo, colaboración, estadísticas y administración.
## 1.7
Las herramientas de programación hacen el código más legible y reducen errores.
- Aportan coloreado, autocompletado, tabulación, plugins y emparejado de llaves.
- **Editor de texto plano**: ligero, como Sublime Text.
- **IDE**: entorno completo, como Eclipse, NetBeans o Visual Studio.
- Se elige por la licencia (libre o privada) y por lo bien que se integra con el lenguaje.

# 2
Cómo se mete código de servidor dentro de una página y cómo se convierte en el HTML que recibe el cliente. Incluye los tipos de datos y las variables de PHP.
- El código se ejecuta en el servidor: al cliente solo le llega HTML.
- PHP se delimita con `<?php ?>`; ASP y JSP, con `<% %>`.
- PHP se interpreta; JSP se traduce a servlet, se compila y se ejecuta.
- En PHP el tipo lo decide el valor que guarda la variable.
- Ámbito: una variable **local** no existe fuera de su función.
## 2.1
El navegador no entiende PHP ni Java. El servidor interpreta el código y va generando HTML.
- 1: el usuario provoca un evento y el navegador pide por HTTP.
- 2: el servidor ejecuta los scripts y genera el HTML.
- 3: el HTML completo vuelve al navegador, que lo muestra.
- **Roundtrip**: ida y vuelta al servidor provocada por un evento que modifica la web.
- Muchas peticiones sobrecargan el servidor; **AJAX** reduce ese problema.
## 2.2
El **ciclo de vida** es lo que ocurre desde que se pide una página hasta que se entrega.
- Pasos generales: inicialización, instanciar controles, mantener el estado, ejecutar eventos y enviar la página.
- **PHP**, dos etapas: inicio y cierre del motor, y ciclo de peticiones.
- **ASP/ASP.NET**: mismos principios con sus propios métodos.
- **JSP**, tres fases: **traducción** a servlet, **compilación** y **ejecución**. No es interpretado.
## 2.3
Las etiquetas marcan dónde empieza y acaba el código que debe procesar el servidor.
- PHP: `<?php` abre y `?>` cierra.
- ASP.NET y JSP: `<%` y `%>`.
- En JSP hay **directivas** (instrucciones para procesar la página), **scripting** (código Java), **comentarios** y **acciones** (por ejemplo, redirigir).
- `<script>` también inserta código, indicando el lenguaje.
## 2.4
El tipo de dato indica cómo interpretar un valor y qué operaciones admite.
- Principales: `char`, `int`, `float`; también booleano, `string` y puntero.
- PHP convierte tipos automáticamente; `settype()` cambia el tipo de forma permanente.
- C# y Java tienen conversiones **implícitas** y **explícitas**.
- La **sintaxis** son las reglas del lenguaje. En uno compilado, incumplirlas impide compilar.
- Línea y sentencia no son lo mismo: la sentencia acaba en `;` y puede ocupar varias líneas.
## 2.5
Una variable es un espacio de memoria con nombre. Lo que más se pregunta es dónde se puede usar: su **ámbito**.
- **Constante**: no cambia. Se crea con `define()`, distingue mayúsculas y se escribe en mayúsculas por costumbre.
- **Local**: solo dentro de su función. **Global**: en todo el programa.
- **Estática local**: visible solo en su función, pero dura todo el programa.
- Para usar una global dentro de una función: `global $var;` o `$GLOBALS['var']`. Para sacar un valor local: `return`.
- ASP.NET es de tipado fuerte; PHP es flexible.

# 3
La programación básica aplicada a la web: decidir, repetir, agrupar en funciones y recoger lo que envía el usuario.
- Decidir: `if/else` para sí o no; `switch` para varios valores.
- Repetir: `while` por condición, `for` por número de vueltas, `foreach` para recorrer.
- Las funciones encapsulan código que se reutiliza.
- `GET` va en la URL; `POST`, en el cuerpo de la petición.
- Los datos se validan en cliente **y** en servidor.
## 3.1
Las estructuras condicionales deciden qué parte del código se ejecuta según lo que elige el usuario.
- `if / else`: la condición se cumple o no se cumple.
- `switch / case`: elegir entre varios valores posibles; deja el código más limpio que muchos `if` seguidos.
- Se evalúan condiciones booleanas.
- La sintaxis es casi igual en PHP, Java, JavaScript y ASP.NET.
## 3.2
Los bucles repiten un bloque sin tener que escribirlo varias veces.
- **Condicionales**: `while` y `do-while`, mientras se cumpla una condición.
- **Iterativos**: `for`, cuando se conoce el número de vueltas.
- **De recorrido**: `foreach` o `for`, para pasar por los elementos de un array o colección.
- `do-while` se ejecuta como mínimo una vez.
## 3.3
Un dato compuesto reúne varios datos básicos en una sola estructura.
- Ejemplos: **arrays**, enumeraciones, colecciones y los registros que devuelve una consulta SQL.
- Permiten mostrar listas de tamaño variable, como un catálogo.
- **Mapeo de datos**: cada registro de la base de datos se representa como un objeto de una clase.
- Para guardar objetos en la base de datos se **serializan**.
## 3.4
Una función encapsula una tarea concreta para poder llamarla desde varios sitios.
- PHP: `function nombre($parametro) { ... return $valor; }`.
- Los parámetros se pasan por valor, **por referencia** (`&$x`, cambia el original) o con un valor **predeterminado**.
- PHP trae muchas hechas, como `phpinfo()` o `mysqli_connect()`.
- En ASP.NET y JSP se indica primero el **tipo de retorno**, luego el nombre y los argumentos.
- `void` significa que no devuelve nada.
## 3.5
Los datos del navegador llegan al servidor sobre todo con dos métodos HTTP.
- **GET**: pide información; las variables viajan visibles en la **URL**.
- **POST**: envía información; los datos van en el **cuerpo** de la petición.
- POST oculta los datos, pero no es seguro por sí solo: también sufre ataques como la **inyección SQL**.
- Partes de una URL según el libro: protocolo, dominio, directorio y fichero.
- En PHP se leen con `$_GET` y `$_POST`.
## 3.6
Un formulario reúne muchos datos en una sola petición. El método de envío se indica en la etiqueta `form`.
- Usos: autenticarse, registrar datos o filtrar una consulta (cada campo es un criterio SQL).
- Validación en **cliente**: tipos de `input` de HTML5 y JavaScript con expresiones regulares.
- Validación en **servidor**: comprobar los datos antes de tocar la base de datos.
- Las **restricciones de la base de datos** son la última barrera para la integridad.
## 3.7
Los comentarios documentan el código para quien lo mantenga después, incluido tú.
- En PHP: `//` y `#` para una línea, `/* ... */` para varias.
- `TODO` marca algo pendiente de hacer.
- Son la base de la documentación y del trabajo en equipo.
- Deben ser claros, concretos y breves.

# 4
Cómo recordar a un usuario entre páginas, comprobar quién es y decidir qué puede hacer, además de probar que todo funciona.
- HTTP no recuerda nada: el estado se mantiene con **sesiones** y **cookies**.
- Sesión: datos en el servidor. Cookie: archivo en el navegador.
- En PHP: `session_start()`, `$_SESSION`, `setcookie()`, `$_COOKIE`.
- **Autenticar** es saber quién eres; los **roles** dicen qué puedes hacer.
- Caja blanca prueba la lógica interna; caja negra, la interfaz.
## 4.1
Las **sesiones** conservan los datos del usuario mientras navega, sin pedirle que se identifique en cada página.
- Se mantienen por la **URL** (con un identificador, el SID) o por **cookies**.
- El SID es un número aleatorio que genera el servidor.
- No se crean solas: en PHP se llama a `session_start()` al principio del código.
- `$_SESSION['nombre']` guarda un dato, `unset()` lo elimina y `session_destroy()` cierra la sesión.
## 4.2
Una cookie es un pequeño archivo que el navegador guarda con datos del usuario.
- `setcookie()` la crea: nombre, valor, tiempo de vida, ruta, dominio y seguro.
- `$_COOKIE['nombre']` la lee. Para cambiarla se vuelve a guardar con otro valor.
- Se usan también para conocer intereses y mostrar publicidad; la ley obliga a **avisar** al usuario.
- Cuidado con guardar datos sensibles.
! El libro la elimina con `unset()`. Eso solo la quita del script; para borrarla del navegador hay que enviarla con una fecha pasada.
## 4.3
La seguridad empieza por saber qué usuario entra y a qué recursos tiene permiso.
- Los usuarios se agrupan en **perfiles o roles** con permisos.
- La **ACL** (lista de control de acceso) recoge esos permisos de forma jerárquica.
- La ACL puede actuar entre el cliente y la base de datos.
- Las cookies no leen los datos de tu equipo ni instalan programas.
## 4.4
Autenticar es comprobar la identidad, normalmente con un formulario de usuario y contraseña.
- Problema: recordar una cuenta distinta para cada web.
- **OpenID** y **OAuth** permiten entrar con una plataforma ya verificada, como Google o Facebook.
- La plataforma externa verifica y se usan **tokens** de acceso.
- Inconveniente: dependes de que ese servicio externo funcione y sea fiable.
## 4.5
Una web necesita adaptarse continuamente, y muchas nuevas parten de otras que ya existen.
- Hay normas obligatorias que conviene revisar al terminar el desarrollo.
- Revisa autenticación, **privacidad** de los datos y envío por canales cifrados.
- Estudiar webs con la misma función ayuda a diseñar la tuya.
## 4.6
Probar es comparar el resultado obtenido con el esperado. Depurar es seguir la ejecución para encontrar la causa del fallo.
- **Caja blanca**: valida la parte lógica del código.
- **Caja negra**: valida interfaces o servicios, sin mirar el interior.
- **Pruebas unitarias**: comprueban una parte concreta de forma aislada; muy útiles en proyectos largos.
- La **depuración** muestra en tiempo real las variables y el flujo, y necesita un IDE como Eclipse o Visual Studio.

# 5
Separar una aplicación en capas para que un cambio en una no rompa las demás, y generar interfaces que se adaptan a cada petición.
- Tres capas: **presentación**, **negocio** y **datos**.
- **MVC**: Modelo (datos), Vista (lo que se ve) y Controlador (coordina).
- Los controles de servidor ofrecen elementos web ya preparados.
- AJAX actualiza una parte de la página sin recargarla.
- `.htaccess` y `robots.txt` configuran accesos y buscadores.
## 5.1
Dividir la aplicación en capas hace que cada cambio afecte solo a su parte.
- **Presentación**: lo que el usuario ve y toca. Habla con la capa de negocio.
- **Negocio**: procesa las peticiones y aplica las reglas. Habla con las otras dos.
- **Datos**: accede a la base de datos y devuelve la información.
- El patrón **Modelo-Vista-Controlador** se apoya en esta separación de responsabilidades.
## 5.2
Son componentes web ya hechos (cuadrículas, calendarios, menús) que el servidor procesa y convierte en HTML.
- Simplifican el trabajo: generan un modelo de objetos (DOM).
- **Detectan el navegador** y se adaptan a él.
- Permiten plantillas de diseño y controlan **cuándo** se envían los datos.
- Pueden guardar en caché datos de un formulario antes de enviarlos.
- ASP.NET los documenta muy bien; PHP ofrece funciones para conexiones, variables y permisos.
## 5.3
Una web dinámica adapta el contenido a cada petición. Hay que decidir cuánto trabajo hace el cliente y cuánto el servidor.
- Navegador como cliente: ligero, habitual y fácil de implantar; el servidor carga con más trabajo.
- Un cliente que procesa más alivia al servidor, pero es más complejo.
- **JavaServer Faces** y los controles de ASP.NET buscan el equilibrio.
- En cliente: JavaScript, jQuery y CSS. **AJAX** hace peticiones asíncronas y actualiza solo una zona.
## 5.4
Antes de publicar hay que configurar dominio, accesos, caché y relación con los buscadores.
- El **dominio** es el nombre que el **DNS** traduce a la IP del servidor.
- **`.htaccess`**: restringe directorios y controla la caché.
- La **caché** guarda documentos ya pedidos: carga más rápida y menos trabajo para el servidor.
- **`robots.txt`**: en la raíz, indica a los buscadores qué pueden rastrear.
- Conviene probar que todos los servicios son accesibles.
## 5.5
Un recordatorio de lo visto en el 4.6: probar y depurar acompaña a todo el desarrollo.
- Las pruebas comprueban que el código hace lo esperado y detectan errores a tiempo.
- La depuración sigue el programa paso a paso.
- Repasa en el 4.6 caja blanca, caja negra y pruebas unitarias.

# 6
Conectar la aplicación con la base de datos, consultar y modificar datos con SQL y hacerlo de forma segura y consistente.
- Pasos: conectar, preparar la sentencia, ejecutarla, recorrer los resultados y cerrar.
- Datos de conexión: **host, usuario, contraseña y base de datos**.
- `SELECT`, `INSERT`, `UPDATE` y `DELETE`.
- Cada usuario, solo con los permisos que necesita.
- Una **transacción** se completa entera o no se hace nada.
## 6.1
Hay varias tecnologías para que la aplicación llegue a los datos, y la elección influye mucho en el rendimiento.
- **DBMS** (gestor de base de datos): MySQL, Oracle, SQL Server.
- **API**: funciones para acceder a los servicios.
- **ORM** (mapeo objeto-relacional): relaciona cada **clase** con una **tabla**. Ejemplos: Hibernate, Java Persistence, Doctrine.
- Pasos: comunicarse con el gestor, preparar el SQL, ejecutarlo y recorrer los registros.
## 6.2
La conexión es el canal entre la aplicación y el servidor de base de datos. Sin ella no se ejecuta ninguna sentencia.
- **Host**: equipo donde está el gestor; en local, `localhost`.
- **Usuario** y **contraseña**: con permiso de acceso. Por defecto suele ser `root`.
- **Base de datos**: nombre del esquema.
- Se abre, se usa y se cierra. En PHP, por ejemplo, con `mysqli_connect()`.
## 6.3
SQL es el lenguaje estándar para hablar con la base de datos. Se divide según lo que hace cada comando.
- **DDL** define estructuras, **DML** maneja los datos y **DCL** gestiona permisos.
- `SELECT` consulta, `INSERT` añade, `UPDATE` modifica y `DELETE` elimina.
- `UPDATE` y `DELETE` sin `WHERE` afectan a **toda** la tabla.
- La sentencia se guarda en una variable (preparar) y después se ejecuta.
## 6.4
Obtener datos no basta: SQL también los agrupa, ordena, cuenta y limita antes de mostrarlos.
- `GROUP BY` agrupa por un criterio; `DISTINCT` quita duplicados.
- `ORDER BY` ordena: `ASC` ascendente, `DESC` descendente.
- `COUNT` cuenta filas; `MAX` y `MIN` dan el mayor y el menor.
- `LIMIT` acota el número de registros; es la base de la **paginación**.
## 6.5
Permitir que una web escriba en la base de datos exige controlar quién puede hacerlo.
- Los **roles** definen quién lee, quién escribe o ambas cosas.
- **Administradores** gestionan el contenido; los **usuarios** añaden registros de forma controlada con formularios.
- Crea usuarios con los permisos justos y no uses el administrador para todo: limita daños como la inyección SQL.
- `GRANT` concede permisos, `REVOKE` los quita y `FLUSH PRIVILEGES` los refresca en MySQL.
- La escritura tiene dos etapas: el formulario envía y el servidor valida y ejecuta el SQL.
## 6.6
Una transacción agrupa operaciones que deben salir bien **todas** o ninguna.
- Ejemplo: en una transferencia, restar de una cuenta y sumar en la otra.
- `BEGIN TRAN` empieza, `COMMIT TRAN` confirma y guarda, `ROLLBACK TRAN` deshace.
- Propiedades: **atomicidad, consistencia, aislamiento y durabilidad**.
- Si falla la conexión, los datos vuelven al estado inicial.
! El libro escribe el principio como «ACAD»; lo verás casi siempre por sus siglas en inglés, **ACID**.
## 6.7
Las pruebas se hacen de forma periódica para encontrar errores cuanto antes.
- Divide el código en funcionalidades independientes para aislar los fallos.
- Las **pruebas unitarias** ejecutan solo una parte, por ejemplo un `UPDATE` dentro de una transacción.
- La **depuración** sigue la ejecución, las variables y los recursos en tiempo real.
- Hace falta un IDE compatible con el lenguaje.

# 7
Un servicio web permite que aplicaciones distintas, en lenguajes y plataformas distintas, intercambien datos por internet.
- Independiente de la plataforma y del lenguaje; normalmente sobre HTTP.
- **SOAP**: mensajes XML, más complejo y más seguro.
- **REST**: ligero, sin estado, usa GET, POST, PUT y DELETE, y admite JSON.
- **WSDL** describe el servicio; **UDDI** lo publica y permite encontrarlo.
- Se prueba sobre todo el tiempo de respuesta y la concurrencia.
## 7.1
Un servicio web es un conjunto de protocolos y estándares para que las aplicaciones intercambien datos.
- Debe ser **accesible**, **describirse** a sí mismo y estar bien **localizado**.
- Nace de la necesidad de comunicar aplicaciones con lenguajes y plataformas distintos.
- Centraliza el acceso a un recurso para todas ellas.
- OASIS es responsable de su arquitectura y reglamentación.
## 7.2
Su gran ventaja es que cualquier aplicación puede usarlos, esté hecha como esté.
- Independencia de **plataforma y lenguaje**.
- Al usar **HTTP**, los cortafuegos casi siempre los dejan pasar.
- Bajo coste de computación: descargan al servidor.
- Se desarrolla más rápido y las actualizaciones no afectan a los clientes.
- Atienden muchos usuarios a la vez.
## 7.3
Los servicios web usan protocolos estandarizados. Los dos importantes son **SOAP** y **REST**.
- **SOAP**: mensajes en XML con el método y sus argumentos. Más complejo, con seguridad alta: banca y telecomunicaciones.
- **REST**: sobre HTTP, **no guarda estado**, así que cada petición lleva todo lo necesario. Aprovecha la caché y responde en XML o JSON.
- REST es más simple y escalable; por eso es el más usado.
- Otros: **FTP** (archivos), **SMTP** (correo), **UDDI** (directorio de servicios).
## 7.4
Crear un servicio web sigue unos pasos parecidos en todos los lenguajes.
- 1: configurar la base de datos.
- 2: crear el servicio, con archivos de **configuración**, **conexión**, **petición** (consultas SQL) y **resultados**.
- 3: comprobar que la respuesta es correcta.
- El **espacio de nombres** del servicio debe ser único.
- ASP.NET, PHP y Java tienen herramientas que automatizan gran parte.
## 7.5
**WSDL** es el documento XML que explica cómo comunicarse con un servicio.
- Describe el formato de los mensajes, el nombre del método, los **parámetros** con su tipo y el **valor de retorno**.
- Comunicación **bidireccional**: se espera respuesta.
- **Unidireccional**: el cliente no recibe nada, ni siquiera errores.
- Puede incluir la dirección del servicio (URL o correo).
## 7.6
La interfaz define qué ofrece el servicio y cómo pedirlo. Está bien hecha si el cliente sabe de antemano cómo y dónde acceder.
- Suele escribirse en XML; IDE como Eclipse ayudan con herramientas WSDL.
- Pasa las peticiones a la **lógica de negocio**.
- En las pruebas son clave el **tiempo de respuesta**, la disponibilidad y las peticiones simultáneas.
- También se revisan la navegación, las áreas de contenido e interacción y la experiencia del usuario.

# 8
Cómo se combinan cliente y servidor para crear páginas interactivas, con qué tecnologías y en qué fases se construye una aplicación web.
- El cliente provoca eventos; el servidor ejecuta scripts y devuelve la página.
- Cada tecnología pide su entorno: ASP con Windows e IIS, PHP con casi cualquiera, JSP con Tomcat.
- XAMPP y WAMP simulan un servidor en tu equipo.
- **Front-end**: la interfaz. **Back-end**: la lógica en el servidor.
- Seis fases: identificar, interfaz, base de datos, código, publicación y pruebas.
## 8.1
La aplicación está en un servidor con una IP. El cliente la abre desde el navegador y ahí empieza el intercambio.
- **Código de cliente**: lo que se ve y lo que el usuario introduce.
- **Código de servidor**: los scripts que se ejecutan al recibir una petición.
- También hay scripts **programados**, que se lanzan solos y suelen ser pesados o de administración.
- Tu propio ordenador puede hacer de servidor para uso personal.
## 8.2
La tecnología que elijas determina los requisitos para ejecutar la aplicación.
- **ASP**: Windows e IIS. **ASP.NET**: además, el framework .NET.
- **PHP**: cualquier sistema con el módulo de PHP; lo habitual es Linux y Apache.
- **JSP**: cualquier sistema, con un servidor como Tomcat y el kit de Java.
- Servidor local para pruebas: XAMPP, WAMP, EasyPHP.
- Librerías: jQuery, ReactJS, PolymerJS y **Bootstrap** (diseño adaptable).
## 8.3
Una página interactiva cambia su aspecto y comportamiento según lo que pide el usuario.
- El navegador pide, el servidor ejecuta el código y devuelve una página nueva.
- Se parte de HTML y se combina con PHP, JavaScript, ASP o Perl.
- **Web colaborativa**: el usuario aporta contenido, como comentarios o carritos.
- Las **cookies** identifican al navegador y permiten recordar el nombre, el idioma o el carrito.
## 8.4
Los formularios son la forma habitual de recoger datos del usuario y enviarlos al servidor.
- El envío se lanza con un evento, normalmente un botón.
- Primero se **valida** y después se guarda en la base de datos.
- Ejemplo: en un acceso, el servidor busca usuario y contraseña y, si coinciden, redirige.
- Se pueden programar en HTML, PHP, Perl, Java o .NET.
## 8.5
En una web dinámica el contenido no está fijado: se compone al recibir la petición.
- Una parte de la página ya está hecha; el resto se obtiene de distintas fuentes.
- El **intérprete** del lenguaje, instalado en el servidor, convierte la petición en la información que corresponde.
- Ejemplos: carritos de compra, noticias, blogs y foros.
## 8.6
Crear una aplicación web completa sigue unas fases ordenadas.
- 1 identificar el alojamiento y los lenguajes; 2 diseñar la **interfaz**; 3 crear la **base de datos**.
- 4 desarrollar el código (**lógica de negocio**); 5 publicar; 6 probar y mantener.
- A diferencia de otro software, la interfaz suele hacerse antes que la lógica.
- **Front-end**: diseño e interfaces. **Back-end**: lógica y datos en el servidor.

# 9
Aplicaciones web que se comportan casi como nativas y que aprovechan código, servicios y datos ya existentes.
- **Híbrida**: hecha con tecnología web, pero capaz de usar cámara, GPS o contactos.
- Más barata que una nativa por plataforma, con algo menos de rendimiento.
- Reutilizar bien exige funciones, comentarios y librerías.
- **UDDI** es el directorio de servicios web; una **API** da acceso a los métodos de otra aplicación.
## 9.1
Una aplicación híbrida une la versatilidad web con la integración en el dispositivo. Con un solo desarrollo llegas a todos.
- Usa HTML5 y accede a cámara, GPS o contactos.
- Ventaja: **menor coste** que una app nativa por sistema. Inconveniente: **rendimiento**, porque no gestiona los recursos internos.
- Para reutilizar: constantes en un mismo fichero, funciones, comentarios y librerías externas.
- Reutilizar da un código más limpio y escalable.
## 9.2
**UDDI** es un catálogo donde se publican servicios web y donde los clientes los encuentran.
- Etapas: publicar en el directorio, descubrir el servicio y conocer su URL.
- Los servicios se comunican con mensajes XML sobre HTTP.
- Si la descripción publicada no coincide con el servicio, no hay comunicación.
- Conexión por **HTTP** (GET y POST, la más común) o por **SOAP** (XML, añade seguridad y complejidad).
## 9.3
Un repositorio común de servicios web sigue siendo más una idea que una práctica extendida.
- La mayoría de empresas publica sus servicios en **su propio dominio**.
- UDDI aspira a unificarlos en un mismo repositorio.
- Motivo: los servicios nacen de necesidades propias de cada empresa y se integran en su aplicación.
## 9.4
Una **API** es la interfaz que permite usar los métodos de una aplicación desde otra.
- Se acompaña de documentación: qué métodos hay y qué tipos de datos maneja.
- Va dirigida sobre todo a **desarrolladores**.
- Si las funciones del lenguaje no bastan, se programan otras nuevas para ampliar el servicio.
- Ejemplo: entrar en una web con tu cuenta de una red social.
## 9.5
Servicio web y aplicación web no son lo mismo: una aplicación puede contener varios servicios.
- El servicio se ejecuta cuando el cliente pide un recurso.
- Convierte los datos del cliente a un formato que el servidor entiende.
- Programarlo entero a mano es complejo: hay que respetar las normas de los protocolos.
- Algunos IDE lo crean y publican desde una interfaz que oculta esa complejidad.
## 9.6
Cierre del módulo: probar, depurar y documentar acompaña al proyecto de principio a fin.
- No son pasos sueltos del final, sino actividades continuas.
- Ayudan a detectar errores a tiempo y a entender el código.
- El resultado es una aplicación más estable y de mayor calidad.
- El detalle está en el 6.7 (pruebas unitarias y depuración).
