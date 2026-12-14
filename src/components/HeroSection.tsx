import { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 380], [0, 26]);

  return (
    <header className="relative w-full flex flex-col items-center">
      <h1 className="sr-only">Pamonha 85 – Rio Verde – GO</h1>

      {/* Camada de máscara horizontal (desktop) + máscara vertical progressiva real */}
      <div className="hero-photo-side-mask mx-auto max-w-[680px]">
        <div className="hero-photo-mask h-[clamp(235px,39svh,340px)]">
          {!imageError ? (
            <motion.div
              initial={{ scale: 1.07, opacity: 0.72 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ y: parallaxY }}
              className="relative -top-[5%] h-[112%] w-full"
            >
              <img
                src="/assets/aistudio/foto_da_pamonharia_f4ac7bc4.png"
                alt="Fachada iluminada da Pamonha 85 em Rio Verde – Goiás ao entardecer"
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                onError={() => setImageError(true)}
                className="hero-photo"
              />
            </motion.div>
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full bg-gradient-to-b from-[#176B35] via-[#103D21] to-transparent"
            />
          )}
        </div>
      </div>

      {/* Identificação Institucional elevada na transição perfeita */}
      <div className="relative z-10 -mt-14 sm:-mt-16 w-full max-w-[500px] px-4 flex flex-col items-center text-center">
        {/* Iluminação dourada suave ao fundo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 h-28 w-72 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255, 211, 41, 0.2) 0%, rgba(245, 185, 30, 0.06) 48%, transparent 74%)',
          }}
        />

        {/* Identificação da Unidade */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="relative text-[0.8125rem] sm:text-sm font-bold tracking-[0.22em] text-[#FFD329] drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
        >
          RIO VERDE – GO
        </motion.p>

        {/* Posicionamento Institucional */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-1.5 text-base sm:text-[1.0625rem] font-medium text-[#FFF9E9] tracking-[-0.01em] text-balance"
        >
          A maior pamonharia do mundo.
        </motion.p>

        {/* Slogan Oficial */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-0.5 text-[0.8125rem] sm:text-sm font-normal text-[#FFEB91]/90 tracking-[0.01em] text-balance"
        >
          A pureza do milho com tempero goiano.
        </motion.p>
      </div>
    </header>
  );
}
