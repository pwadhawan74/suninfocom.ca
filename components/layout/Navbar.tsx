'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// EDIT — nav links here
// ─────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { href: '/about',     label: 'About'     },
  { href: '/services',  label: 'Services'  },
  { href: '/pricing',   label: 'Pricing'   },
  { href: '/guarantee', label: 'Guarantee' },
  { href: '/results',   label: 'Results'   },
]

export function Navbar() {
  const pathname = usePathname()
  const [open,     setOpen]    = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      {/* ── Bar ─────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0,    opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-6"
        style={{
          paddingTop:           scrolled ? '10px' : '20px',
          paddingBottom:        scrolled ? '10px' : '20px',
          background:           scrolled ? 'rgba(205,180,219,0.80)' : 'transparent',
          backdropFilter:       scrolled ? 'blur(22px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(22px)' : 'none',
          boxShadow:            scrolled ? '0 2px 32px rgba(162,210,255,0.14), 0 1px 0 rgba(255,255,255,0.28)' : 'none',
          borderBottom:         scrolled ? '1px solid rgba(255,255,255,0.2)' : 'none',
          transition:           'all 0.38s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 group">
          <motion.span
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.18 }}
            className="font-bold tracking-tight text-purple-950"
            style={{
              fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
              fontSize:   scrolled ? '1.1rem' : '1.3rem',
              transition: 'font-size 0.38s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            Sun<span className="text-pink-400">Infocom</span>
          </motion.span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={href}
                href={href}
                className="relative px-4 py-2 text-sm font-medium rounded-full group"
                style={{ color: active ? 'rgb(50,15,70)' : 'rgba(70,20,90,0.62)' }}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'rgba(205,180,219,0.48)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                  />
                )}
                <span
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                  style={{ background: 'rgba(205,180,219,0.22)' }}
                />
                <span className="relative">{label}</span>
              </Link>
            )
          })}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          <span
            className="text-[11px] font-bold text-purple-700/50 px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(205,180,219,0.28)', border: '1px solid rgba(205,180,219,0.35)' }}
          >
            CAD
          </span>
          <Link
            href="/contact"
            className="rounded-full px-5 py-2 text-sm font-bold text-purple-950 transition-all duration-200 hover:scale-[1.04] hover:-translate-y-0.5 active:scale-[0.97]"
            style={{
              background: 'rgba(255,175,204,0.88)',
              border:     '1px solid rgba(255,255,255,0.48)',
              boxShadow:  '0 3px 18px rgba(255,175,204,0.38)',
            }}
          >
            Get Started
          </Link>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="md:hidden p-2 rounded-xl"
          style={{ background: open ? 'rgba(205,180,219,0.35)' : 'transparent' }}
        >
          <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }}
            className="block h-0.5 w-6 bg-purple-900 rounded-full origin-center" />
          <motion.span animate={{ opacity: open ? 0 : 1 }}
            className="block h-0.5 w-6 bg-purple-900 rounded-full my-1.5" />
          <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }}
            className="block h-0.5 w-6 bg-purple-900 rounded-full origin-center" />
        </button>
      </motion.nav>

      {/* ── Mobile overlay ───────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mob"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)'   }}
            exit={{   opacity: 0, clipPath: 'inset(0 0 100% 0)'  }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[490] flex flex-col items-center justify-center gap-7 md:hidden"
            style={{
              background:           'rgba(205,180,219,0.96)',
              backdropFilter:       'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
            }}
          >
            {NAV_LINKS.map(({ href, label }, i) => (
              <motion.div
                key={href}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0  }}
                exit={{   opacity: 0, y: 18  }}
                transition={{ delay: i * 0.055 + 0.08, duration: 0.38, ease: [0.16,1,0.3,1] }}
              >
                <Link
                  href={href}
                  className="text-3xl font-bold"
                  style={{
                    fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                    color:      pathname === href ? 'rgb(70,20,100)' : 'rgba(50,15,70,0.65)',
                  }}
                >
                  {label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0  }}
              exit={{   opacity: 0 }}
              transition={{ delay: 0.38, duration: 0.36 }}
            >
              <Link
                href="/contact"
                className="rounded-full px-10 py-4 text-base font-bold text-purple-950 transition-all duration-200 hover:scale-105"
                style={{ background: 'rgba(255,175,204,0.9)', boxShadow: '0 6px 32px rgba(255,175,204,0.45)' }}
              >
                Get Started
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
