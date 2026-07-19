'use client'

import { useEffect, useRef, useState } from 'react'

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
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
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center gap-8 px-6 py-24 text-center"
    >
      <h1
        className={`font-serif text-6xl text-primary transition-all duration-1000 md:text-8xl text-balance ${visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
      >
        {'Happy Birthday, MYRINA! 🎂✨'}
      </h1>
      <p
        className={`max-w-2xl text-lg leading-relaxed text-foreground transition-all delay-300 duration-1000 md:text-xl text-pretty ${visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
      >
        {
          'One whole year of sharing laughs, tracks, and unforgettable moments. You mean the world to me, and I\u2019m so incredibly grateful to have you in my life. Thank you for being the amazing person you are. This is my little way of saying thank you for everything! 🌸💖'
        }
      </p>
      <div
        className={`floating-doodle text-4xl transition-opacity delay-500 duration-1000 ${visible ? 'opacity-100' : 'opacity-0'
          }`}
        aria-hidden="true"
      >
        {'⬇️'}
      </div>
    </section>
  )
}
