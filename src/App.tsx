import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  ArrowRight, Building2, ChevronDown, Coffee, ConciergeBell,
  Dumbbell, Laptop, Mail, MapPin, Menu, Phone, Car as CarIcon, Sofa,
  Sparkles, Star, User, Wifi, X,
} from 'lucide-react'
import {
  BOOKING_ACTION, CERCANIAS, GALERIA, HABITACION, HERO, HOTEL,
  PHOTOS, PROMOCIONES, T, img,
} from './content'
import type { Lang } from './content'
import { Aparece, BotonWhatsapp, FotoAmpliable, IconoWhatsapp, Visor } from './piezas'
import type { Vista } from './piezas'

const CLAVE_IDIOMA = 'scala.lang'

/* ---------------------------------------------------------------- idioma */

function idiomaInicial(): Lang {
  try {
    const g = localStorage.getItem(CLAVE_IDIOMA)
    if (g === 'es' || g === 'en') return g
  } catch {
    /* modo privado: seguimos con la detección */
  }
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

/* ------------------------------------------------------------ utilidades */

function fechaISO(desplaza = 0) {
  const d = new Date()
  d.setDate(d.getDate() + desplaza)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate(),
  ).padStart(2, '0')}`
}

/* -------------------------------------------------------------- reservas */

/** Formulario conectado al motor real. GET nativo: funciona sin JavaScript.
 *  Los campos vacíos se desactivan antes de enviar para no mandar
 *  parámetros en blanco al motor. */
function FormularioReserva({
  lang,
  variante,
}: {
  lang: Lang
  variante: 'hero' | 'bloque'
}) {
  const t = T[lang].reserva
  const [llegada, setLlegada] = useState(() => fechaISO(14))
  const [salida, setSalida] = useState(() => fechaISO(16))

  useEffect(() => {
    if (llegada && salida && salida <= llegada) {
      const d = new Date(llegada + 'T12:00:00')
      d.setDate(d.getDate() + 1)
      setSalida(
        `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
          d.getDate(),
        ).padStart(2, '0')}`,
      )
    }
  }, [llegada, salida])

  const alEnviar = useCallback((e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget
    form.querySelectorAll<HTMLInputElement>('input[name]').forEach((i) => {
      if (!i.value) i.disabled = true
    })
    window.setTimeout(() => {
      form.querySelectorAll<HTMLInputElement>('input[name]').forEach((i) => {
        i.disabled = false
      })
    }, 0)
  }, [])

  const enHero = variante === 'hero'
  const campo =
    'w-full rounded-sm border border-carbon-600 bg-carbon-800/80 px-3 py-2.5 text-[14px] text-crema focus:border-oro'
  const etiqueta = 'rotulo text-apagado-claro'

  return (
    <form
      action={BOOKING_ACTION}
      method="GET"
      target="_blank"
      rel="noopener"
      onSubmit={alEnviar}
      className={
        enHero
          ? 'rounded-sm border border-white/10 bg-carbon/92 p-4 sm:p-5'
          : 'rounded-sm border border-carbon-600 bg-carbon p-6 sm:p-7'
      }
    >
      <input type="hidden" name="locale" value={lang} />
      <input type="hidden" name="from_widget" value="true" />
      <input type="hidden" name="referrer" value="canvas" />

      <div
        className={
          enHero
            ? 'grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end'
            : 'grid gap-3'
        }
      >
        <div className="grid gap-1.5">
          <label className={etiqueta} htmlFor={`llegada-${variante}`}>{t.llegada}</label>
          <input
            id={`llegada-${variante}`}
            type="date"
            name="check_in_date"
            value={llegada}
            min={fechaISO()}
            onChange={(e) => setLlegada(e.target.value)}
            className={campo}
          />
        </div>

        <div className="grid gap-1.5">
          <label className={etiqueta} htmlFor={`salida-${variante}`}>{t.salida}</label>
          <input
            id={`salida-${variante}`}
            type="date"
            name="check_out_date"
            value={salida}
            min={llegada || fechaISO(1)}
            onChange={(e) => setSalida(e.target.value)}
            className={campo}
          />
        </div>

        <div className="grid gap-1.5">
          <label className={etiqueta} htmlFor={`huespedes-${variante}`}>{t.huespedes}</label>
          <div className="relative">
            <select
              id={`huespedes-${variante}`}
              name="number_adults"
              defaultValue="2"
              className={campo + ' appearance-none pr-9'}
            >
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n === 1 ? t.unoHuesped : t.nHuespedes(n)}
                </option>
              ))}
            </select>
            <User
              size={14}
              strokeWidth={1.5}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-apagado-claro"
              aria-hidden="true"
            />
          </div>
        </div>

        <button
          type="submit"
          className="rotulo inline-flex items-center justify-center rounded-sm bg-oro px-6 py-3.5 text-carbon transition-colors hover:bg-oro-claro"
        >
          {t.enviar}
          <span className="sr-only">({t.abre})</span>
        </button>
      </div>

      <p className="mt-4 text-[12px] text-apagado-claro">{t.nota}</p>
    </form>
  )
}

/* ------------------------------------------------------------- fragmentos */

function Rotulo({ children, color = 'text-oro-texto' }: { children: ReactNode; color?: string }) {
  return <p className={'rotulo ' + color}>{children}</p>
}

function Marca({ oscuro = true, grande = false }: { oscuro?: boolean; grande?: boolean }) {
  return (
    <span className="flex flex-col leading-[1.05]">
      <span
        className={
          'display tracking-[0.16em] ' +
          (grande ? 'text-[19px]' : 'text-[15px]') + ' ' +
          (oscuro ? 'text-crema' : 'text-carbon')
        }
      >
        {HOTEL.marca1}
      </span>
      <span
        className={
          'display tracking-[0.16em] ' +
          (grande ? 'text-[19px]' : 'text-[15px]') + ' ' +
          (oscuro ? 'text-crema' : 'text-carbon')
        }
      >
        {HOTEL.marca2}
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------- app */

export default function App() {
  const [lang, setLang] = useState<Lang>('es')
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [vista, setVista] = useState<Vista | null>(null)
  const t = T[lang]

  useEffect(() => { setLang(idiomaInicial()) }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem(CLAVE_IDIOMA, lang) } catch { /* sin almacenamiento */ }
  }, [lang])

  const enlaces = useMemo(
    () => [
      { href: '#inicio', texto: t.nav.inicio },
      { href: '#habitaciones', texto: t.nav.habitaciones },
      { href: '#experiencias', texto: t.nav.experiencias },
      { href: '#promociones', texto: t.nav.promociones },
      { href: '#galeria', texto: t.nav.galeria },
      { href: '#ubicacion', texto: t.nav.ubicacion },
      { href: '#contacto', texto: t.nav.contacto },
    ],
    [t],
  )

  const hab = HABITACION[lang]
  const galeriaHab = [HABITACION.principal, ...HABITACION.fotos]
  const sitioGaleria = lang === 'es' ? HOTEL.sitio.galeria : HOTEL.sitio.galeriaEn
  const sitioPoliticas = lang === 'es' ? HOTEL.sitio.politicas : HOTEL.sitio.politicasEn
  const iconosVentaja = [Coffee, ConciergeBell, Wifi, MapPin]
  const iconosServicio = [Coffee, Building2, Dumbbell, CarIcon, Laptop, Sofa]

  return (
    <div className="min-h-dvh bg-crema">
      <a
        href="#contenido"
        className="rotulo sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-carbon focus:px-4 focus:py-2 focus:text-crema"
      >
        {t.saltar}
      </a>

      {/* ------------------------------------------------------------ nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-carbon/95">
        <div className="mx-auto flex h-[74px] max-w-[1280px] items-center gap-5 px-5 lg:px-8">
          <a href="#inicio" className="shrink-0"><Marca grande /></a>

          <nav className="ml-auto hidden items-center gap-7 xl:flex">
            {enlaces.map((e) => (
              <a
                key={e.href}
                href={e.href}
                className="rotulo text-crema/75 transition-colors hover:text-oro-claro"
              >
                {e.texto}
              </a>
            ))}
          </nav>

          <div className="relative ml-auto xl:ml-4">
            <label className="sr-only" htmlFor="idioma">{t.idioma.titulo}</label>
            <select
              id="idioma"
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="rotulo appearance-none rounded-sm border border-white/25 bg-transparent py-2 pl-3 pr-7 text-crema"
            >
              {(['es', 'en'] as const).map((l) => (
                <option key={l} value={l} className="bg-carbon text-crema">
                  {l.toUpperCase()}
                </option>
              ))}
            </select>
            <ChevronDown
              size={12}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-crema/70"
              aria-hidden="true"
            />
          </div>

          <a
            href="#reservar"
            className="rotulo hidden rounded-sm bg-oro px-5 py-2.5 text-carbon transition-colors hover:bg-oro-claro sm:inline-block"
          >
            {t.nav.reservar}
          </a>

          <button
            type="button"
            onClick={() => setMenuAbierto((v) => !v)}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            className="p-1.5 text-crema xl:hidden"
          >
            {menuAbierto ? <X size={20} /> : <Menu size={20} />}
            <span className="sr-only">{menuAbierto ? t.nav.cerrar : t.nav.menu}</span>
          </button>
        </div>

        {menuAbierto && (
          <nav id="menu-movil" className="border-t border-white/10 bg-carbon px-5 py-1 xl:hidden">
            {enlaces.map((e) => (
              <a
                key={e.href}
                href={e.href}
                onClick={() => setMenuAbierto(false)}
                className="block border-b border-white/10 py-3.5 text-[14px] text-crema last:border-0"
              >
                {e.texto}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="contenido">
        {/* ---------------------------------------------------------- hero */}
        <section id="inicio" className="relative">
          <div className="relative min-h-[86svh] overflow-hidden lg:min-h-[78svh]">
            <img
              src={HERO.src}
              srcSet={HERO.srcSet}
              sizes="100vw"
              alt={t.hero.alt}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-carbon/90 via-carbon/55 to-carbon/20" />
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-carbon/80 to-transparent" />

            <div className="relative mx-auto flex min-h-[86svh] max-w-[1280px] flex-col justify-center px-5 pb-40 pt-28 lg:min-h-[78svh] lg:px-8 lg:pb-44">
              <div className="max-w-[38rem]">
                <h1 className="display text-[2.7rem] text-crema sm:text-[3.4rem] lg:text-[4rem]">
                  {t.hero.titulo1}
                  <br />
                  {t.hero.titulo2}{' '}
                  <span className="text-oro">{t.hero.titulo3}</span>
                </h1>
                <p className="mt-6 max-w-[26rem] text-[14.5px] leading-relaxed text-crema/85">
                  {t.hero.sub}
                </p>
                <a
                  href="#habitaciones"
                  className="rotulo group mt-8 inline-flex items-center gap-3 border-b border-oro pb-2 text-crema transition-colors hover:text-oro-claro"
                >
                  {t.hero.cta}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* La barra de reserva monta sobre la foto, fuera del contenedor
              que recorta: dentro quedaría cortada por el overflow. */}
          <div
            id="reservar"
            className="relative z-20 mx-auto -mt-28 max-w-[1280px] scroll-mt-24 px-5 lg:-mt-32 lg:px-8"
          >
            <FormularioReserva lang={lang} variante="hero" />
          </div>
        </section>

        {/* ------------------------------------------------------ ventajas */}
        <section className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-20">
          <Aparece>
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.ventajas.map((v, i) => {
                const Icono = iconosVentaja[i]
                return (
                  <li key={v.t} className="flex items-start gap-3.5">
                    <Icono size={20} strokeWidth={1.2} className="mt-0.5 shrink-0 text-oro-texto" aria-hidden="true" />
                    <div>
                      <p className="text-[14px] font-medium text-carbon">{v.t}</p>
                      <p className="mt-1 text-[12.5px] leading-snug text-apagado">{v.d}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Aparece>
        </section>

        {/* -------------------------------------------------- habitaciones */}
        <section id="habitaciones" className="mx-auto max-w-[1280px] px-5 pb-20 lg:px-8 lg:pb-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-14">
            <Aparece>
              <Rotulo>{t.habitaciones.rotulo}</Rotulo>
              <h2 className="display mt-4 text-[2.1rem] text-carbon sm:text-[2.6rem]">
                {t.habitaciones.titulo1}
                <br />
                {t.habitaciones.titulo2}
              </h2>
              <p className="mt-5 text-[14px] leading-relaxed text-apagado">
                {t.habitaciones.bajada}
              </p>
              <a
                href={sitioGaleria}
                target="_blank"
                rel="noopener noreferrer"
                className="rotulo mt-7 inline-flex items-center gap-2 border border-carbon/25 px-5 py-3 text-carbon transition-colors hover:border-carbon hover:bg-carbon hover:text-crema"
              >
                {t.habitaciones.todas}
              </a>
            </Aparece>

            <Aparece retraso={80}>
              <article className="grid gap-5 border border-crema-200 bg-papel/70 p-4 sm:p-5 lg:grid-cols-[1.05fr_1fr] lg:gap-7">
                <div>
                  <FotoAmpliable
                    foto={HABITACION.principal}
                    alt={hab.nombre}
                    etiqueta={t.galeriaVisor.abrir}
                    ancho={900}
                    alto={680}
                    srcSet={
                      img(HABITACION.principal, 620, 470) + ' 620w, ' +
                      img(HABITACION.principal, 900, 680) + ' 900w'
                    }
                    sizes="(min-width: 1024px) 32vw, 92vw"
                    clase="aspect-[4/3] w-full object-cover"
                    onAbrir={() => setVista({ fotos: galeriaHab, i: 0, alt: hab.nombre })}
                  />
                  <div className="mt-2.5 grid grid-cols-4 gap-2.5">
                    {HABITACION.fotos.map((f, j) => (
                      <FotoAmpliable
                        key={f}
                        foto={f}
                        alt={`${hab.nombre} — ${j + 2}`}
                        etiqueta={t.galeriaVisor.abrir}
                        ancho={280}
                        alto={220}
                        clase="aspect-[4/3] w-full object-cover"
                        onAbrir={() => setVista({ fotos: galeriaHab, i: j + 1, alt: hab.nombre })}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-center p-1 lg:p-2">
                  <h3 className="display text-[1.7rem] text-carbon">{hab.nombre}</h3>
                  <p className="mt-2 text-[12.5px] text-apagado">{hab.meta}</p>
                  <p className="mt-5 text-[14px] leading-relaxed text-carbon/85">{hab.texto}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {hab.amenidades.map((a) => (
                      <li
                        key={a}
                        className="border border-crema-200 px-2.5 py-1 text-[11.5px] text-apagado"
                      >
                        {a}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#reservar"
                    className="rotulo group mt-7 inline-flex w-fit items-center gap-2 bg-carbon px-5 py-3 text-crema transition-colors hover:bg-oro hover:text-carbon"
                  >
                    {t.habitaciones.cta}
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Aparece>
          </div>
        </section>

        {/* --------------------------------------------------- sobre / nos */}
        <section id="experiencias" className="border-y border-crema-200">
          <div className="grid lg:grid-cols-2">
            <Aparece className="min-h-[300px] lg:min-h-[520px]">
              <FotoAmpliable
                foto={PHOTOS.recepcion}
                alt={lang === 'es' ? 'Recepción del hotel' : 'Hotel reception'}
                etiqueta={t.galeriaVisor.abrir}
                ancho={1100}
                alto={900}
                clase="h-full min-h-[300px] w-full object-cover lg:min-h-[520px]"
                onAbrir={() =>
                  setVista({
                    fotos: [PHOTOS.recepcion, PHOTOS.lobby, PHOTOS.estar, PHOTOS.fachada],
                    i: 0,
                    alt: lang === 'es' ? 'Recepción del hotel' : 'Hotel reception',
                  })
                }
              />
            </Aparece>

            <Aparece retraso={80} className="flex items-center bg-crema px-5 py-16 lg:px-14 lg:py-20">
              <div className="max-w-[34rem]">
                <Rotulo>{t.sobre.rotulo}</Rotulo>
                <h2 className="display mt-4 text-[2rem] text-carbon sm:text-[2.5rem]">
                  {t.sobre.titulo1}
                  <br />
                  {t.sobre.titulo2}
                </h2>
                <p className="mt-6 text-[14px] leading-relaxed text-apagado">{t.sobre.p1}</p>
                <p className="mt-4 text-[14px] leading-relaxed text-apagado">{t.sobre.p2}</p>

                <ul className="mt-10 grid grid-cols-3 gap-4 border-t border-crema-200 pt-8">
                  {t.sobre.datos.map((d) => (
                    <li key={d.l}>
                      <p className="display text-[1.8rem] text-oro-texto">{d.n}</p>
                      <p className="mt-1 text-[11.5px] leading-snug text-apagado">{d.l}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Aparece>
          </div>
        </section>

        {/* ------------------------------------------------------ servicios */}
        <section className="mx-auto max-w-[1280px] px-5 py-20 lg:px-8 lg:py-28">
          <Aparece className="max-w-[34rem]">
            <Rotulo>{t.servicios.rotulo}</Rotulo>
            <h2 className="display mt-4 text-[2rem] text-carbon sm:text-[2.5rem]">
              {t.servicios.titulo}
            </h2>
          </Aparece>

          <Aparece retraso={80}>
            <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {t.servicios.lista.map((s, i) => {
                const Icono = iconosServicio[i]
                return (
                  <li key={s.t} className="flex items-start gap-4 border-t border-crema-200 pt-5">
                    <Icono size={19} strokeWidth={1.2} className="mt-0.5 shrink-0 text-oro-texto" aria-hidden="true" />
                    <div>
                      <p className="text-[14.5px] font-medium text-carbon">{s.t}</p>
                      <p className="mt-1 text-[12.5px] leading-snug text-apagado">{s.d}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Aparece>
        </section>

        {/* ----------------------------------------------------- promociones */}
        <section id="promociones" className="bg-carbon">
          <div className="mx-auto max-w-[1280px] px-5 py-20 lg:px-8 lg:py-28">
            <Aparece className="text-center">
              <Rotulo color="text-oro">{t.promos.rotulo}</Rotulo>
              <h2 className="display mx-auto mt-4 max-w-[24ch] text-[2rem] text-crema sm:text-[2.5rem]">
                {t.promos.titulo}
              </h2>
            </Aparece>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {PROMOCIONES.map((p, i) => {
                const c = p[lang]
                return (
                  <Aparece key={c.nombre} retraso={i * 90}>
                    <article className="group relative h-full overflow-hidden border border-carbon-600">
                      <img
                        src={img(p.foto, 700, 520)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-[900ms] ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/85 to-carbon/40" />
                      <div className="relative flex h-full min-h-[260px] flex-col justify-end p-6">
                        <h3 className="display text-[1.4rem] text-crema">{c.nombre}</h3>
                        <p className="mt-2 text-[13px] leading-snug text-apagado-claro">{c.texto}</p>
                        <p className="rotulo mt-4 text-oro">{c.precio}</p>
                        <a
                          href="#reservar"
                          className="rotulo group/cta mt-4 inline-flex items-center gap-2 text-oro-claro transition-colors hover:text-crema"
                        >
                          {t.promos.cta}
                          <ArrowRight size={13} className="transition-transform group-hover/cta:translate-x-0.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </Aparece>
                )
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ descubre Bogotá */}
        <section id="ubicacion" className="mx-auto max-w-[1280px] px-5 py-20 lg:px-8 lg:py-28">
          <Aparece className="text-center">
            <Rotulo>{t.cerca.rotulo}</Rotulo>
            <h2 className="display mt-4 text-[2rem] text-carbon sm:text-[2.5rem]">
              {t.cerca.titulo}
            </h2>
            <p className="mx-auto mt-4 max-w-[36rem] text-[14px] text-apagado">{t.cerca.bajada}</p>
          </Aparece>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERCANIAS.map((c, i) => (
              <Aparece key={c.es} retraso={(i % 3) * 70}>
                <article className="h-full border border-crema-200 bg-papel/60 p-6">
                  <p className="flex items-baseline gap-1.5">
                    <span className="display text-[2.4rem] leading-none text-oro-texto">{c.min}</span>
                    <span className="rotulo text-apagado">{t.cerca.min}</span>
                    <span className="ml-1 text-[11.5px] text-apagado">
                      {c.modo === 'pie' ? t.cerca.pie : t.cerca.carro}
                    </span>
                  </p>
                  <h3 className="display mt-3 text-[1.25rem] text-carbon">
                    {lang === 'es' ? c.es : c.en}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-apagado">
                    {lang === 'es' ? c.dEs : c.dEn}
                  </p>
                </article>
              </Aparece>
            ))}
          </div>
        </section>

        {/* --------------------------------------------------------- galería */}
        <section id="galeria" className="mx-auto max-w-[1280px] px-5 pb-20 lg:px-8 lg:pb-28">
          <Aparece className="text-center">
            <Rotulo>{t.galeria.rotulo}</Rotulo>
            <h2 className="display mt-4 text-[2rem] text-carbon sm:text-[2.5rem]">
              {t.galeria.titulo}
            </h2>
          </Aparece>

          <Aparece retraso={80}>
            {/* Mosaico que encaja exacto: cuatro columnas por cuatro filas son
                dieciséis celdas, y las diez fotos las llenan sin huecos porque
                la primera y la octava ocupan dos por dos. */}
            <div className="mt-10 grid auto-rows-fr grid-cols-2 gap-2.5 sm:grid-cols-4">
              {GALERIA.map((f, i) => {
                const grande = i === 0 || i === 7
                const lado = grande ? 900 : 460
                return (
                  <FotoAmpliable
                    key={f}
                    foto={f}
                    alt={`${HOTEL.nombre} — ${i + 1}`}
                    etiqueta={t.galeriaVisor.abrir}
                    ancho={lado}
                    alto={lado}
                    clasesBoton={
                      'aspect-square ' + (grande ? 'col-span-2 row-span-2' : '')
                    }
                    clase="h-full w-full object-cover"
                    onAbrir={() => setVista({ fotos: GALERIA, i, alt: HOTEL.nombre })}
                  />
                )
              })}
            </div>
          </Aparece>

          <Aparece retraso={140} className="mt-10 text-center">
            <a
              href={sitioGaleria}
              target="_blank"
              rel="noopener noreferrer"
              className="rotulo inline-flex items-center gap-2 border border-carbon/25 px-6 py-3 text-carbon transition-colors hover:border-carbon hover:bg-carbon hover:text-crema"
            >
              {t.galeria.cta}
            </a>
          </Aparece>
        </section>

        {/* ------------------------------------------------------ excelencia */}
        <section className="bg-carbon">
          <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-16">
            <Aparece>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,18rem)_1fr] lg:items-center lg:gap-14">
                <div>
                  <Rotulo color="text-oro">{t.excelencia.rotulo}</Rotulo>
                  <p className="mt-3 text-[13px] leading-relaxed text-apagado-claro">
                    {t.excelencia.texto}
                  </p>
                </div>
                <ul className="grid gap-7 sm:grid-cols-2 sm:gap-0 lg:grid-cols-4 sm:divide-x sm:divide-white/10">
                  {t.excelencia.datos.map((d) => {
                    const esTexto = 'serif' in d && d.serif
                    return (
                      <li key={d.l} className="sm:px-7 lg:first:pl-0 lg:last:pr-0">
                        <p
                          className={
                            'display text-crema ' + (esTexto ? 'text-[1.35rem] leading-tight' : 'text-[1.9rem]')
                          }
                        >
                          {d.n}
                        </p>
                        {'estrellas' in d && d.estrellas && (
                          <p className="mt-1.5 flex gap-1" aria-hidden="true">
                            {[0, 1, 2, 3, 4].map((i) => (
                              <Star key={i} size={12} className="fill-oro text-oro" />
                            ))}
                          </p>
                        )}
                        <p className="mt-2 text-[12px] text-apagado-claro">{d.l}</p>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Aparece>
          </div>
        </section>

        {/* -------------------------------------------- ubicación y contacto */}
        <section id="contacto" className="mx-auto max-w-[1280px] px-5 py-20 lg:px-8 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <Aparece>
              <Rotulo>{t.donde.rotulo}</Rotulo>
              <h2 className="display mt-4 text-[2rem] text-carbon sm:text-[2.5rem]">
                {t.donde.titulo}
              </h2>

              <address className="mt-8 grid gap-3.5 not-italic">
                <p className="flex items-start gap-3 text-[14.5px] text-carbon">
                  <MapPin size={16} strokeWidth={1.4} className="mt-0.5 shrink-0 text-oro-texto" aria-hidden="true" />
                  <span>
                    {HOTEL.calle}
                    <br />
                    <span className="text-[12.5px] text-apagado">{HOTEL.ciudad}</span>
                  </span>
                </p>
                {HOTEL.telefonos.map((tel) => (
                  <a
                    key={tel.href}
                    href={tel.href}
                    className="inline-flex items-center gap-3 text-[14px] text-carbon/85 hover:text-oro-texto"
                  >
                    <Phone size={15} strokeWidth={1.4} className="shrink-0 text-oro-texto" aria-hidden="true" />
                    {tel.label}
                  </a>
                ))}
                <a
                  href={`mailto:${HOTEL.correo}`}
                  className="inline-flex items-center gap-3 text-[14px] text-carbon/85 hover:text-oro-texto"
                >
                  <Mail size={15} strokeWidth={1.4} className="shrink-0 text-oro-texto" aria-hidden="true" />
                  {HOTEL.correo}
                </a>
                <a
                  href={HOTEL.mapa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-[13.5px] text-oro-texto underline decoration-oro-texto/35 underline-offset-4 hover:decoration-oro-texto"
                >
                  {t.donde.comoLlegar}
                </a>
              </address>

              <div className="mt-8">
                <FotoAmpliable
                  foto={PHOTOS.letrero}
                  alt={lang === 'es' ? 'Letrero del Hotel Scala 68' : 'Hotel Scala 68 sign'}
                  etiqueta={t.galeriaVisor.abrir}
                  ancho={900}
                  alto={520}
                  clase="aspect-[16/9] w-full object-cover"
                  onAbrir={() =>
                    setVista({
                      fotos: [PHOTOS.letrero, PHOTOS.fachada],
                      i: 0,
                      alt: lang === 'es' ? 'Letrero del Hotel Scala 68' : 'Hotel Scala 68 sign',
                    })
                  }
                />
              </div>
            </Aparece>

            <Aparece retraso={90}>
              <div className="border border-carbon-600 bg-carbon p-7 lg:p-9">
                <Rotulo color="text-oro">{t.donde.rotuloTarifa}</Rotulo>
                <h3 className="display mt-4 text-[1.7rem] text-crema sm:text-[2rem]">
                  {t.donde.reservaTitulo1}
                  <br />
                  {t.donde.reservaTitulo2}
                </h3>
                <ul className="mt-6 grid gap-2.5">
                  {t.donde.beneficios.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-[13px] text-apagado-claro">
                      <Sparkles size={13} strokeWidth={1.5} className="mt-0.5 shrink-0 text-oro" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <FormularioReserva lang={lang} variante="bloque" />
                </div>
              </div>
            </Aparece>
          </div>
        </section>
      </main>

      {/* ---------------------------------------------------------- footer */}
      <footer className="border-t border-carbon-600 bg-carbon text-crema">
        <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
            <div>
              <Marca grande />
              <p className="mt-5 max-w-[22rem] text-[13px] leading-relaxed text-apagado-claro">
                {t.footer.linea}
              </p>
            </div>

            <div>
              <p className="rotulo text-oro">{t.footer.navegacion}</p>
              <ul className="mt-4 grid gap-2.5">
                {enlaces.slice(0, 5).map((e) => (
                  <li key={e.href}>
                    <a href={e.href} className="text-[13.5px] text-crema/80 hover:text-crema">
                      {e.texto}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="rotulo text-oro">{t.footer.servicios}</p>
              <ul className="mt-4 grid gap-2.5">
                {t.servicios.lista.slice(0, 5).map((s) => (
                  <li key={s.t} className="text-[13.5px] text-apagado-claro">{s.t}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="rotulo text-oro">{t.footer.contacto}</p>
              <ul className="mt-4 grid gap-2.5 text-[13.5px] text-apagado-claro">
                <li>{HOTEL.calle}</li>
                <li>{HOTEL.telefonos[0].label}</li>
                <li>{HOTEL.correo}</li>
              </ul>
              <p className="rotulo mt-6 text-oro">{t.footer.siguenos}</p>
              <ul className="mt-3 flex gap-2.5">
                {[
                  { href: HOTEL.instagram, nombre: 'Instagram' },
                  { href: HOTEL.facebook, nombre: 'Facebook' },
                  {
                    href: 'https://wa.me/' + HOTEL.whatsappNumero + '?text=' + encodeURIComponent(t.whatsapp.mensaje),
                    nombre: 'WhatsApp',
                  },
                ].map(({ href, nombre }) => (
                  <li key={nombre}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-crema/85 transition-colors hover:border-oro hover:text-oro"
                    >
                      {nombre === 'Instagram' && <InstagramGlifo />}
                      {nombre === 'Facebook' && <FacebookGlifo />}
                      {nombre === 'WhatsApp' && <IconoWhatsapp size={15} />}
                      <span className="sr-only">{nombre}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
            <p className="text-[11.5px] text-apagado-claro">
              © {new Date().getFullYear()} {HOTEL.nombre}. {t.footer.derechos}
            </p>
            <a
              href={sitioPoliticas}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11.5px] text-apagado-claro underline decoration-white/20 underline-offset-4 hover:text-crema"
            >
              {t.footer.politicas}
            </a>
          </div>
        </div>
      </footer>

      {/* Barra fija de móvil */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-crema-200 bg-crema px-4 py-3 sm:hidden">
        <a
          href="#reservar"
          className="rotulo flex items-center justify-center rounded-sm bg-oro py-3.5 text-carbon"
        >
          {t.nav.reservar}
        </a>
      </div>
      <div className="h-[70px] sm:hidden" aria-hidden="true" />

      <BotonWhatsapp lang={lang} />

      {vista && (
        <Visor
          vista={vista}
          lang={lang}
          onCerrar={() => setVista(null)}
          onCambiar={(i) => setVista({ ...vista, i })}
        />
      )}
    </div>
  )
}

/* Glifos de marca, que lucide ya no incluye */

function InstagramGlifo() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookGlifo() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.63A22 22 0 0 0 14.3 3.5c-2.4 0-4 1.46-4 4.14V9.9H7.6V13h2.7v8z" />
    </svg>
  )
}
