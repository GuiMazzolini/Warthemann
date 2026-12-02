'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const links = [
  { href: '/angebote', label: 'Angebote' },
  { href: '/beitrag', label: 'Beitrag' },
  { href: '/termine', label: 'Termine' },
  { href: '/vita', label: 'Vita' },
  { href: '/kontakt', label: 'Kontakt' },
]

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header>
      {isHome && (
        <div className="relative aspect-1349/219 w-full">
          <Image
            src="/header-her-site.jpg"
            alt=""
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 flex items-center justify-center px-4">
            <div className="bg-white/90 px-6 py-4 text-center">
              <h1 className="font-serif text-4xl text-stone-900 sm:text-5xl">
                Bücher erleben
              </h1>
              <p className="mt-1 text-sm text-stone-700">
                Literaturpädagogin Andrea Warthemann
              </p>
            </div>
          </div>
        </div>
      )}

      <nav className="border-b border-stone-200 bg-white px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          {!isHome && (
            <Link href="/" className="font-serif text-xl text-stone-900">
              Bücher erleben
            </Link>
          )}
          <button
            type="button"
            className="ml-auto inline-flex items-center gap-3 md:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex w-6 flex-col gap-1.5" aria-hidden>
              <span
                className={`h-0.5 w-6 origin-center bg-stone-900 transition duration-300 motion-reduce:transition-none ${open ? 'translate-y-2 rotate-45' : ''}`}
              />
              <span
                className={`h-0.5 w-6 bg-stone-900 transition duration-300 motion-reduce:transition-none ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`h-0.5 w-6 origin-center bg-stone-900 transition duration-300 motion-reduce:transition-none ${open ? '-translate-y-2 -rotate-45' : ''}`}
              />
            </span>
          </button>
          <ul className={`hidden flex-wrap gap-x-4 gap-y-2 text-md md:flex ${isHome ? 'mx-auto' : ''}`}>
            {links.map((link) => {
              const current = isCurrent(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? 'page' : undefined}
                    className={`rounded-md px-3 py-1 ${
                      current ? 'bg-card text-stone-900' : 'text-stone-600'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
        <div
          id="site-menu"
          inert={!open}
          className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none md:hidden ${
            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="border-t border-[#d2a55e] pb-5">
              {links.map((link) => {
                const current = isCurrent(pathname, link.href)
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={current ? 'page' : undefined}
                      onClick={() => {
                        window.setTimeout(() => setOpen(false), 0)
                      }}
                      className={`mt-4 block w-fit rounded-md px-3 py-1 font-serif text-2xl ${
                        current ? 'bg-card text-stone-900' : 'text-stone-600'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}