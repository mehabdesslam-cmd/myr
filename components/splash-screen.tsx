'use client'

import { useEffect, useState } from 'react'

export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 4000)
    const doneTimer = setTimeout(onFinish, 5000)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(doneTimer)
    }
  }, [onFinish])

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background px-6 transition-opacity duration-1000 ${fading ? 'opacity-0' : 'opacity-100'
        }`}
    >
      <p className="splash-text max-w-xl text-center font-serif text-3xl leading-relaxed text-primary md:text-5xl text-balance">
        {'Welcome to this special place, created exclusively from DODOO to MYRINA ✨💖'}
      </p>
    </div>
  )
}
