const doodles = [
  { type: 'star', top: '4%', left: '6%', size: 34, delay: '0s', color: 'white' },
  { type: 'heart', top: '10%', left: '88%', size: 30, delay: '0.8s', color: 'pink' },
  { type: 'squiggle', top: '18%', left: '3%', size: 44, delay: '1.4s', color: 'pink' },
  { type: 'star', top: '24%', left: '92%', size: 26, delay: '2s', color: 'white' },
  { type: 'heart', top: '33%', left: '7%', size: 28, delay: '0.4s', color: 'rose' },
  { type: 'star', top: '41%', left: '90%', size: 38, delay: '1.1s', color: 'white' },
  { type: 'squiggle', top: '49%', left: '5%', size: 40, delay: '2.5s', color: 'rose' },
  { type: 'heart', top: '56%', left: '93%', size: 26, delay: '0.2s', color: 'pink' },
  { type: 'star', top: '63%', left: '4%', size: 30, delay: '1.8s', color: 'white' },
  { type: 'heart', top: '71%', left: '89%', size: 34, delay: '0.9s', color: 'rose' },
  { type: 'star', top: '79%', left: '8%', size: 24, delay: '2.2s', color: 'white' },
  { type: 'squiggle', top: '86%', left: '91%', size: 42, delay: '1.5s', color: 'pink' },
  { type: 'star', top: '93%', left: '5%', size: 32, delay: '0.6s', color: 'white' },
  { type: 'heart', top: '96%', left: '86%', size: 28, delay: '2.8s', color: 'pink' },
] as const

const colorMap: Record<string, string> = {
  white: '#fffaf5',
  pink: '#f5a8c7',
  rose: '#e5749e',
}

function DoodleShape({ type, size, color }: { type: string; size: number; color: string }) {
  const stroke = colorMap[color]
  if (type === 'star') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.5l2.6 6.4 6.9.4-5.3 4.5 1.7 6.7L12 16.8l-5.9 3.7 1.7-6.7-5.3-4.5 6.9-.4L12 2.5z"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    )
  }
  if (type === 'heart') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 20.5s-8.2-5.3-9.6-10.2C1.3 6.5 4 3.6 7 3.8c2 .1 3.7 1.4 5 3.3 1.3-1.9 3-3.2 5-3.3 3-.2 5.7 2.7 4.6 6.5C20.2 15.2 12 20.5 12 20.5z"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 34c-8 0-13-5-13-12S12 8 20 8s11 4 11 9-4 8-9 8-7-3-7-6 2-5 5-5"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  )
}

export function DoodleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {doodles.map((d, i) => (
        <div
          key={i}
          className="floating-doodle absolute"
          style={{
            top: d.top,
            left: d.left,
            animationDelay: d.delay,
            animationDuration: `${4.5 + (i % 4) * 0.8}s`,
          }}
        >
          <DoodleShape type={d.type} size={d.size} color={d.color} />
        </div>
      ))}
    </div>
  )
}
