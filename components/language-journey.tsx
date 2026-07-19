'use client'

import { useEffect, useRef, useState } from 'react'
import { Polaroid } from './polaroid'

type Block = {
  language: string
  flag: string
  lines: string[]
  photos: number[]
  rtl?: boolean
}

const blocks: Block[] = [
  {
    language: 'In English',
    lines: [
      'Happy birthday ma germany girll 😋',
      'I wish uu all the best in urr lifee',
      'uk that idk how to talk like thatt',
      'butt im heree 😝',
    ],
    photos: [1, 2],
  },
  {
    language: 'ُEn Français',
    lines: [
      'Joyeux anniversaire ma germany girll 😋',
      'Je te souhaite tout le meilleur dans ta viee',
      'Tu sais que je ne sais pas trop parler comme ça,',
      'Mais je suis làaa 😝',
    ],
    photos: [3, 4],
  },
  {
    language: 'َAuf Deutsch',
    lines: [
      'Alles Gute zum Geburtstag, ma germany girll 😋',
      'Ich wünsche dir nur das Beste für dein Lebenn',
      'Du weißt, ich kann nicht so gut so reden,',
      'Aber ich bin hierrr 😝',
    ],
    photos: [5, 6],
  },
  {
    language: 'На русском языке',
    lines: [
      'С днём рождения, ma germany girll 😋',
      'Желаю тебе всего самого лучшего в жизнии',
      'Ты же знаешь, я не умею так красиво говорить,',
      'Но я рядоом 😝',
    ],
    photos: [7, 8],
  },
  {
    language: 'En español',
    lines: [
      '¡Feliz cumpleaños ma germany girll! 😋',
      'Te deseo todo lo mejor en tu vidaa',
      'Ya sabes que no sé hablar así de tierno,',
      '¡Pero aquí estoyy! 😝',
    ],
    photos: [9, 10],
  },
  {
    language: 'În română',
    lines: [
      'La mulți ani ma germany girll 😋',
      'Îți doresc tot ce este mai bun în viațăă',
      'Știi bine că nu prea știu să vorbesc așa,',
      'Dar sunt aiciii 😝',
    ],
    photos: [11, 12],
  },
  {
    language: 'In italiano',
    lines: [
      'Buon compleanno ma germany girll 😋',
      'Ti auguro tutto il meglio dalla vitaa',
      'Lo sai que non so parlare così dolcemente,',
      'Ma io sono quiii 😝',
    ],
    photos: [13, 14],
  },
  {
    language: 'Em português',
    lines: [
      'Feliz aniversário ma germany girll 😋',
      'Desejo-te tudo de melhor na tua vidaa',
      'Sabes que não sei falar assim tão fofo,',
      'Mas estou aquiii 😝',
    ],
    photos: [15, 16],
  },
  {
    language: 'Türkçede',
    lines: [
      'Doğum günün kutlu olsun ma germany girll 😋',
      'Hayatında her şeyin en güzelini dilerim',
      'Bilirsin böyle tatlı konuşmayı pek beceremem,',
      'Ama her zaman yanındayıım 😝',
    ],
    photos: [17, 18],
  },
  {
    language: 'بالعربية',
    lines: [
      'عيد ميلاد سعيد يا فتاة ألمانيا الخاصة بي 😋',
      'أتمنى لكِ كل الخير والسعادة في حياتكِ',
      'تعلمين أنني لا أعرف كيف أتحدث بهذا الأسلوب اللطيف،',
      'ولكنني هنا دائماً لأجلكِ 😝',
    ],
    photos: [19],
    rtl: true,
  },
]

// Deterministic pseudo-random tilts between -5 and +5 degrees, alternating sign
const tilts = [-4, 5, -3, 4, -5, 3, -2, 5, -4, 2, -5, 4, -3, 5, -2, 3, -5, 4, -3]

function MessageCard({ block, index }: { block: Block; index: number }) {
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
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const finalBlock = block.photos.length === 1

  return (
    <div ref={ref} className="flex flex-col items-center gap-10 md:gap-12">
      <div
        className={`crayon-border max-w-xl bg-card px-8 py-8 text-center transition-all duration-1000 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        dir={block.rtl ? 'rtl' : 'ltr'}
      >
        <p className="font-serif text-2xl text-primary md:text-3xl">
          {block.flag} {block.language}
        </p>
        <div className="mt-4 flex flex-col gap-1">
          {block.lines.map((line, i) => (
            <p key={i} className="text-lg leading-relaxed text-foreground text-pretty">
              {line}
            </p>
          ))}
        </div>
      </div>

      <div
        className={`flex w-full items-center gap-6 md:gap-16 ${finalBlock ? 'justify-center' : 'justify-between md:justify-center'
          }`}
      >
        {block.photos.map((photoNum, i) => (
          <Polaroid
            key={photoNum}
            src={`/images/photo${photoNum}.jpg`}
            alt={`Memory photo ${photoNum} of MYRINA and DODOO`}
            tilt={finalBlock ? 0 : tilts[(index * 2 + i) % tilts.length]}
            from={i % 2 === 0 ? 'left' : 'right'}
            large={finalBlock}
            caption={finalBlock ? '💖 forever' : undefined}
          />
        ))}
      </div>
    </div>
  )
}

export function LanguageJourney() {
  return (
    <section className="relative z-10 flex flex-col gap-24 px-6 pb-32 md:gap-32">
      {blocks.map((block, i) => (
        <MessageCard key={block.language} block={block} index={i} />
      ))}
      <p className="text-center font-serif text-3xl text-primary md:text-4xl text-balance">
        {'From DODOO, with all my heart. Happy Birthday MYRINA! 🎂💖✨'}
      </p>
    </section>
  )
}
