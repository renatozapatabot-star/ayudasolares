import Link from 'next/link'

// Placeholder — replace with real number when ready.
const WHATSAPP_NUMBER = '+15555555555'
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hola, tengo un problema con mis paneles solares y necesito orientación.',
)
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${WHATSAPP_MESSAGE}`

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-[640px] flex-col px-5 pb-12 pt-10 sm:pt-16">
      <header className="flex items-center gap-2 text-ink-700">
        <span aria-hidden className="text-2xl">☀️</span>
        <span className="text-sm font-semibold tracking-wide">AyudaSolares</span>
      </header>

      <section className="mt-10 sm:mt-14">
        <p className="text-xs uppercase tracking-[0.2em] text-sun-600">
          Ayuda para vecinos · Neighbor help
        </p>

        <h1 className="mt-4 text-[28px] font-bold leading-[1.15] text-ink-900 sm:text-4xl">
          ¿Tus paneles solares no funcionan como te prometieron?
        </h1>

        <p className="mt-3 text-lg leading-snug text-ink-700 sm:text-xl">
          Are your solar panels not working the way they promised?
        </p>

        <p className="mt-6 text-base leading-relaxed text-ink-700">
          No estás solo. Muchas familias han pasado por lo mismo. Aquí te
          escuchamos — sin costo, sin compromiso, sin letras chiquitas. Cuéntanos
          qué te pasó y te orientamos.
        </p>

        <p className="mt-3 text-base leading-relaxed text-ink-500">
          You are not alone. Many families have been through this. We listen —
          free, no obligation, no fine print. Tell us what happened and we will
          point you in the right direction.
        </p>
      </section>

      <section className="mt-8">
        <Link
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[60px] w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 text-lg font-semibold text-white shadow-lg shadow-[#25D366]/25 transition-transform active:translate-y-[1px]"
        >
          <svg
            aria-hidden
            viewBox="0 0 32 32"
            className="h-6 w-6 fill-current"
          >
            <path d="M19.11 17.29c-.28-.14-1.65-.81-1.9-.9-.26-.1-.44-.14-.63.14-.19.28-.72.9-.88 1.08-.16.19-.32.21-.6.07-.28-.14-1.18-.44-2.25-1.39-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.17.18-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.63-1.51-.86-2.07-.23-.55-.46-.47-.63-.48-.16-.01-.35-.01-.54-.01-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.33s1 2.7 1.14 2.89c.14.19 1.98 3.02 4.8 4.23.67.29 1.2.46 1.61.59.68.22 1.29.19 1.78.11.54-.08 1.65-.67 1.89-1.32.23-.65.23-1.21.16-1.32-.07-.11-.26-.18-.54-.32zM16.04 5.33C10.19 5.33 5.44 10.08 5.44 15.93c0 1.87.49 3.69 1.42 5.29L5.33 26.67l5.58-1.47a10.57 10.57 0 0 0 5.13 1.31h.01c5.85 0 10.6-4.75 10.6-10.6s-4.75-10.58-10.61-10.58zm0 19.36h-.01a8.77 8.77 0 0 1-4.48-1.23l-.32-.19-3.32.87.89-3.24-.21-.33a8.77 8.77 0 0 1-1.35-4.64c0-4.85 3.95-8.8 8.8-8.8 2.35 0 4.56.92 6.22 2.58a8.75 8.75 0 0 1 2.58 6.23c-.01 4.85-3.96 8.75-8.8 8.75z" />
          </svg>
          <span>Escríbenos por WhatsApp</span>
        </Link>
        <p className="mt-2 text-center text-sm text-ink-500">
          Message us on WhatsApp · Te contestamos lo más pronto posible
        </p>
      </section>

      <section className="mt-10 rounded-2xl border border-sun-100 bg-white/60 p-5 text-sm leading-relaxed text-ink-700">
        <p className="font-semibold text-ink-900">
          Ayuda gratuita. No damos consejo legal. Sin costo.
        </p>
        <p className="mt-1 text-ink-500">
          Free help. We are not lawyers and we do not give legal advice. No cost,
          ever.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-base text-ink-700">
        <p className="font-semibold text-ink-900">¿Qué hacemos aquí?</p>
        <ul className="space-y-2">
          <li>· Te escuchamos lo que pasó con tu instalador.</li>
          <li>· Documentamos tu caso para que no se pierda.</li>
          <li>· Te conectamos con otras familias en la misma situación.</li>
          <li>· Te orientamos sobre los siguientes pasos — tú decides.</li>
        </ul>
      </section>

      <footer className="mt-auto pt-12 text-center text-xs text-ink-500">
        <p>Hecho por vecinos, para vecinos.</p>
        <p className="mt-1 opacity-70">Made by neighbors, for neighbors.</p>
      </footer>
    </main>
  )
}
