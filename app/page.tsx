'use client'

import { useCallback, useState } from 'react'
import { DoodleBackground } from '@/components/doodle-background'
import { SplashScreen } from '@/components/splash-screen'
import { WelcomeBanner } from '@/components/welcome-banner'
import { HeroSection } from '@/components/hero-section'
import { LanguageJourney } from '@/components/language-journey'

export default function Page() {
  const [stage, setStage] = useState<'splash' | 'banner' | 'open'>('splash')

  const finishSplash = useCallback(() => setStage('banner'), [])

  return (
    <main className="paper-texture relative min-h-screen overflow-x-hidden">
      <DoodleBackground />

      {stage === 'splash' && <SplashScreen onFinish={finishSplash} />}

      <WelcomeBanner open={stage === 'banner'} onOpenGift={() => setStage('open')} />

      <HeroSection />
      <LanguageJourney />

      {/* Permanent floating heart to relaunch the welcome banner */}
      <button
        type="button"
        onClick={() => setStage('banner')}
        aria-label="See the welcome message again"
        className="heartbeat fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl shadow-lg transition-colors hover:bg-primary/90"
      >
        <span aria-hidden="true">{'💖'}</span>
      </button>
    </main>
  )
}
