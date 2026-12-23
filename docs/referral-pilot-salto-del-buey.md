# Piloto de referidos: Salto del Buey

Issue: [#80](https://github.com/LEstebanR/roadmapcol/issues/80). Preparado el 2026-12-22.

**Estado: preparado, sin ejecutar. No se ha contactado a nadie.**

## Antes de enviar

El piloto no empieza hasta completar esta lista:

- [ ] #78 publicado en producción.
- [ ] Los tres alojamientos aprobados por el usuario.
- [ ] Foto elegida, con propiedad y autorización confirmadas.
- [ ] Canal de contacto de Black Sheep: `[PENDIENTE]`
- [ ] Medición de visitas con UTM comprobada: `[PENDIENTE]`
- [ ] Medición de clics a WhatsApp comprobada: `[PENDIENTE]`

### Datos del tour

Son los de la ficha, que es toda la información disponible:

- **Precio base:** «$120 / person». El texto visible no indica la moneda.
- **Duración:** «8 hours».
- **Transporte:** «Private transportation to and from». La ficha no da punto ni hora de recogida, así que los mensajes tampoco.

## Alojamientos

Propuesta pendiente de aprobación del usuario. Los tres están en El Poblado. Las fuentes demuestran que recomiendan o gestionan excursiones, no que quieran trabajar con Road Map Col.

### 1. Vida Hostel

- **Fuente:** [página de tours del hostal](https://vidahostel.com/tours/).
- **Qué demuestra:** el hostal organiza y coordina tours para sus huéspedes, entre ellos Guatapé de día completo, café y parapente. Se reservan en recepción o por WhatsApp.
- **Por qué encaja:** ya ofrece naturaleza y aventura, y en su página no aparece Salto del Buey. Sería una opción distinta de Guatapé y del parapente.
- **Riesgo:** vende sus propios tours y puede preferir operadores con los que ya trabaja.
- **Canal público:** WhatsApp de su [página de contacto](https://vidahostel.com/contacto/).

### 2. Black Sheep Hostel

- **Fuente:** [ficha del hostal en Hostelworld](https://www.hostelworld.com/hostels/p/13579/black-sheep-hostel-medellin/).
- **Qué demuestra:** el hostal ayuda a reservar parapente y viajes a Guatapé, Santa Fe de Antioquia y Río Claro. La ficha tiene reseñas de estancias de diciembre de 2026.
- **Por qué encaja:** el hostal ya gestiona excursiones fuera de la ciudad y actividades de aventura. La ficha dice que la mayoría de las empresas recogen en el hostal, y la ficha del tour incluye transporte privado de ida y vuelta.
- **Riesgo:** la fuente es una plataforma de reservas; no se encontró un sitio oficial que funcionara.
- **Canal público:** `[PENDIENTE]`. Confirmarlo, o visitar la recepción.

### 3. Viajero Medellín

- **Fuente:** [página del hostal](https://www.viajerohostels.com/en/destinations/colombia/viajero-medellin-hostel).
- **Qué demuestra:** su itinerario sugerido recomienda una visita guiada a la Comuna 13, una salida de naturaleza o seguir a Guatapé, y menciona la excursión de un día.
- **Por qué encaja:** Salto del Buey puede concretar esa «nature outing» del tercer día, que la página no asocia a ningún lugar.
- **Riesgo:** es una cadena, así que la decisión puede no ser local. Además, tiene hostal propio en Guatapé y puede priorizarlo. Es la evidencia más débil de las tres: recomienda planes, pero no muestra que venda excursiones de terceros.
- **Canal público:** correo de la sede, publicado en la misma página.

### Descartados

- **[Casa Kiwi](https://www.casakiwihostel.com/):** su propia agencia ya vende «Waterfall & ziplining», un producto que compite directamente.
- **[Los Patios](https://lospatioshb.com/):** su sitio enlaza a una agencia que vende [tirolesa, cascada y escalada en roca](https://top10toursinmedellin.com/product/zip-line-and-rock-wall-climb/).

## Enlaces

| Aliado             | Enlace                                                                                                                            |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Vida Hostel        | `https://roadmapcol.com/tours/salto-del-buey?utm_source=vida-hostel&utm_medium=referral&utm_campaign=salto-del-buey-pilot`        |
| Black Sheep Hostel | `https://roadmapcol.com/tours/salto-del-buey?utm_source=black-sheep-hostel&utm_medium=referral&utm_campaign=salto-del-buey-pilot` |
| Viajero Medellín   | `https://roadmapcol.com/tours/salto-del-buey?utm_source=viajero-medellin&utm_medium=referral&utm_campaign=salto-del-buey-pilot`   |

`utm_source` identifica al negocio. No añadas nombres, teléfonos ni correos de huéspedes o empleados.

Comprobado el 2026-12-22 en producción: los tres responden HTTP 200 y conservan los tres parámetros, también al entrar por `www`, que redirige una vez. Repite la prueba después de publicar #78.

## Mensajes

Adjunta solo una foto autorizada.

### Vida Hostel

> Hola, equipo de Vida Hostel. Les escribo de Road Map Col, hacemos tours en Antioquia.
>
> Vi en su página que coordinan Guatapé, café y parapente para sus huéspedes. Nosotros vamos al Salto del Buey, con caminata a la cascada y canopy. Puede servirles para quien ya fue a Guatapé o busca otro plan de aventura.
>
> Precio base: $120 por persona. Duración: 8 horas. Incluye transporte privado de ida y vuelta.
>
> Aquí está la información completa: https://roadmapcol.com/tours/salto-del-buey?utm_source=vida-hostel&utm_medium=referral&utm_campaign=salto-del-buey-pilot
>
> ¿Les parece útil para sus huéspedes? Si es así, pueden compartir el enlace en recepción o por WhatsApp. Si ya tienen un operador para este plan, también me ayuda saberlo.

### Black Sheep Hostel

En inglés, porque su ficha lo presenta como un hostal neozelandés y colombiano. Si contesta el equipo local, sigue en español.

> Hi Black Sheep team, I'm writing from Road Map Col. We run tours around Antioquia.
>
> I saw on Hostelworld that you help guests book paragliding and trips to Guatapé and Río Claro. We go to Salto del Buey, with a hike to the waterfall and a zipline. It could suit guests who want a day outdoors beyond Guatapé.
>
> Base price: $120 / person. Duration: 8 hours. Private transportation to and from is included.
>
> Full details: https://roadmapcol.com/tours/salto-del-buey?utm_source=black-sheep-hostel&utm_medium=referral&utm_campaign=salto-del-buey-pilot
>
> Would this be useful for your guests? If so, feel free to share the link at reception. And if something is missing for you to recommend it, I'd like to know.

### Viajero Medellín

> Hola, equipo de Viajero Medellín. Les escribo de Road Map Col, hacemos tours en Antioquia.
>
> En su itinerario de Medellín sugieren una salida de naturaleza para el tercer día. El Salto del Buey puede ser una opción concreta: caminata a la cascada y canopy.
>
> Precio base: $120 por persona. Duración: 8 horas. Incluye transporte privado de ida y vuelta.
>
> Aquí está la información completa: https://roadmapcol.com/tours/salto-del-buey?utm_source=viajero-medellin&utm_medium=referral&utm_campaign=salto-del-buey-pilot
>
> ¿Quién decide qué planes externos se recomiendan a los huéspedes, la sede o la cadena? Si les parece útil, pueden compartir el enlace en recepción.

### Reglas de contacto

- Contacto manual, un mensaje por alojamiento.
- No pedir reseñas ficticias ni ofrecer beneficios a cambio de enlaces.
- Si no responden, un solo recordatorio a los 7 días. Si dicen que no, registrar y cerrar.

## Fotos candidatas

Todas están ya en la ficha y respondieron HTTP 200. **Ninguna está autorizada todavía:** falta que el usuario confirme que es propia y que las personas reconocibles aceptan este uso.

| Foto                                                                                                                                    | Contenido                       | Uso sugerido                                                                                                                             | Propia        | Autorizada    |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------- |
| [IMG_4391](https://res.cloudinary.com/lesteban/image/upload/v1749350819/roadmapcol/saltodelbuey/IMG_4391_qhyamk.png)                    | Cascada, sin personas           | Vida Hostel. Recortar las franjas negras.                                                                                                | `[PENDIENTE]` | `[PENDIENTE]` |
| [canopy](https://res.cloudinary.com/lesteban/image/upload/v1771547745/roadmapcol/saltodelbuey/canopy__owsi02.jpg)                       | Dos personas en el canopy       | Black Sheep                                                                                                                              | `[PENDIENTE]` | `[PENDIENTE]` |
| [DJI_20241127](https://res.cloudinary.com/lesteban/image/upload/v1749350820/roadmapcol/saltodelbuey/DJI_20241127_125105_379_i0fqid.jpg) | Selfie de grupo ante la cascada | Viajero. Varias caras reconocibles y alguien que parece menor: requiere permiso de todos y de su acudiente. Si no lo hay, usar IMG_4391. | `[PENDIENTE]` | `[PENDIENTE]` |
| [DJI_20241231](https://res.cloudinary.com/lesteban/image/upload/v1749350821/roadmapcol/saltodelbuey/DJI_20241231_123801_426_ufpq0n.jpg) | Selfie de una persona con casco | Alternativa                                                                                                                              | `[PENDIENTE]` | `[PENDIENTE]` |

Se excluyen las de vía ferrata, hamacas y picnic porque muestran extras de pago, no el tour base. La de hamacas, además, muestra un lago con árboles sin hojas y parece de archivo: conviene revisar su origen.

## Registro

### Respuestas y colocaciones

No anotes nombres ni teléfonos de empleados o huéspedes.

| Aliado             | Fecha de envío | Canal | Recordatorio | Respuesta (sí / no / sin respuesta) | Motivo o pregunta | Enlace colocado (sí / no) | Dónde | Fecha de colocación | Prueba (URL o foto) |
| ------------------ | -------------- | ----- | ------------ | ----------------------------------- | ----------------- | ------------------------- | ----- | ------------------- | ------------------- |
| Vida Hostel        |                |       |              |                                     |                   |                           |       |                     |                     |
| Black Sheep Hostel |                |       |              |                                     |                   |                           |       |                     |                     |
| Viajero Medellín   |                |       |              |                                     |                   |                           |       |                     |                     |

### Revisión a los 28 días

- Inicio (primer mensaje enviado): `____-__-__`
- Revisión (inicio + 28 días): `____-__-__`
- Medición de visitas verificada: sí / no. Herramienta: `____`
- Medición de clics a WhatsApp verificada: sí / no. Herramienta: `____`

| Aliado             | Días con enlace activo | Visitas referidas | Clics a WhatsApp | Reservas confirmadas | Resultado |
| ------------------ | ---------------------- | ----------------- | ---------------- | -------------------- | --------- |
| Vida Hostel        |                        |                   |                  |                      |           |
| Black Sheep Hostel |                        |                   |                  |                      |           |
| Viajero Medellín   |                        |                   |                  |                      |           |

Cómo rellenarla:

- Si una medición no está verificada, escribe «no medido», no `0`.
- Un clic a WhatsApp no es una reserva. Anota reservas solo con confirmación.
- El mensaje de WhatsApp no incluye la UTM. Para atribuir una reserva, pregunta al viajero dónde vio el tour.
- Un enlace compartido sin UTM no se puede atribuir al aliado.

Resultado por aliado:

- **Con señal:** hubo visitas referidas medidas. Anota la cifra, sin extrapolar.
- **Sin señal:** el enlace estuvo activo los 28 días, la medición funcionaba y no hubo visitas.
- **Sin datos suficientes:** no hubo colocación, estuvo activa menos de 28 días o la medición no estaba verificada.

Si aplica el último caso, registra:

> Sin datos suficientes para [aliado]. Motivo: [sin respuesta / sin colocación / menos de 28 días / medición no verificada]. No se concluye si el canal funciona. Siguiente paso: [ampliar hasta fecha / corregir medición / cerrar].

Decisión final: continuar / ampliar / cerrar. Motivo: `____`

## Nota sobre la medición

El código carga Google Tag Manager y Vercel Analytics, y envía a GTM la ruta con sus parámetros. No contiene un evento propio para los clics a WhatsApp. Puede haber uno configurado dentro de GTM; no se revisó.
