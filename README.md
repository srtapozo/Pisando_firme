# Pisando firme

Guía de clínica: agenda con avisos, protocolos, precios, contactos y dudas por revisar, con buscador.

- La página es `index.html`, con sus dibujos en `img/`. GitHub Pages la sirve desde `main`.
- Aquí no hay ningún dato. Lo que se apunta se guarda en cada dispositivo y se sincroniza cifrado con el código de cada persona. Sin ese código no se puede leer ni recuperar.
- Hoy: arriba, el paso a paso de Retiro (las líneas de una ficha de Protocolos se marcan mientras se hace; al terminar se apunta la fecha y se vacía) y el cuadre mensual de Chamberí. A Chamberí no se va: solo se cita y se cuadra el mes.
- Etiquetas (`etq`): las añade, cambia y quita ella; una tarea o nota lleva varias (`tags`). «Ambas» sale también al filtrar por Retiro o Chamberí. Las tareas se ordenan arrastrando; lo hecho va a un desplegable. Notas del día a la izquierda.
- Ajustes tiene un recuadro de notas libre (`bloc`), que se guarda solo.
- Sanidad (`papel`): cada papel puede tener varios recordatorios. Son tareas (`aviso`) con `papel` y `antes` (días de antelación): salen en Hoy, el calendario y Avisos. Si se borra el papel, se borran con él.
- Precios: «Igual» (`ig`) enseña el mismo precio en las dos clínicas sin borrar el otro. Clínicas (`clin`) va aparte de Contactos (`conta`).
- Precios tiene dos lados: Ambas y Chamberí (`so`: solo se hace allí; Chamberí es la primera columna, `a`). El buscador mira en los dos. La descarga pregunta: Ambas son todos los servicios; Solo Chamberí, todo lo que se hace allí.
- El post-it de encima de Avisos es `postit`.
- Las notas de cada precio se escriben en su columna (campo `n`). «Descargar» crea el PDF, el Excel y la imagen en el propio navegador, sin librerías; las notas salen solo si se marca. Precios tiene su propio buscador (`filtraP`): esconde filas, no cambia lo que se descarga.
- La cabecera cambia con la hora (`escena`). Sus acuarelas (`img/`) se pintan con `tools/pintar.js`. La persiana de Retiro sube al terminar el Inicio y baja con el Cierre.
- Registros sin ficha: `guias` (qué protocolo sigue cada paso a paso), `curso` (el que está a medias), `chk` (los terminados), `paso`, `mes` y `cfgmes` (cuadre de Chamberí) y `ord` (orden a mano).
- Ante la duda, preguntar antes de programar.
- No subir nunca copias de seguridad (`pisando-firme-*.json`), protocolos ni datos de pacientes: este repositorio es público.
