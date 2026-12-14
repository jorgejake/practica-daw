// Los tests de Daypo que usa la app, por asignatura, con el nombre que tienen en la hoja de la clase.
// rec: 'now' = fondo verde (lo recomiendan quienes acaban de hacer el examen, 2.º semestre 25-26);
//      'past' = fondo amarillo (lo recomendaban en semestres pasados, 1.er semestre 25-26).
export const TESTS = {
  cliente: [
    { slug: 'entorno-cliente-ilerna-modelo-examen', title: 'Entorno cliente', when: 'Mayo 2026', ym: '2026-05' },
    { slug: 'entorno-cliente-26', title: 'Entorno cliente 26', when: 'Enero 2026', ym: '2026-01' },
    { slug: 'dwec-preguntas-examen', title: 'DWEC 1S2526', when: '1.er semestre 25-26', ym: '2026-01' },
    { slug: 'desarollo-web-entorno-cliente-examen-2025', title: 'Recopilatorio examen 2025', when: '2025', ym: '2025-06', rec: 'now' },
    { slug: 'dwec-2022', title: 'Desarrollo web 2022', when: '2022', ym: '2022-06' },
  ],
  servidor: [
    { slug: 'desarrollo-web-entorno-servidor-53', title: 'Entorno servidor', when: 'Enero 2026', ym: '2026-01' },
    { slug: 'desarrollo-web-entorno-servidor-54', title: 'Entorno servidor sin código', when: 'Enero 2026', ym: '2026-01' },
    { slug: 'entorno-servidor-26', title: 'Entorno servidor 26', when: 'Enero 2026', ym: '2026-01' },
    { slug: 'dwes-preguntas-examen', title: 'DWES preguntas examen', when: '1.er semestre 25-26', ym: '2026-01' },
    { slug: 'desarrollo-web-entorno-servidor-examen-2025', title: 'Examen 2025', when: '2025', ym: '2025-06' },
  ],
  despliegue: [
    { slug: 'despliegue-aplicaciones-web-uf2-examen-ilerna', title: 'Examen + recuperación UF2', when: 'Junio 2026', ym: '2026-06' },
    { slug: 'despliegue-ilerna-modelo-examen', title: 'Despliegue Ilerna', when: 'Mayo 2026', ym: '2026-05' },
    { slug: 'despliegue-app-web-examen-mayo-2026', title: 'Examen despliegue', when: 'Mayo 2026', ym: '2026-05' },
    { slug: 'examen-despliegue-enero-2026', title: 'Examen despliegue', when: 'Enero 2026', ym: '2026-01' },
    { slug: 'despliegue-preguntas-examen', title: 'Preguntas de examen', when: 'Enero 2026', ym: '2026-01' },
    { slug: 'despliegue-nuevas', title: 'Recopilación de nuevas', when: 'Enero 2026', ym: '2026-01' },
    { slug: 'despliegue-aplicaciones-web-68', title: 'Despliegue apps web', when: 'Enero 2026', ym: '2026-01' },
    { slug: 'modelo-examen-despliegue-servidor', title: 'Modelo de examen', when: 'Diciembre 2024', ym: '2024-12' },
    { slug: 'despliegue-aplicaciones-modelos-examen', title: 'Correcciones al modelo de 138', when: 'Diciembre 2024', ym: '2024-12' },
    { slug: 'despliegue-app-web', title: 'Despliegue app web', when: 'Enero 2022', ym: '2022-01' },
  ],
  diseno: [
    { slug: 'diseno-interfaces-ilerna-modelo-examen', title: 'Modelo de examen', when: 'Mayo 2026', ym: '2026-05' },
    { slug: 'diseno-ilerna', title: 'Diseño examen 2025', when: 'Mayo 2025', ym: '2025-05' },
    { slug: 'ilerna-desarrollo-interfaces-2025', title: 'Preguntas aleatorias', when: '2025', ym: '2025-04', rec: 'past' },
    { slug: 'desarrollo-interfaces-dam-ilerna-creado-2025', title: 'Recopilatorio de preguntas', when: '2025', ym: '2025-04', rec: 'past' },
    { slug: 'desarrollo-interface-dam-2025', title: 'Recopilatorio Daypos', when: '2025', ym: '2025-04', rec: 'past' },
    { slug: 'diseno-interfaces-web-10', title: 'Diseño de interfaces web', when: 'Enero 2022', ym: '2022-01' },
    { slug: 'diseno-interfaces-web-modelos-examenes-ilerna', title: 'Modelos de examen', when: 'Mayo 2021', ym: '2021-05' },
  ],
};
