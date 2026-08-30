# Datos que hay que pedirle al hotel

La landing está terminada y funcionando, y **ya no queda ningún marcador**: las
cifras del mockup están publicadas por confirmación del cliente.

Lo que sigue es el detalle de qué se publicó, el único dato que conviene
verificar y lo que aún falta por resolver.

---

## 1. Confirmado por el cliente — ya publicado

Estos datos venían del mockup y **el cliente los ha dado por buenos**. Ya están
en la página, sin marcadores.

| Dónde | Valor publicado |
|---|---|
| Escapada Romántica | Desde $420.000 COP / noche |
| Reserva Anticipada | Hasta 15% de descuento |
| Estancia Ejecutiva | Desde $380.000 COP / noche |
| Valoración general | 4.8/5 ★★★★★ |
| Huéspedes satisfechos | +3.000 |
| Recomendarían su estadía | 98% |

### ⚠️ Un dígito que conviene revisar

El tercer precio del mockup no era legible con certeza ni ampliándolo al
máximo: la imagen original mide 724 px de ancho y ese importe queda en el
límite del suavizado. Se leía **`$?80.000`**, con el primer dígito entre **1** y
**3**. Se publicó **$380.000**, por coherencia con la Escapada Romántica
($420.000) y porque una Estancia Ejecutiva a $180.000 quedaría a menos de la
mitad.

**Es el único dato de la página que conviene verificar contra la fuente
original.** Si son $180.000, se corrige en un minuto.

### Y sobre las tres cifras de excelencia

Están publicadas tal como pediste. Dos apuntes que valen para más adelante:

- Una valoración gana credibilidad si dice **de dónde sale** («4.8/5 en
  Booking», «según 430 reseñas en Google»). Ahora aparece sin atribución.
- Si alguna cifra viniera de una encuesta interna, conviene poder respaldarla
  si alguien pregunta.

### Falta el detalle operativo de cada promoción

Los precios ya están, pero para que las ofertas funcionen de verdad hace falta
saber, de cada una: **vigencia**, si exige **estancia mínima**, y si se reserva
por el motor con algún **código** o por contacto directo. Hoy los tres botones
llevan al formulario de reserva general.

### «15+ años de experiencia»

El mockup lo incluía en «Sobre nosotros». Como no consta el año de apertura, ese
hueco se rellenó con tres datos que sí figuran en la web del hotel: **32**
habitaciones, recepción **24/7** y **100 m** a la Zona G. Si confirmas el año de
apertura, se recupera el dato original.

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
