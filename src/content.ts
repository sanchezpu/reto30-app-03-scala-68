// Todo el contenido de la página, en los dos idiomas.
// Regla: ningún bloque queda mezclado. Cada string existe en es y en en.
//
// Las tarifas de las promociones y las cifras del bloque de excelencia las
// confirmó el cliente y salen del mockup aprobado.

export type Lang = 'es' | 'en'

/** Motor de reservas real del hotel (SiteMinder).
 *  Los nombres de los parámetros salen del propio widget del sitio actual:
 *  check_in_date / check_out_date en YYYY-MM-DD, number_adults, locale. */
export const BOOKING_ACTION = 'https://direct-book.com/properties/HotelScala68DIRECT'

/** CDN de imágenes del hotel. Se sirven redimensionadas por parámetros,
 *  nunca el original pesado. */
const CDN = 'https://webbox.imgix.net/images/ohbjjybqcrrgcqag/'

export function img(
  file: string,
  w: number,
  h?: number,
  opts: { q?: number; crop?: string } = {},
) {
  const p = new URLSearchParams({
    auto: 'format,compress',
    fit: 'crop',
    crop: opts.crop ?? 'entropy',
    w: String(w),
    q: String(opts.q ?? 50),
  })
  if (h) p.set('h', String(h))
  return CDN + file + '?' + p.toString()
}

export const PHOTOS = {
  heroCuarto: 'bafec4ab-f98e-47d0-b461-365a0dfaf93c.jpg',
  fachada: 'bbd12ece-dfdd-4721-a809-080a1ec0ad38.jpg',
  letrero: '26bc92ab-4641-4542-a1de-7a513ec3fb0b.jpg',
  recepcion: 'a8d556ac-4033-47fe-b3f2-bc53c0e52da7.jpg',
  lobby: 'a6e5bc5f-e070-4bc0-a27a-264afb244dc8.jpg',
  estar: '5d79e7d6-2c20-4420-a0a5-d0d26aac3579.jpg',
  cuarto1: '82d10072-2d71-4a90-bcdb-a6ad7ec467e2.jpg',
  cuarto2: '7ce08fbb-069b-4f70-a903-84a53652aeff.jpg',
  cuarto3: '14009877-c39d-4701-9a4a-9d863a47228b.jpg',
  cuarto4: '7e99dbc6-d54e-484e-8abb-35e4e6ea91e4.jpg',
  bano: 'de14b893-3165-455e-a67e-3f695954a62e.jpeg',
  toallas: 'a4ce8781-f28f-4f4f-9abf-217ef65dae7d.jpg',
  amenities: 'ba1ccdb6-1515-40da-b37c-a24da6f441fd.jpg',
  comedor: '09541ae6-9110-4820-82d8-8e302ab825b2.jpg',
  comedor2: '06d8135a-5177-4103-94f3-476644da4824.jpg',
  desayuno: '465b0420-1c7a-448e-a0d6-61a6bb130fc3.jpg',
  buffet: 'f978508f-83c2-4a6d-bafe-d655dc768203.jpg',
  pandebono: '68d2c1f4-91f1-438d-9df5-38adcd47cac9.jpg',
  cafe: 'beb4a031-cbaa-450a-b035-24133f458adf.jpg',
  salon: 'e25889c6-b52d-4d78-ab45-eeeb7c31435e.jpg',
  salonBanquete: 'cf54336d-6abe-4279-b3ff-29ddd188c20a.jpg',
  salonJuntas: 'c73278a4-1600-4f45-a973-7f86dd546602.jpg',
  negocios: 'f3afd218-dc7e-4e70-94e7-fcde863a9cfb.jpg',
  plazaBolivar: '8730a4ab-4808-4192-9273-3da6399e820d.jpg',
} as const

/** El hero es el LCP y se precarga desde index.html. Estas URLs tienen que
 *  salir idénticas a las del `<link rel="preload">`, o el navegador se baja
 *  la imagen dos veces. */
export const HERO = {
  src: img(PHOTOS.heroCuarto, 1600, 900, { q: 46 }),
  srcSet: [
    img(PHOTOS.heroCuarto, 640, 760, { q: 46 }) + ' 640w',
    img(PHOTOS.heroCuarto, 1100, 800, { q: 46 }) + ' 1100w',
    img(PHOTOS.heroCuarto, 1600, 900, { q: 46 }) + ' 1600w',
  ].join(', '),
}

export const HOTEL = {
  nombre: 'Hotel Scala 68',
  marca1: 'HOTEL',
  marca2: 'SCALA 68',
  calle: 'CL 68 4A 69',
  ciudad: 'Bogotá, Cundinamarca, Colombia',
  habitaciones: 32,
  telefonos: [
    { label: '+57 601 744 4154', href: 'tel:+576017444154' },
    { label: '+57 318 544 9057', href: 'tel:+573185449057' },
    { label: '+57 319 782 8360', href: 'tel:+573197828360' },
  ],
  whatsappNumero: '573185449057',
  correo: 'reservas@scala68.com',
  mapa:
    'https://maps.google.com/?q=Hotel+Scala+68+CL+68+4A+69,+Bogot%C3%A1,+110231,+Colombia&ll=4.65072900,-74.05600610',
  facebook: 'https://www.facebook.com/share/UTNw7sKefMwYCQzg/?mibextid=qi2Omg',
  instagram: 'https://www.instagram.com/hscala68?igsh=aTJwMzJidnJva2Vi',
  /** El sitio actual sigue en pie: lo que esta landing no cubre, enlaza allí. */
  sitio: {
    galeria: 'https://www.scala68.com/es/gallery.html',
    galeriaEn: 'https://www.scala68.com/gallery.html',
    politicas: 'https://www.scala68.com/es/policies.html',
    politicasEn: 'https://www.scala68.com/policies.html',
    salon: 'https://www.scala68.com/es/salon.html',
    salonEn: 'https://www.scala68.com/salon.html',
  },
} as const

/** Cercanías reales, con el tiempo y el modo verificables. Se han quitado las
 *  atracciones que el sitio original listaba a horas de distancia. */
type Cerca = { min: number; modo: 'pie' | 'carro'; es: string; en: string; dEs: string; dEn: string }

export const CERCANIAS: Cerca[] = [
  {
    min: 2, modo: 'pie',
    es: 'Zona G', en: 'Zona G',
    dEs: 'Gastronomía, cafés y vida nocturna a 100 metros.',
    dEn: 'Dining, cafés and nightlife 100 metres away.',
  },
  {
    min: 5, modo: 'pie',
    es: 'Avenida Chile y Calle 72', en: 'Avenida Chile and Calle 72',
    dEs: 'El principal sector empresarial de Bogotá.',
    dEn: 'Bogotá’s main business district.',
  },
  {
    min: 15, modo: 'carro',
    es: 'Museo del Oro', en: 'Gold Museum',
    dEs: 'La mayor colección de orfebrería prehispánica.',
    dEn: 'The largest pre-Hispanic goldwork collection.',
  },
  {
    min: 20, modo: 'carro',
    es: 'Plaza de Bolívar', en: 'Plaza de Bolívar',
    dEs: 'Historia y arquitectura en el corazón de la ciudad.',
    dEn: 'History and architecture at the heart of the city.',
  },
  {
    min: 25, modo: 'carro',
    es: 'Monserrate', en: 'Monserrate',
    dEs: 'Vistas de toda Bogotá desde 3.152 metros.',
    dEn: 'Views over all of Bogotá from 3,152 metres.',
  },
  {
    min: 25, modo: 'carro',
    es: 'Aeropuerto El Dorado', en: 'El Dorado airport',
    dEs: 'La recepción organiza el traslado.',
    dEn: 'The front desk arranges the transfer.',
  },
]

/** Una sola categoría: es lo único que el hotel tiene cargado y lo que dice
 *  su propio texto («32 habitaciones estándar»). */
export const HABITACION = {
  principal: PHOTOS.cuarto1,
  fotos: [PHOTOS.cuarto2, PHOTOS.cuarto3, PHOTOS.bano, PHOTOS.toallas] as const,
  es: {
    nombre: 'Habitación Estándar',
    meta: 'Para una o dos personas · 32 habitaciones',
    texto:
      'Pensada para el viaje de trabajo y para el de placer: cama amplia, escritorio y un baño privado con ducha, secador y amenities. Silencio de verdad en pleno sector empresarial.',
    amenidades: [
      'TV de pantalla plana con cable', 'Wi-Fi de cortesía', 'Caja de seguridad',
      'Plancha', 'Escritorio', 'Baño privado con ducha', 'Secador de pelo',
      'Amenities y toallas', 'Habitación sin humo',
    ],
  },
  en: {
    nombre: 'Standard Room',
    meta: 'For one or two guests · 32 rooms',
    texto:
      'Built for the work trip and the leisure one alike: a generous bed, a desk, and a private bathroom with shower, hair dryer and amenities. Genuine quiet in the middle of the business district.',
    amenidades: [
      'Flat-screen TV with cable', 'Complimentary Wi-Fi', 'In-room safe',
      'Iron', 'Desk', 'Private bathroom with shower', 'Hair dryer',
      'Amenities and towels', 'Non-smoking',
    ],
  },
}

/** Nombres, textos y tarifas confirmados por el cliente sobre el mockup. */
export const PROMOCIONES = [
  {
    foto: PHOTOS.estar,
    es: {
      nombre: 'Escapada Romántica',
      texto: 'Sorprende a quien amas con detalles especiales y una experiencia única.',
      precio: 'Desde $420.000 COP / noche',
    },
    en: {
      nombre: 'Romantic Getaway',
      texto: 'Surprise someone you love with special touches and a stay to remember.',
      precio: 'From $420,000 COP / night',
    },
  },
  {
    foto: PHOTOS.cuarto3,
    es: {
      nombre: 'Reserva Anticipada',
      texto: 'Reserva con tiempo y disfruta de tarifas preferenciales.',
      precio: 'Hasta 15% de descuento',
    },
    en: {
      nombre: 'Book Early',
      texto: 'Book ahead and enjoy preferential rates.',
      precio: 'Up to 15% off',
    },
  },
  {
    foto: PHOTOS.negocios,
    es: {
      nombre: 'Estancia Ejecutiva',
      texto: 'Comodidad, conectividad y beneficios para tu viaje de negocios.',
      precio: 'Desde $380.000 COP / noche',
    },
    en: {
      nombre: 'Executive Stay',
      texto: 'Comfort, connectivity and perks for your business trip.',
      precio: 'From $380,000 COP / night',
    },
  },
]

/** Mosaico de la galería: solo fotos reales del hotel. */
export const GALERIA = [
  PHOTOS.cuarto1, PHOTOS.fachada, PHOTOS.comedor, PHOTOS.salon, PHOTOS.recepcion,
  PHOTOS.desayuno, PHOTOS.cuarto3, PHOTOS.bano, PHOTOS.letrero, PHOTOS.lobby,
] as const

export const T = {
  es: {
    saltar: 'Saltar al contenido',
    nav: {
      inicio: 'Inicio',
      habitaciones: 'Habitaciones',
      experiencias: 'Experiencias',
      promociones: 'Promociones',
      galeria: 'Galería',
      ubicacion: 'Ubicación',
      contacto: 'Contacto',
      reservar: 'Reservar ahora',
      menu: 'Abrir menú',
      cerrar: 'Cerrar menú',
    },
    idioma: { titulo: 'Idioma' },
    whatsapp: {
      mensaje: 'Hola, deseo más información del hotel',
      etiqueta: 'Escríbenos por WhatsApp',
    },
    galeriaVisor: {
      abrir: 'Ampliar imagen',
      cerrar: 'Cerrar',
      anterior: 'Imagen anterior',
      siguiente: 'Imagen siguiente',
      de: 'de',
    },
    hero: {
      titulo1: 'Elegancia serena',
      titulo2: 'en el corazón de',
      titulo3: 'Bogotá.',
      sub: 'Un refugio de confort y diseño pensado para que vivas una experiencia excepcional, con la calidez que nos caracteriza.',
      cta: 'Descubrir el hotel',
      alt: 'Habitación del Hotel Scala 68 con luz cálida',
    },
    reserva: {
      titulo: 'Consulta disponibilidad',
      llegada: 'Llegada',
      salida: 'Salida',
      huespedes: 'Huéspedes',
      unoHuesped: '1 huésped',
      nHuespedes: (n: number) => n + ' huéspedes',
      enviar: 'Ver disponibilidad',
      nota: 'Mejor tarifa garantizada reservando en el sitio oficial del hotel.',
      abre: 'se abre en una pestaña nueva',
    },
    ventajas: [
      { t: 'Desayuno incluido', d: 'Buffet cada mañana.' },
      { t: 'Recepción 24 horas', d: 'Atención cálida, siempre.' },
      { t: 'Wi-Fi de cortesía', d: 'En todo el hotel.' },
      { t: 'Ubicación privilegiada', d: 'La Zona G a 100 metros.' },
    ],
    habitaciones: {
      rotulo: 'Habitaciones',
      titulo1: 'Descansa con',
      titulo2: 'estilo y confort',
      bajada: 'Espacios diseñados para tu bienestar, con detalles que marcan la diferencia.',
      cta: 'Ver disponibilidad y tarifas',
      todas: 'Ver la galería completa',
    },
    sobre: {
      rotulo: 'Sobre nosotros',
      titulo1: 'Hospitalidad que',
      titulo2: 'te hace sentir en casa',
      p1: 'En Hotel Scala 68 combinamos atención personalizada y una ubicación estratégica para que disfrutes de Bogotá al máximo, ya vengas por trabajo o por placer.',
      p2: 'A cinco minutos a pie de la Avenida Chile y la Calle 72, en el principal sector empresarial de la ciudad, y a cien metros de la Zona G. La recepción no cierra nunca y organiza el traslado al aeropuerto, a veinticinco minutos en coche.',
      datos: [
        { n: '32', l: 'Habitaciones' },
        { n: '24/7', l: 'Recepción abierta' },
        { n: '100 m', l: 'A la Zona G' },
      ],
    },
    servicios: {
      rotulo: 'Servicios',
      titulo: 'Todo lo que el hotel pone de su parte',
      lista: [
        { t: 'Desayuno buffet', d: 'Incluido en la tarifa, cada mañana.' },
        { t: 'Salón de eventos', d: 'Para reuniones, juntas y celebraciones.' },
        { t: 'Gimnasio concertado', d: 'Convenio con Spinning Center Gym.' },
        { t: 'Parqueadero', d: 'Disponible previa petición.' },
        { t: 'Centro de negocios', d: 'Equipos y espacio para trabajar.' },
        { t: 'Terraza y salón común', d: 'Para diez personas.' },
      ],
    },
    promos: {
      rotulo: 'Promociones',
      titulo: 'Ofertas para momentos inolvidables',
      cta: 'Consultar oferta',
    },
    cerca: {
      rotulo: 'Descubre Bogotá',
      titulo: 'Vive lo mejor de la ciudad',
      bajada: 'Lugares que están de verdad cerca, con el tiempo que se tarda en llegar.',
      pie: 'a pie',
      carro: 'en carro',
      min: 'min',
    },
    galeria: {
      rotulo: 'Galería de fotos',
      titulo: 'El hotel por dentro',
      cta: 'Ver más fotos en la galería',
    },
    excelencia: {
      rotulo: 'Excelencia que nos respalda',
      texto: 'Miles de viajeros confían en nuestra hospitalidad y calidad de servicio.',
      datos: [
        { n: '4.8/5', l: 'Valoración general', estrellas: true },
        { n: '+3.000', l: 'Huéspedes satisfechos' },
        { n: '98%', l: 'Recomendarían su estadía' },
        { n: 'Servicio de excelencia', l: 'Nuestro compromiso diario', serif: true },
      ],
    },
    donde: {
      rotulo: 'Ubicación y contacto',
      titulo: 'Estamos cerca de todo',
      comoLlegar: 'Abrir en Google Maps',
      reservaTitulo1: 'Reserva directo',
      reservaTitulo2: 'y obtén beneficios exclusivos',
      rotuloTarifa: 'Mejor tarifa garantizada',
      beneficios: [
        'Desayuno incluido',
        'Early check-in sujeto a disponibilidad',
        'Late check-out sujeto a disponibilidad',
        'Atención preferencial',
      ],
      cta: 'Reservar ahora',
    },
    footer: {
      linea: 'Elegancia, confort y calidez en el corazón de Bogotá.',
      navegacion: 'Navegación',
      servicios: 'Servicios',
      contacto: 'Contacto',
      siguenos: 'Síguenos',
      derechos: 'Todos los derechos reservados.',
      politicas: 'Política de privacidad',
    },
  },
  en: {
    saltar: 'Skip to content',
    nav: {
      inicio: 'Home',
      habitaciones: 'Rooms',
      experiencias: 'Experiences',
      promociones: 'Offers',
      galeria: 'Gallery',
      ubicacion: 'Location',
      contacto: 'Contact',
      reservar: 'Book now',
      menu: 'Open menu',
      cerrar: 'Close menu',
    },
    idioma: { titulo: 'Language' },
    whatsapp: {
      mensaje: 'Hello, I would like more information about the hotel',
      etiqueta: 'Message us on WhatsApp',
    },
    galeriaVisor: {
      abrir: 'Enlarge image',
      cerrar: 'Close',
      anterior: 'Previous image',
      siguiente: 'Next image',
      de: 'of',
    },
    hero: {
      titulo1: 'Serene elegance',
      titulo2: 'in the heart of',
      titulo3: 'Bogotá.',
      sub: 'A refuge of comfort and design, made so your stay feels exceptional — with the warmth that defines us.',
      cta: 'Discover the hotel',
      alt: 'A room at Hotel Scala 68 in warm light',
    },
    reserva: {
      titulo: 'Check availability',
      llegada: 'Arrival',
      salida: 'Departure',
      huespedes: 'Guests',
      unoHuesped: '1 guest',
      nHuespedes: (n: number) => n + ' guests',
      enviar: 'Check availability',
      nota: 'Best rate guaranteed when you book on the hotel’s official site.',
      abre: 'opens in a new tab',
    },
    ventajas: [
      { t: 'Breakfast included', d: 'Buffet every morning.' },
      { t: '24-hour front desk', d: 'Warm service, always.' },
      { t: 'Complimentary Wi-Fi', d: 'Throughout the hotel.' },
      { t: 'Prime location', d: 'The Zona G 100 metres away.' },
    ],
    habitaciones: {
      rotulo: 'Rooms',
      titulo1: 'Rest with',
      titulo2: 'style and comfort',
      bajada: 'Spaces designed for your wellbeing, with details that make the difference.',
      cta: 'Check availability and rates',
      todas: 'See the full gallery',
    },
    sobre: {
      rotulo: 'About us',
      titulo1: 'Hospitality that',
      titulo2: 'feels like home',
      p1: 'At Hotel Scala 68 we combine personal service with a strategic location, so you get the most out of Bogotá whether you come for work or for pleasure.',
      p2: 'Five minutes on foot from Avenida Chile and Calle 72, in the city’s main business district, and a hundred metres from the Zona G. The front desk never closes, and it arranges the transfer to the airport, twenty-five minutes away by car.',
      datos: [
        { n: '32', l: 'Rooms' },
        { n: '24/7', l: 'Front desk' },
        { n: '100 m', l: 'To the Zona G' },
      ],
    },
    servicios: {
      rotulo: 'Services',
      titulo: 'What the hotel brings to your stay',
      lista: [
        { t: 'Buffet breakfast', d: 'Included in the rate, every morning.' },
        { t: 'Event room', d: 'For meetings, boards and celebrations.' },
        { t: 'Partner gym', d: 'Agreement with Spinning Center Gym.' },
        { t: 'Parking', d: 'Available on request.' },
        { t: 'Business centre', d: 'Equipment and space to work.' },
        { t: 'Terrace and lounge', d: 'Seating for ten.' },
      ],
    },
    promos: {
      rotulo: 'Offers',
      titulo: 'Offers for unforgettable moments',
      cta: 'Ask about this offer',
    },
    cerca: {
      rotulo: 'Discover Bogotá',
      titulo: 'Experience the best of the city',
      bajada: 'Places that are genuinely close, with how long it takes to get there.',
      pie: 'on foot',
      carro: 'by car',
      min: 'min',
    },
    galeria: {
      rotulo: 'Photo gallery',
      titulo: 'Inside the hotel',
      cta: 'See more photos in the gallery',
    },
    excelencia: {
      rotulo: 'The standard behind us',
      texto: 'Thousands of travellers trust our hospitality and service.',
      datos: [
        { n: '4.8/5', l: 'Overall rating', estrellas: true },
        { n: '+3,000', l: 'Satisfied guests' },
        { n: '98%', l: 'Would recommend their stay' },
        { n: 'Service excellence', l: 'Our daily commitment', serif: true },
      ],
    },
    donde: {
      rotulo: 'Location and contact',
      titulo: 'We are close to everything',
      comoLlegar: 'Open in Google Maps',
      reservaTitulo1: 'Book direct',
      reservaTitulo2: 'and get exclusive benefits',
      rotuloTarifa: 'Best rate guaranteed',
      beneficios: [
        'Breakfast included',
        'Early check-in subject to availability',
        'Late check-out subject to availability',
        'Priority service',
      ],
      cta: 'Book now',
    },
    footer: {
      linea: 'Elegance, comfort and warmth in the heart of Bogotá.',
      navegacion: 'Navigation',
      servicios: 'Services',
      contacto: 'Contact',
      siguenos: 'Follow us',
      derechos: 'All rights reserved.',
      politicas: 'Privacy policy',
    },
  },
} as const
