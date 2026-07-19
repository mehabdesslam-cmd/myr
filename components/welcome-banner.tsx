'use client'

import { useEffect, useMemo, useState } from 'react'

function StarSprinkle({ onDone }: { onDone: () => void }) {
  const stars = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        delay: `${(i % 10) * 0.12}s`,
        duration: `${2 + (i % 5) * 0.4}s`,
        size: 14 + (i % 4) * 6,
        char: i % 3 === 0 ? '⭐' : i % 3 === 1 ? '✨' : '💖',
      })),
    []
  )

  useEffect(() => {
    const t = setTimeout(onDone, 4200)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={i}
          className="sprinkle-star absolute top-0"
          style={{
            left: s.left,
            animationDelay: s.delay,
            animationDuration: s.duration,
            fontSize: s.size,
          }}
        >
          {s.char}
        </span>
      ))}
    </div>
  )
}

export function WelcomeBanner({
  open,
  onOpenGift,
}: {
  open: boolean
  onOpenGift: () => void
}) {
  const [sprinkling, setSprinkling] = useState(false)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  function handleOpen() {
    setClosing(true)
    setSprinkling(true)
    setTimeout(() => {
      setClosing(false)
      onOpenGift()
    }, 600)
  }

  return (
    <>
      {open && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-primary/20 px-4 backdrop-blur-sm transition-opacity duration-500 ${closing ? 'opacity-0' : 'opacity-100'
            }`}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome banner"
        >
          <div className="crayon-border max-w-md bg-card px-8 py-10 text-center">
            <p className="font-serif text-3xl leading-relaxed text-foreground md:text-4xl text-balance">
              {'Welcome MYRINA! ✨'}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
              {'This universe was created just for you... a little world of memories, love, and one whole year of friendship. 💌'}
            </p>
            <button
              type="button"
              onClick={handleOpen}
              className="gift-button mt-8 rounded-full bg-primary px-8 py-3 font-serif text-2xl text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 focus-visible:outline-4"
            >
              {'Open Gift 🎁'}
            </button>
          </div>
        </div>
      )}
      {sprinkling && <StarSprinkle onDone={() => setSprinkling(false)} />}
    </>
  )
}
