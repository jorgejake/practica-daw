# 1
Qué hay detrás de una web en marcha: la arquitectura, los servidores que la sirven y el modelo de red que lo hace posible.
- Capas: **presentación**, **negocio** y **acceso a datos**.
- Cliente-servidor tiene papeles fijos; en P2P todos hacen de ambos.
- **Servidor web** (Apache): sirve páginas. **Servidor de aplicaciones** (Tomcat): ejecuta aplicaciones.
- Las carpetas `WEB-INF` y `META-INF` no son accesibles para el cliente.
- OSI tiene 7 capas; TCP/IP, 4.
## 1.1
La arquitectura web define cómo se conectan los equipos y cómo se reparte el trabajo de una aplicación.
- Características: **escalabilidad**, separación de responsabilidades, amplia conectividad y recursos compartidos.
- Modelo **1**: todo en un mismo archivo. **1.5**: JSP y servlets, páginas dinámicas. **2**: patrón **MVC**. **2X**: varios dispositivos con XSL y XML.
- **Cliente-servidor**: fácil de implantar, con riesgo de cuello de botella.
- **P2P**: cada nodo es cliente y servidor; más complejo y más eficiente.
- Un servicio web tiene proveedor, consumidor y **agente**, que los pone en contacto.
## 1.2
Un servidor web espera peticiones y responde con páginas. El más conocido es **Apache**: libre, gratuito y para Windows y Linux.
- Módulos: base, multiprocesos (atienden peticiones) y adicionales.
- En Ubuntu: `sudo apt install apache2`. Se comprueba entrando con la IP en el navegador.
- `systemctl start`, `stop`, `restart` y `status`; `reload` aplica cambios **sin cortar** conexiones.
- `enable` y `disable` deciden si arranca con el equipo.
- El **servidor de aplicaciones** ofrece programas a los clientes de la red de forma centralizada, por HTTP.
## 1.3
Una aplicación web es un conjunto de archivos (código, páginas, imágenes, vídeo) con una estructura de carpetas ordenada.
- Un **servlet** es un archivo Java que presta un servicio dentro del servidor.
- La carpeta raíz suele llamarse como la aplicación.
- **`WEB-INF`** y **`META-INF`** son solo para el desarrollador: el cliente no puede entrar.
- El **descriptor de despliegue** es `web.xml`: describe cómo se despliega la aplicación.
## 1.4
**OSI** es un modelo de la ISO que divide la comunicación en siete capas. Sirve para entender los protocolos y localizar fallos.
- De arriba abajo: 7 **aplicación** (HTTP, FTP, DNS), 6 **presentación** (cifrado, formatos), 5 **sesión**, 4 **transporte** (TCP, UDP), 3 **red** (IP), 2 **enlace** (Ethernet, Wi-Fi), 1 **física** (cables, bits).
- **Encapsular**: al bajar, cada capa añade su cabecera. **Desencapsular**: al recibir, se van quitando.
- **TCP/IP** es el modelo real de internet: 4 capas; junta aplicación, presentación y sesión.
- OSI es el mapa para estudiar; TCP/IP, la práctica.

# 2
Administrar Apache de verdad: módulos, varios sitios en un servidor, control de acceso y conexiones cifradas.
- Una web estática pide pocos recursos; una dinámica necesita PHP y base de datos.
- `a2enmod` activa módulos en Linux.
- Los **hosts virtuales** alojan varios dominios en el mismo servidor.
- Acceso restringido con autenticación **Basic** o **Digest**.
- **HTTPS** cifra con SSL/TLS y usa el puerto **443**.
## 2.1
Antes de configurar hay que saber qué va a servir la máquina: el contenido decide los recursos.
- La decisión más importante es elegir **servidor y sistema operativo**.
- **Estática**: solo almacena y entrega HTML; coste mínimo y respuesta muy rápida.
- **Dinámica**: necesita PHP y base de datos; más carga y administración más compleja.
- Piensa en la **escalabilidad**, y ejecuta un plan de pruebas al terminar.
- Más tecnologías instaladas significa más atención a la seguridad.
## 2.2
Los módulos añaden o quitan funciones a Apache sin rehacerlo. Esa **modularidad** es parte de su éxito.
- **Estáticos**: `apache2ctl -l` en Linux, `httpd -l` en Windows.
- **Dinámicos** en Linux: `/etc/apache2/mods-enabled`, con ficheros `.load` (carga) y `.conf` (configuración).
- Se activan con `sudo a2enmod userdir` y **reiniciando** el servidor.
- En Windows se quita el `#` de su línea en `httpd.conf`.
- `userdir` permite páginas personales por usuario, salvo para root.
## 2.3
Un **host virtual** permite que un solo servidor aloje varios dominios.
- Basado en **nombre** (varios dominios, una IP), en **IP** (cada sitio la suya) o en **varios servidores principales** (el más complicado).
- Cada sitio tiene su archivo en `sites-available`.
- `ServerName`: dominio. `ServerAlias`: nombre secundario. `DocumentRoot`: carpeta raíz. `ServerAdmin`: contacto.
- `ErrorLog`: errores. `CustomLog`: accesos. `LogLevel`: nivel de detalle.
- `Listen` indica IP y puerto en los que escucha.
## 2.4
Sirve para que solo ciertos usuarios entren en una parte de la web.
- El archivo `.htaccess` lo aplica por directorio, si está `AllowOverride AuthConfig`.
- **Basic**: módulo `auth_basic`, usuarios creados con `htpasswd`. La contraseña viaja **sin cifrar**: úsalo con HTTPS.
- **Digest**: módulo `auth_digest`, usuarios creados con `htdigest`, y necesita un dominio.
- La opción `-c` crea el fichero de contraseñas.
- Después se edita la configuración del sitio y se reinicia Apache.
## 2.5
**HTTPS** es HTTP con la información cifrada entre el cliente y el servidor.
- Usa **SSL/TLS**, que aporta autenticación y privacidad.
- Puertos: HTTP **80**, HTTPS **443**.
- Cifrar consume procesador, así que el libro aconseja decidir qué se protege: accesos, compras, banca.
- Apache puede emitir certificados propios, pero el navegador puede marcarlos como no fiables.
! Hoy lo normal es servir toda la web por HTTPS, no solo una parte.
## 2.6
El **certificado digital** permite al navegador comprobar que el sitio es quien dice ser.
- Desde el candado del navegador se consulta quién lo emite y qué cifrado usa.
- Lo verifica una entidad certificadora.
- Si no lo reconoce, el navegador avisa y el usuario decide si añade una **excepción**.
- Cada navegador lo gestiona en sus opciones avanzadas.
## 2.7
Una web dinámica necesita que el servidor tenga instalado algo más que Apache.
- **PHP**, para ejecutar el código, y **SQL**, para cargar los datos.
- Proceso: descargar, comprobar requisitos, instalar, poner la contraseña del **superusuario** de la base de datos y configurar.
- Paquetes que lo traen todo: **WAMP** (Windows) y **LAMP** (Linux), con Apache, MySQL y PHP.

# 3
FTP sirve para subir y descargar archivos entre un cliente y un servidor. Es sencillo, pero inseguro si no se cifra.
- Cliente-servidor, orientado a conexión y con **dos puertos**; el 21 es el de control.
- Usuarios anónimos, del sistema y virtuales.
- Modo **activo** (en desuso) y **pasivo** (evita problemas con cortafuegos).
- **FTPS** añade cifrado SSL/TLS, implícito o explícito.
- Herramienta típica: FileZilla. Uso típico: subir la web al hosting.
## 3.1
**FTP** transfiere archivos entre un cliente que los pide y un servidor que los ofrece.
- Es **orientado a conexión**: primero se conecta y se identifica.
- Usa **dos puertos TCP**: el **21** controla la conexión y otro mueve los datos.
- Los datos viajan **sin cifrar**: ese es su gran defecto.
- El administrador asigna permisos y cuotas (espacio) a cada usuario.
## 3.2
Lo que puedes hacer en un servidor FTP depende de tu tipo de usuario.
- **Anónimo**: acceso y permisos limitados.
- **Del sistema**: definido en el servidor, con permisos sobre su carpeta.
- **Virtual**: intermedio; no es usuario del sistema, pero tiene credenciales propias en un fichero de texto.
## 3.3
La diferencia entre modos está en **quién abre la conexión de datos**.
- La conexión empieza siempre por el puerto 21 y los datos van por otro.
- **Activo**: el servidor se conecta al cliente. Los cortafuegos del cliente suelen bloquearlo; está en desuso.
- **Pasivo**: el cliente se conecta también para los datos. Se creó para resolver el problema de los cortafuegos.
## 3.4
**FTPS** es FTP con cifrado SSL/TLS, para cuando importa proteger los datos.
- **Implícito (FTPS)**: seguro desde el inicio, normalmente en otro puerto.
- **Explícito (FTPES)**: entra por el 21 y después cambia a modo seguro.
- Cifrado **asimétrico**: se cifra con la clave **pública** del servidor y se descifra con su clave **privada**.
- La pública la conoce todo el mundo; la privada, solo su dueño.
## 3.5
Puedes montar FTP con un sistema operativo de servidor o con programas como **FileZilla**, que tiene servidor y cliente.
- En un dominio se añade el servicio a Active Directory (Windows) o LDAP (Linux).
- En el servidor se define: **IP**, usuarios, contraseñas, puertos y carpeta de cada usuario.
- Cada usuario accede solo a su directorio.
- El cliente usa esos mismos datos para conectarse.
## 3.6
El navegador también puede hacer de cliente FTP, sin instalar nada.
- Se escribe `ftp://servidor:puerto` en lugar de `http://`.
- Pide usuario y contraseña, salvo en servidores públicos.
- Para descargar: «Guardar enlace como».
! Chrome y Firefox ya han retirado FTP. Para el examen vale lo del libro; en la práctica usa FileZilla.
## 3.7
El uso más habitual de FTP para un desarrollador es subir su web a un **hosting** externo.
- Configura el tiempo de conexión y el **tamaño máximo** de subida.
- Muchos editores permiten subir el código por FTP directamente.
- «Acceso denegado»: revisa credenciales y permisos.
- «Demasiadas conexiones abiertas»: cierra otras aplicaciones y comprueba el **cortafuegos**.
- Documenta el proceso para facilitar el mantenimiento.

# 4
Desplegar y administrar aplicaciones Java en **Tomcat**: estructura, usuarios, sesiones, registros y HTTPS.
- La aplicación se despliega en la carpeta `webapps`.
- Lo más correcto es empaquetarla en un archivo **WAR**.
- `web.xml` describe la aplicación; `server.xml` configura el servidor; `tomcat-users.xml`, los usuarios.
- Tomcat escucha en el **8080** y, con SSL, en el **8443**.
- La seguridad se cuida en el cliente, en el servidor y en los datos que viajan.
## 4.1
El servidor de aplicaciones centraliza programas y datos valiosos, así que hay que conocer su estructura y protegerlo.
- Ataques en tres niveles: **cliente**, **servidor** y **flujo de información**.
- Autenticación (quién eres), autorización (qué puedes hacer) y validación de entradas contra la inyección SQL.
- Buenas prácticas: desactivar lo que no uses, actualizar, contraseñas fuertes, cortafuegos y revisar registros.
- Despliegue con **WAR** (el más correcto) o editando `web.xml` y `server.xml`.
- En `WEB-INF`: `lib` para los `.jar`, `classes` para los binarios y `web.xml` para las rutas de los servlets.
## 4.2
Pasos para poner una aplicación en marcha en Tomcat y poder llevarla a otros servidores sin cambiar código.
- Variables de entorno: **`JAVA_HOME`** (Java) y **`CATALINA_HOME`** (Tomcat).
- Se copia la aplicación en `$CATALINA_HOME/webapps` y se abre desde `localhost`.
- `web.xml` es el **descriptor** y va dentro de `WEB-INF`.
- El archivo **WAR** empaqueta todo y facilita la portabilidad.
- El servidor debe tener activos los servicios de servlets y JSP.
## 4.3
Tomcat usa **válvulas**: clases Java que procesan la petición antes de que llegue a la aplicación.
- Existen desde Tomcat 4 y son **exclusivas** de Tomcat.
- **Access Log Valve**: crea los registros de acceso.
- **Remote Address Filter**: permite o deniega según la **IP** del cliente.
- **Request Dumper**: herramienta de depuración que detalla las peticiones.
- **Single Sign On**: una sola identificación para toda la red.
## 4.4
Una sesión **persistente** se guarda en disco, así no se pierde si cae la conexión o se reinicia el servidor.
- Tomcat ya lo hace por defecto al detenerse.
- Guardar en disco las sesiones inactivas **libera memoria**.
- Se puede configurar para todas las aplicaciones o para una concreta.
- El archivo es `context.xml`: el de `/conf` es global y el de la aplicación, local.
## 4.5
Los registros (logs) cuentan qué ha pasado en el servidor: son lo primero que se mira ante un fallo.
- Se configuran en `000-default.conf` de Apache, en Linux.
- **`ErrorLog`**: ruta del fichero `error.log`.
- **`LogLevel`**: nivel de prioridad de lo que se registra.
- Hace falta un usuario administrador.
## 4.6
**Tomcat Web Manager** es la página desde la que se administran las aplicaciones desplegadas.
- Se entra en `http://IP-del-servidor:8080/manager/html` con usuario y contraseña.
- El **Gestor de Aplicaciones** las lista con su estado.
- Antes de abrir una aplicación, comprueba que está arrancada; si no, dará error.
## 4.7
**Ant** automatiza el despliegue: defines las tareas en un fichero y las ejecutas desde Eclipse.
- Las tareas se escriben en **`build.xml`**, en la raíz del proyecto.
- El usuario necesita el rol **`manager-script`**, que se asigna en `tomcat-users.xml`; después se reinicia.
- El comando `list` muestra las aplicaciones desplegadas.
- En Eclipse se añaden librerías de Tomcat como `catalina-ant.jar` y se crea el WAR desde la vista Ant.
! El libro llama a Ant «servidor», pero es una herramienta de automatización.
## 4.8
Para que Tomcat acepte conexiones seguras hay que darle un certificado y abrir un conector SSL.
- 1: crear el **almacén de claves** con `keytool` y un certificado autofirmado.
- 2: configurar el **conector SSL** en `server.xml` y reiniciar.
- 3: comprobar que escucha en **8080** y **8443**.
- La aplicación se configura para aceptar solo HTTPS y se vuelve a desplegar en WAR.
- Si entras por HTTP, el servidor te **redirige** a HTTPS.

# 5
Dos servicios de red que toda aplicación acaba usando: **DNS**, que traduce nombres a direcciones IP, y **LDAP**, que guarda usuarios y recursos en un directorio.
- El DNS usa el puerto **53**.
- `nslookup` y `dig` consultan servidores DNS.
- Registros: **A** (nombre a IP), **CNAME** (alias), **NS** (servidor de nombres), **SOA** (zona), **PTR** (IP a nombre).
- LDAP organiza los datos en árbol (**DIT**).
- Un directorio centraliza los usuarios de la red.
## 5.1
El **DNS** traduce nombres fáciles de recordar en direcciones IP. Si cambia la IP, el nombre sigue igual.
- Es un servicio cliente-servidor que usan otras aplicaciones de forma transparente.
- El nombre se lee de **derecha a izquierda**: en `www.google.es`, `es` es el primer nivel.
- Nombres: letras, números y guiones; no pueden empezar ni acabar en guion y tienen menos de 63 caracteres.
- `nslookup nombre` da la IP y `nslookup IP` da el nombre; `dig` hace lo mismo en Linux.
- El servidor escucha en el puerto **53**, TCP y UDP.
## 5.2
Práctica de configuración de un servidor DNS en Windows Server para una red local.
- **Zona de búsqueda directa**: traduce de nombre a IP. La **inversa**, de IP a nombre (registro **PTR**).
- Al crear la zona aparecen solos los registros **SOA** y **NS**.
- Con «Host nuevo» se crea un registro **A**; un **alias** da otro nombre a un equipo ya existente.
- «Zona principal» hace de maestro; en la práctica no se admiten actualizaciones dinámicas.
- Se comprueba con `nslookup`.
## 5.3
Un servicio de directorio guarda información sobre usuarios y recursos y permite encontrarla rápido.
- Frente a uno impreso, el digital se actualiza al momento y controla quién accede.
- **Centralizado** (un servidor) o **distribuido** (varios, con datos repartidos o replicados).
- LDAP se organiza en árbol, el **DIT**. **DN** es la ruta completa de una entrada y **RDN** cada parte.
- Toda entrada tiene `objectClass`; el **esquema** define objetos y atributos permitidos.
- Objetos **contenedor** (tienen otros dentro) y **hoja** (final de la rama).
! El libro dice que los directorios usan UDP y el DNS, TCP. En realidad LDAP va sobre TCP (puerto 389) y el DNS usa sobre todo UDP.
## 5.4
Instalación y configuración de **OpenLDAP**, el servicio de directorio en Linux.
- Requisitos: usuario root, **IP fija** y nombre de equipo.
- Se actualiza el sistema, se instalan los paquetes y se pone una contraseña de administración.
- La configuración está en un directorio base (`cn=config`), así que los cambios **no exigen reiniciar**; antes se usaba `slapd.conf`.
- Trae cuatro esquemas por defecto.
- Se controla con `service`: `start`, `stop`, `restart`, `status`.
## 5.5
Con los usuarios en LDAP, una sola base de cuentas sirve para toda la red.
- El paquete **`ldapscripts`** simplifica crear, modificar y borrar usuarios y grupos.
- Se instala con `sudo apt-get install ldapscripts` y se ajusta su fichero de configuración.
- La contraseña se guarda en `ldapscripts.passwd`.
- Permite crear usuarios **por lotes** desde un archivo de texto.

# 6
Documentar el código y controlar sus versiones: lo que hace posible trabajar en equipo y mantener un proyecto.
- La documentación se genera desde los comentarios: **JavaDoc** (Java) y **phpDocumentor** (PHP).
- Los comentarios de documentación empiezan por `/**` y usan etiquetas con `@`.
- El control de versiones guarda la historia y permite volver atrás.
- **Centralizado** (CVS, SVN) o **distribuido** (Git, Mercurial).
- En Git: modificar, preparar (`git add`) y confirmar (`git commit`).
## 6.1
Documentar es explicar qué hace el código, cómo se usa y por qué se hizo así.
- **Interfaz**: cómo se usa. Conviene pasarla a un **manual**.
- **Implementación**: cómo funciona por dentro. Basta con dejarla en el código.
- **Toma de decisiones**: por qué se eligió cada solución.
- Problema: si cambia el código, hay que actualizar el manual. Por eso se genera automáticamente.
## 6.2
Estas herramientas leen los comentarios del código y crean la documentación solas.
- **JavaDoc** para Java, **phpDocumentor** para PHP y **Doxygen** como alternativa.
- Se indica: carpeta del código, carpeta de salida, si es pública o interna y el formato (**HTML, PDF o XML**).
- El comentario **DocBlock** va justo antes del elemento que documenta.
- Marcas: `@param`, `@return`, `@author`, `@version`, `@deprecated` (no usar, quedará obsoleto), `@see`, `@link`.
- Con `@access private` no se genera documentación de ese elemento.
## 6.3
**JavaDoc** es el estándar para documentar clases Java y genera páginas HTML.
- El comentario empieza por `/**` y acaba en `*/`.
- Etiquetas **de bloque**: `@etiqueta`, tras la descripción. Etiquetas **inline**: `{@etiqueta}`, en cualquier parte del texto.
- Los indicadores no son obligatorios.
- En Eclipse: menú Project, opción Generate Javadoc.
- Las **plantillas** son trozos de código asociados a una palabra clave; se pueden crear propias.
## 6.4
Un sistema de control de versiones guarda cada cambio para poder recuperarlo, compararlo o unirlo con el de otros.
- **Repositorio**: donde se guarda todo. **Revisión**: una versión concreta. **Rama**: conjunto ordenado de revisiones. **Copia de trabajo**: lo que estás editando.
- **Conflicto**: varias personas cambian lo mismo. El sistema avisa, pero lo resuelves tú.
- Ciclo: descargar, modificar, actualizar, resolver conflictos y subir.
- **Local**: RCS, guarda parches. **Centralizado**: CVS y SVN; si cae el servidor, se para todo.
- **Distribuido**: Git y Mercurial; cada usuario tiene una copia completa.
## 6.5
**Git** es el sistema distribuido más usado. Nació en 2005 para el núcleo de Linux y es rápido incluso en proyectos enormes.
- Guarda **instantáneas** del proyecto y casi todo se hace en local. Verifica la integridad de cada cambio.
- Tres estados: **modificado**, **preparado** y **confirmado**.
- Tres zonas: directorio de trabajo, área de preparación y directorio de Git.
- Primero se configura: `git config --global user.name` y `user.email`.
- `git init` crea, `git clone` copia, `git add` prepara, `git commit` confirma.
