'use client'

import { useEffect, useRef, useState } from 'react'

export function Polaroid({
  src,
  alt,
  tilt,
  from,
  caption,
  large = false,
}: {
  src: string
  alt: string
  tilt: number
  from: 'left' | 'right'
  caption?: string
  large?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`glide-in from-${from} ${visible ? 'is-visible' : ''} ${
        large ? 'w-64 md:w-80' : 'w-48 md:w-60'
      }`}
    >
      <div className="polaroid rounded-sm" style={{ transform: `rotate(${tilt}deg)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src || '/placeholder.svg'}
          alt={alt}
          className={`w-full rounded-[2px] object-cover ${large ? 'aspect-[3/4]' : 'aspect-square'}`}
          loading="lazy"
        />
        {caption && (
          <p className="mt-2 text-center font-serif text-xl text-muted-foreground">{caption}</p>
        )}
      </div>
    </div>
  )
}
