import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { IFoodLogo, MenuBookIcon, WhatsAppIcon } from './BrandIcons';
import { trackConversionEvent, type ConversionEvent } from '../utils/analytics';

export const WHATSAPP_ORDER_URL =
  'https://wa.me/5564981050045?text=Ol%C3%A1%2C%20vim%20pelo%20instagram%20e%20quero%20fazer%20um%20pedido.';

export const IFOOD_ORDER_URL =
  'https://www.ifood.com.br/delivery/rio-verde-go/pamonharia-85-rio-verde-setor-morada-do-sol/be059e24-be93-4a63-b740-4f163ef21077?utm_medium=share';

export const DIGITAL_MENU_URL =
  'https://drive.google.com/file/d/18YozQ2hrlPSUYCwZHngFS_27Ut1rwbbw/view';

export const STORE_LOCATION_URL = 'https://share.google/xspaRaVEFI35fiOcI';

interface ActionButtonConfig {
  id: ConversionEvent;
  title: string;
  subtitle: string;
  href: string;
  glassClass: string;
  shimmer?: boolean;
  shimmerDelayed?: boolean;
  isGolden?: boolean;
  isLocation?: boolean;
}

const ACTION_BUTTONS: ActionButtonConfig[] = [
  {
    id: 'click_whatsapp',
    title: 'Faça seu pedido pelo WhatsApp',
    subtitle: 'Peça suas delícias favoritas!',
    href: WHATSAPP_ORDER_URL,
    glassClass: 'liquid-glass-green',
    shimmer: true,
  },
  {
    id: 'click_ifood',
    title: 'Peça pelo iFood',
    subtitle: 'O sabor da Pamonha 85 na sua casa!',
    href: IFOOD_ORDER_URL,
    glassClass: 'liquid-glass-red',
    shimmer: true,
    shimmerDelayed: true,
  },
  {
    id: 'click_cardapio',
    title: 'Confira nosso cardápio',
    subtitle: 'Escolha suas delícias favoritas.',
    href: DIGITAL_MENU_URL,
    glassClass: 'liquid-glass-gold',
    isGolden: true,
  },
  {
    id: 'click_localizacao',
    title: 'Venha nos visitar',
    subtitle: 'Encontre a Pamonha 85 Rio Verde.',
    href: STORE_LOCATION_URL,
    glassClass: 'liquid-glass-subtle-green',
    isLocation: true,
  },
];

export function ActionLinks() {
  return (
    <section aria-label="Ações principais" className="w-full flex flex-col gap-3.5">
      {ACTION_BUTTONS.map((btn, index) => {
        const isGold = Boolean(btn.isGolden);

        return (
          <motion.a
            key={btn.id}
            href={btn.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent(btn.id, btn.href)}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.28 + index * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileTap={{ scale: 0.985 }}
            className={`group glass-shimmer-track relative flex min-h-[74px] w-full items-center gap-3.5 rounded-[22px] px-4 py-3.5 transition-[transform,box-shadow,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD329] ${btn.glassClass}`}
          >
            {/* Shimmer luminoso periódico nos botões de pedido */}
            {btn.shimmer && (
              <span
                aria-hidden="true"
                className={`glass-shimmer-beam ${
                  btn.shimmerDelayed ? 'glass-shimmer-beam-delayed' : ''
                }`}
              />
            )}

            {/* Brilho interno suave no hover/press */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100"
              style={{
                background: isGold
                  ? 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.24), transparent 70%)'
                  : 'radial-gradient(circle at 20% 50%, rgba(255,235,145,0.14), transparent 70%)',
              }}
            />

            {/* Ícone à esquerda */}
            <div
              className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] transition-transform duration-200 group-hover:scale-105 ${
                btn.id === 'click_whatsapp'
                  ? 'bg-[#25D366]/20 text-[#FFF9E9] ring-1 ring-[#FFD329]/35'
                  : btn.id === 'click_ifood'
                    ? 'bg-white/15 text-white ring-1 ring-white/30 px-1.5'
                    : isGold
                      ? 'bg-[#103D21]/12 text-[#103D21] ring-1 ring-[#103D21]/20'
                      : 'bg-[#FFD329]/14 text-[#FFD329] ring-1 ring-[#FFD329]/30'
              }`}
            >
              {btn.id === 'click_whatsapp' && <WhatsAppIcon className="h-7 w-7 text-[#FFF9E9]" />}
              {btn.id === 'click_ifood' && <IFoodLogo className="h-7 w-10 text-white" />}
              {btn.id === 'click_cardapio' && <MenuBookIcon className="h-6 w-6 text-[#103D21]" />}
              {btn.id === 'click_localizacao' && (
                <MapPin
                  className="h-6 w-6 text-[#FFD329] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105"
                  strokeWidth={2.1}
                />
              )}
            </div>

            {/* Título e subtítulo centralizados verticalmente */}
            <div className="relative z-10 flex min-w-0 flex-1 flex-col text-left">
              <span
                className={`text-[0.96875rem] sm:text-base font-semibold leading-snug tracking-[-0.01em] ${
                  isGold ? 'text-[#103D21]' : 'text-[#FFFFFF]'
                }`}
              >
                {btn.title}
              </span>
              <span
                className={`mt-0.5 text-[0.8125rem] font-normal leading-snug ${
                  isGold
                    ? 'text-[#103D21]/85'
                    : btn.id === 'click_ifood'
                      ? 'text-white/90'
                      : 'text-[#FFF9E9]/82'
                }`}
              >
                {btn.subtitle}
              </span>
            </div>

            {/* Seta indicativa à direita */}
            <div
              aria-hidden="true"
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-1 ${
                isGold
                  ? 'text-[#103D21]/80'
                  : btn.id === 'click_ifood'
                    ? 'text-white/90'
                    : 'text-[#FFD329]'
              }`}
            >
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.3} />
            </div>
          </motion.a>
        );
      })}
    </section>
  );
}
