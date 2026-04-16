import Link from 'next/link'

export default function NotFound() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ background: 'var(--background)' }}
    >
      <p
        style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: 'clamp(5rem,20vw,12rem)', lineHeight: 1 }}
        className="font-bold text-purple-200"
      >
        404
      </p>
      <h1
        style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        className="text-3xl font-bold text-purple-950 mt-4 mb-3"
      >
        Page not found
      </h1>
      <p className="text-purple-800/60 mb-8 max-w-sm">
        This page doesn&apos;t exist. Let&apos;s get you back on track.
      </p>
      <Link
        href="/"
        style={{ background: 'var(--cta)' }}
        className="rounded-full px-8 py-3 text-sm font-bold text-purple-950 transition-all hover:scale-105"
      >
        ← Go Home
      </Link>
    </main>
  )
}
