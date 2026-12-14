/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { AuroraBackground } from './components/AuroraBackground';
import { HeroSection } from './components/HeroSection';
import { ActionLinks } from './components/ActionLinks';
import { SkaleSignatureCard } from './components/SkaleSignatureCard';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden pb-[max(2rem,env(safe-area-inset-bottom))]">
        {/* Fundo contínuo compartilhado entre todas as seções */}
        <AuroraBackground />

        {/* Fluxo principal Mobile-First centralizado (480px–520px em telas maiores) */}
        <main className="relative z-10 flex w-full flex-col items-center">
          <HeroSection />

          <div className="mt-4 flex w-full max-w-[500px] flex-col gap-5 px-4">
            <ActionLinks />
            <div className="pt-0.5">
              <SkaleSignatureCard />
            </div>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}
