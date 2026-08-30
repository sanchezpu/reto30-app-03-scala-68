import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { HOTEL, T, img } from './content'
import type { Lang } from './content'

/* ------------------------------------------------------------ marca ajena */

/** El logotipo de WhatsApp no viene en lucide, así que va como glifo. */
export function IconoWhatsapp({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2.02a9.9 9.9 0 0 0-9.9 9.9c0 1.75.46 3.45 1.34 4.95L2 22.02l5.3-1.39a9.9 9.9 0 0 0 4.73 1.2h.01a9.9 9.9 0 0 0 9.9-9.9 9.9 9.9 0 0 0-9.9-9.91m0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.39 8.24 8.24 0 1 1 8.23 8.25m4.52-6.17c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.15.16-.29.19-.54.06a6.7 6.7 0 0 1-3.35-2.93c-.25-.44.25-.4.72-1.35.08-.16.04-.3-.02-.42-.06-.13-.56-1.35-.77-1.84-.2-.48-.4-.42-.55-.42h-.48a.9.9 0 0 0-.65.3 2.77 2.77 0 0 0-.87 2.07c0 1.22.89 2.4 1.01 2.56a10.2 10.2 0 0 0 3.95 3.5c1.4.6 1.95.66 2.65.55.43-.06 1.32-.54 1.5-1.06.19-.52.19-.97.13-1.06-.05-.1-.2-.15-.44-.27" />
    </svg>
  )
}

/* -------------------------------------------------------- revelado suave */

/* Un único observador para toda la página. Con uno por bloque —y aquí hay
   dos docenas— el hilo principal se carga de trabajo y el TBT se dispara. */
let observador: IntersectionObserver | null = null
const avisos = new WeakMap<Element, () => void>()

function observadorCompartido() {
  if (observador) return observador
  observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue
        avisos.get(e.target)?.()
        avisos.delete(e.target)
        observador?.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  )
  return observador
}

/** Muestra su contenido cuando entra en pantalla.
 *  El estado vive en React a propósito: una clase escrita sobre el DOM la
 *  borra React al remontar el nodo, y la sección se queda invisible. Además
 *  hay una red de seguridad por tiempo. */
export function Aparece({
  children,
  className = '',
  retraso = 0,
  as: Etiqueta = 'div',
}: {
  children: ReactNode
  className?: string
  retraso?: number
  as?: 'div' | 'li' | 'article' | 'section'
}) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const io = observadorCompartido()
    avisos.set(el, () => setVisible(true))
    io.observe(el)
    const reserva = window.setTimeout(() => setVisible(true), 1500)
    return () => {
      avisos.delete(el)
      io.unobserve(el)
      window.clearTimeout(reserva)
    }
  }, [visible])

  return (
    <Etiqueta
      // @ts-expect-error el ref genérico vale para los elementos permitidos
      ref={ref}
      data-visible={visible || undefined}
      style={retraso ? { transitionDelay: retraso + 'ms' } : undefined}
      className={'aparece ' + className}
    >
      {children}
    </Etiqueta>
  )
}

/* ------------------------------------------------------ visor de imágenes */

export type Vista = { fotos: readonly string[]; i: number; alt: string }

export function Visor({
  vista,
  lang,
  onCerrar,
  onCambiar,
}: {
  vista: Vista
  lang: Lang
  onCerrar: () => void
  onCambiar: (i: number) => void
}) {
  const t = T[lang].galeriaVisor
  const cerrarRef = useRef<HTMLButtonElement>(null)
  const total = vista.fotos.length

  const ir = useCallback(
    (paso: number) => onCambiar((vista.i + paso + total) % total),
    [vista.i, total, onCambiar],
  )

  useEffect(() => {
    cerrarRef.current?.focus()
    const previo = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar()
      if (e.key === 'ArrowRight') ir(1)
      if (e.key === 'ArrowLeft') ir(-1)
    }
    window.addEventListener('keydown', alPulsar)
    return () => {
      window.removeEventListener('keydown', alPulsar)
      document.body.style.overflow = previo
    }
  }, [onCerrar, ir])

  const redondo =
    'inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-crema transition-colors hover:bg-white/10'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={vista.alt}
      onClick={onCerrar}
      className="visor-fondo fixed inset-0 z-[100] flex items-center justify-center bg-carbon/97 p-4 sm:p-8"
    >
      <button
        ref={cerrarRef}
        type="button"
        onClick={onCerrar}
        className={redondo + ' absolute right-4 top-4 sm:right-6 sm:top-6'}
      >
        <X size={20} aria-hidden="true" />
        <span className="sr-only">{t.cerrar}</span>
      </button>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); ir(-1) }}
            className={redondo + ' absolute left-3 top-1/2 -translate-y-1/2 sm:left-6'}
          >
            <ChevronLeft size={20} aria-hidden="true" />
            <span className="sr-only">{t.anterior}</span>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); ir(1) }}
            className={redondo + ' absolute right-3 top-1/2 -translate-y-1/2 sm:right-6'}
          >
            <ChevronRight size={20} aria-hidden="true" />
            <span className="sr-only">{t.siguiente}</span>
          </button>
        </>
      )}

      <figure
        className="visor-figura max-h-full w-full max-w-[1100px]"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          key={vista.fotos[vista.i]}
          src={img(vista.fotos[vista.i], 1500, 1050, { q: 62 })}
          alt={vista.alt}
          className="mx-auto max-h-[76svh] w-auto max-w-full object-contain"
        />
        {total > 1 && (
          <figcaption className="mt-4 text-center text-[12.5px] tracking-wide text-apagado-claro">
            {vista.i + 1} {t.de} {total}
          </figcaption>
        )}
      </figure>
    </div>
  )
}

/* --------------------------------------------------- imagen que se amplía */

export function FotoAmpliable({
  foto,
  alt,
  clase,
  ancho,
  alto,
  sizes,
  srcSet,
  etiqueta,
  onAbrir,
  clasesBoton = '',
}: {
  foto: string
  alt: string
  clase: string
  ancho: number
  alto: number
  sizes?: string
  srcSet?: string
  etiqueta: string
  onAbrir: () => void
  clasesBoton?: string
}) {
  return (
    <button
      type="button"
      onClick={onAbrir}
      aria-label={etiqueta + ': ' + alt}
      className={'group relative block w-full overflow-hidden bg-crema-200 ' + clasesBoton}
    >
      <img
        src={img(foto, ancho, alto)}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={clase + ' transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]'}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <span className="absolute inset-0 bg-carbon/30" />
        <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-crema/95 text-carbon">
          <Expand size={16} />
        </span>
      </span>
    </button>
  )
}

/* ------------------------------------------------------ botón de WhatsApp */

/** Aparece cuando la página ya se ha desplazado, como pedía la referencia. */
export function BotonWhatsapp({ lang }: { lang: Lang }) {
  const t = T[lang].whatsapp
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const alMover = () => setVisible(window.scrollY > 260)
    alMover()
    window.addEventListener('scroll', alMover, { passive: true })
    return () => window.removeEventListener('scroll', alMover)
  }, [])

  const href =
    'https://wa.me/' + HOTEL.whatsappNumero + '?text=' + encodeURIComponent(t.mensaje)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.etiqueta}
      data-visible={visible || undefined}
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className="wa-flotante fixed bottom-[86px] right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.6)] hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <IconoWhatsapp size={30} />
    </a>
  )
}
