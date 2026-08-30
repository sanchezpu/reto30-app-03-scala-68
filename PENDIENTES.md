# Datos que hay que pedirle al hotel

La landing está terminada y funcionando. Estos son los datos que **no se han
podido verificar** y que aparecen en la página con el marcador
`{{PENDIENTE_CONFIRMAR}}`, bien visible, para que nadie los dé por buenos.

Ninguna cifra se ha inventado.

---

## 1. Bloqueantes — hoy se ven como marcador en la página

Son seis huecos visibles. Hasta que lleguen, la página muestra el marcador.

### Tarifas de las tres promociones

Las promociones están confirmadas como reales; **sus precios no**. El mockup
mostraba importes que no se han podido contrastar con ninguna fuente del hotel.

| Promoción | Qué falta | Dónde aparece |
|---|---|---|
| Escapada Romántica | tarifa «desde», por noche y moneda | tarjeta 1 de Promociones |
| Reserva Anticipada | el descuento exacto, o la tarifa «desde» | tarjeta 2 de Promociones |
| Estancia Ejecutiva | tarifa «desde», por noche y moneda | tarjeta 3 de Promociones |

**Además, por cada promoción hace falta saber:** si tiene fechas de vigencia,
si exige estancia mínima, y si se reserva por el motor con algún código o
mediante contacto directo. Ahora mismo el botón lleva al formulario de reserva.

### Bloque «Excelencia que nos respalda»

Tres cifras del mockup sin fuente:

| Dato del mockup | Qué haría falta |
|---|---|
| `4.8/5` valoración general | la nota real y **de qué plataforma** sale (Booking, Google, TripAdvisor) |
| `+3.000` huéspedes satisfechos | la cifra real y el periodo que cubre |
| `98%` recomendarían su estadía | el porcentaje real y de qué encuesta procede |

> Recomendación: publicar una valoración sin decir de dónde sale es frágil.
> Si viene de Booking o Google, conviene citar la plataforma y el número de
> reseñas. Si no hay una fuente citable, lo más limpio es **retirar el bloque**:
> la maquetación aguanta sin él.

### «15+ años de experiencia»

El mockup lo incluía en el bloque «Sobre nosotros». Como no se ha podido
confirmar el año de apertura, **ese dato se sustituyó** por tres que sí constan
en la web del hotel: `32` habitaciones, recepción `24/7` y `100 m` a la Zona G.

Si el hotel confirma el año de apertura, se puede recuperar.

---

## 2. Conviene confirmar — hoy la página usa el dato del sitio actual

Están publicados, pero merecen una revisión porque vienen de la web antigua.

| Dato | Lo que se está usando | Por qué revisarlo |
|---|---|---|
| Dirección | `CL 68 4A 69, Bogotá, 110231` | El mockup ponía «Calle 68 # 6-08», que **no coincide**. Se usa la del sitio actual. Hay que saber cuál es la buena. |
| Teléfonos | `+57 601 744 4154`, `+57 318 544 9057`, `+57 319 782 8360` | Confirmar cuál es el principal y cuál es el de WhatsApp. |
| WhatsApp | `+57 318 544 9057` | Se eligió por ser un móvil. **Confirmar que es el que atiende WhatsApp.** |
| Correo | `reservas@scala68.com` | ✔ del sitio actual |
| Gimnasio | «Convenio con Spinning Center Gym» | Confirmar que el convenio sigue vigente. |
| Parqueadero | «Disponible previa petición» | El sitio decía en un sitio «aparcamiento gratuito» y en otro «previa petición». Aclarar si es gratuito, de pago o concertado. |
| Salón de eventos | «Para reuniones, juntas y celebraciones» | Falta el **aforo real**. El texto antiguo hablaba de «un salón común para 10 personas», pero las fotos muestran montajes para 30–40. Son cosas distintas. |
| Aeropuerto | «25 minutos en coche» | ✔ del sitio actual. Confirmar si el traslado tiene coste. |

---

## 3. Habitaciones

El sitio actual solo tiene cargada **Habitación Estándar**, y su texto dice
«32 habitaciones estándar». La landing refleja exactamente eso.

El mockup, en cambio, mostraba **dos** tarjetas (Estándar y Twin) y el pie
listaba **cuatro** tipos (Estándar, Twin, Ejecutiva, Suite).

**Pregunta:** ¿el hotel tiene más de una categoría? Si las hay, hace falta por
cada una: nombre, tipo de cama, capacidad máxima, metros, amenidades propias y
fotos. La sección está preparada para crecer a varias tarjetas.

---

## 4. Fotografía

Falta material para dos cosas:

1. **Las cercanías.** El mockup pedía tarjetas con foto para Museo del Oro,
   Monserrate y Zona G. En el CDN del hotel **solo existe Plaza de Bolívar**;
   las demás fotos que había eran de la Catedral de Sal y el Parque Jaime Duque,
   justo las atracciones lejanas que había que retirar. Como no se usa banco de
   imágenes, esas tarjetas son tipográficas. Si el hotel consigue fotos propias
   o autoriza un banco de imágenes con licencia, se añaden.
2. **La fachada de noche o la entrada iluminada.** El hero usa una habitación
   porque no hay una toma buena del exterior. Una foto de fachada al atardecer
   le vendría muy bien a la portada.

---

## 5. Enlaces

Hay tres destinos que hoy apuntan al **sitio actual** (`scala68.com`), porque
esta landing es una sola página:

- «Ver la galería completa» y «Ver más fotos en la galería» → `gallery.html`
- «Política de privacidad» → `policies.html`

Si el sitio actual se va a retirar, hay que decidir a dónde van esos enlaces.

---

## 6. Contenido retirado, por si se quiere recuperar de otra forma

Lo que se quitó del sitio original y por qué:

| Qué | Motivo |
|---|---|
| «Escápate a un mundo de naturaleza y belleza» | No encaja con un hotel del sector empresarial. |
| Promociones de Linkin Park y Keane | Conciertos ya celebrados. |
| Parque Jaime Duque (Tocancipá), Laguna El Tabacal, Catedral de Sal | A horas de distancia; no ayudan a decidir dónde dormir. |
| «Mina de sal enferma» | Traducción automática rota de «Salt Mine». |
| El párrafo que mezclaba habitación y hotel | Separado en dos secciones: la habitación por un lado y los servicios por otro. |
