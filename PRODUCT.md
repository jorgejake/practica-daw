# DAW · Test del 3.er semestre

La misma app que la de Paula (mismo diseño, mismo motor de repaso), con las cuatro asignaturas del 3.er semestre de DAW en Ilerna.

Está publicada en https://jorgejake.github.io/practica-daw/ (GitHub Pages, rama `main`). Para actualizarla basta con regenerar los datos y hacer `git push`: la versión nueva de `sw.js` hace que los móviles la descarguen.

## Qué tiene

- **M06 Desarrollo web en entorno cliente**, **M07 Entorno servidor**, **M08 Despliegue de aplicaciones web** y **M09 Diseño de interfaces web**.
- Preguntas de los tests de Daypo que reúne la hoja de la clase (`tools/tests.mjs`), sin repetidas. Cada una dice de qué test sale y en cuántos aparece. Los tests marcados en la hoja llevan la etiqueta «Recomendado» (verde, 2.º semestre 25-26) o «Recomendado antes» (amarillo, semestres pasados).
- Preguntas nuevas escritas por Claude a partir de los libros de DAW, siempre marcadas, con la explicación y la página del libro.
- Cada pregunta de Daypo se coloca en un apartado del libro con un clasificador automático, por eso pone «apartado estimado».
- En Diseño, tres de los Daypo recomendados son de DAM: lo que no sale en el libro de DAW queda fuera de la práctica salvo que se active en Ajustes.
- Los Daypo los hacen alumnos y a veces tienen la respuesta mal: si una pregunta parece dudosa, se puede apartar.

## Cómo se regenera

```
node tools/fetch-daypo.mjs <carpeta>            # baja los tests de Daypo
node tools/parse-daypo.mjs <carpeta>/xml        # → content/daypo-*.json e imágenes
node tools/book.mjs <carpeta con los PDF en texto>  # → content/libro-*.json (no se publica)
node tools/classify.mjs                         # → content/temas-*.json
node tools/build-data.mjs                       # → data/*.json y la versión de sw.js
```

Los resúmenes de temas y apartados están en `content/resumen-*.md` (`# 1` tema, `## 1.1` apartado, `> ` explicación para quien no sabe nada, una línea de esencia, `- ` claves, `! ` avisos cuando el libro está desfasado). El generador falla si falta alguno. Las siglas se explican en `content/glosario.txt` y salen solas en cada resumen que las usa; si un resumen usa una sigla sin explicar, el generador falla.

El porqué de cada respuesta está en `content/porque-*.txt`, una línea por pregunta (o por grupo de preguntas repetidas): `id[, id] | por qué es esa y por qué no las otras !! aviso opcional`, con `` `código` ``, `**negrita**` y `*cursiva*`. El aviso se usa si la respuesta del test es dudosa o está desfasada. Nunca nombrar las opciones por letra o posición, porque se barajan. El generador falla si falta alguna.

Al fallar se explica también el error: qué es la opción marcada y por qué no vale. Está en `content/error-*.txt`: `id ~n texto ~n texto` (n es la posición de la opción en `data/*.json`), `id << otro-id` si las opciones son las mismas, y `= opción | texto` para una opción que se repite en muchas preguntas. «Todas» y «ninguna» tienen un texto general. El generador falla si alguna opción equivocada se queda sin explicación.

Las preguntas de Claude están en `content/claude-*.json` (la buena va primero; el generador las baraja). Para corregir el apartado de una pregunta de Daypo, se añade en `content/ajustes-temas.json` (`id → apartado`, o `null` para dejarla fuera del libro).

El perfil en la nube está desactivado (`js/config.js` vacío): necesitaría su propia tabla.
