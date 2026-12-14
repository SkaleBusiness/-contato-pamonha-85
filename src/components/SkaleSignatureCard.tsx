import { useState } from 'react';
import { motion } from 'motion/react';
import { trackConversionEvent } from '../utils/analytics';

const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';

export function SkaleSignatureCard() {
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.footer
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <motion.a
        href={SKALE_INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackConversionEvent('click_skale', SKALE_INSTAGRAM_URL)}
        whileTap={{ scale: 0.985 }}
        aria-label="Gestão de Tráfego Pago e Marketing por Skale Marketing — Acessar Instagram oficial"
        className="liquid-glass-skale group relative flex min-h-[76px] w-full flex-row items-center justify-between gap-3.5 rounded-[22px] px-4 py-3.5 sm:px-5 transition-[transform,box-shadow,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {/* Reflexo luminoso discreto */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08), transparent 65%)',
          }}
        />

        {/* Lado Esquerdo: Texto institucional exato */}
        <span className="relative z-10 flex-1 text-left text-[0.75rem] sm:text-[0.8125rem] font-medium leading-[1.35] text-[#FFF9E9]/92">
          Gestão de Tráfego Pago e Marketing por
        </span>

        {/* Centro: Linha divisória vertical extremamente fina */}
        <span
          aria-hidden="true"
          className="relative z-10 h-9 sm:h-10 w-px shrink-0 bg-white/22"
        />

        {/* Lado Direito: Logomarca oficial da Skale (~45% da largura interna do card) */}
        <div className="relative z-10 flex w-[45%] shrink-0 items-center justify-center">
          {!logoError ? (
            <div className="flex w-full aspect-[3.25/1] items-center justify-center overflow-hidden">
              <img
                src="/assets/aistudio/logomarca_skale_ef9afbc7.png"
                alt="Skale Marketing"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setLogoError(true)}
                className="h-full w-full scale-[1.24] object-contain transition-transform duration-300 group-hover:scale-[1.28]"
              />
            </div>
          ) : (
            <span className="text-sm font-bold tracking-wider text-white">SKALE</span>
          )}
        </div>
      </motion.a>
    </motion.footer>
  );
}
