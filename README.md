# Hotel Scala 68 — landing

Migración de la página principal del Hotel Scala 68, en el centro de Bogotá, a
una landing propia bilingüe ES/EN. Sustituye la plantilla genérica de SiteMinder
Canvas que el hotel tenía.

## En vivo

https://app03.reto.icebergmarketingdigital.com

## Qué resuelve

- **Reserva real.** El formulario es un `GET` nativo contra
  `direct-book.com/properties/HotelScala68DIRECT`, el motor de SiteMinder que el
  hotel ya usa. Manda `check_in_date`, `check_out_date`, `number_adults` y
  `locale`. Funciona aunque no cargue el JavaScript.
- **SEO que antes no existía.** El sitio original tenía por título «Página de
  inicio» y las etiquetas `description`, `og:description` y `og:image` vacías:
  al compartirlo por WhatsApp no aparecía nada. Ahora hay título propio,
  descripción, Open Graph con imagen, Twitter Card, `canonical` y datos
  estructurados `Hotel` en JSON-LD.
- **Contenido limpio.** Fuera el subtítulo de naturaleza en un hotel de sector
  empresarial, las promociones de conciertos ya celebrados y las atracciones a
  horas de distancia. La habitación se separa de los servicios del hotel, que
  antes iban mezclados en el mismo párrafo.
- **Bilingüe de verdad**, con el idioma en `localStorage` y sin bloques a medias
  entre los dos idiomas.
- **Fotos ampliables** en un visor con teclado, **botón de WhatsApp** con
  mensaje prellenado según idioma y **revelado suave** al hacer scroll.

## Datos del hotel

Las tarifas de las promociones y las cifras de valoración salen del mockup y las
confirmó el cliente. Lo que aún falta por resolver —vigencia de las ofertas,
aforo del salón, tipos de habitación y algún dato de contacto— está en
**[PENDIENTES.md](PENDIENTES.md)**.

## Diseño

Sigue el mockup aprobado: carbón cálido, crema y dorado.

| Nombre | Hex | Papel |
|---|---|---|
| Carbón | `#17140F` | fondos oscuros y texto sobre claro |
| Crema | `#F7F4ED` | fondo dominante |
| Oro | `#B8935A` | acento sobre carbón y fondo de botón |
| Oro claro | `#D8BC8A` | detalles sobre carbón |
| Oro texto | `#7D5E2A` | acento sobre crema |
| Apagado | `#5C554B` · `#B0A899` | texto secundario, en tono sólido |

El acento va en dos tonos porque el dorado del mockup luce sobre el carbón
(6,3:1) pero se queda en 2,5:1 sobre el crema.

**Tipografías:** el mockup no las declaraba, así que se identificaron
visualmente. **Cormorant Garamond** para titulares y cifras — serif de contraste
alto y remates finos, la más cercana disponible en Google Fonts. **Jost** para
texto, interfaz y las versalitas de tracking amplio de los rótulos.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS v4 · lucide-react.
Sin backend. Las fotos salen del CDN imgix del hotel, redimensionadas por
parámetros de URL en lugar de descargar los originales.

## Desarrollo

```bash
npm install
npm run dev
npm run build     # el build siempre en local
./deploy.sh       # sube dist/ al servidor con intercambio atómico
```
