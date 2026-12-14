import type { SVGProps } from 'react';

/**
 * Emblema geométrico oficial da espiga estilizada Pamonha 85
 * (folhas verde-institucional e grãos dourados de milho)
 */
export function PamonhaCornMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {/* Base triangular da espiga */}
      <path d="M32 3L59 86C42 93 22 93 5 86L32 3Z" fill="#00A859" />
      {/* Camadas laterais de palha com leve variação tonal */}
      <path d="M32 3L17 48L5 86C14 89 22 91 32 91V3Z" fill="#188C43" opacity="0.72" />
      <path d="M32 3L48 52L59 86C50 89 41 91 32 91V3Z" fill="#059B4E" opacity="0.82" />

      {/* Núcleo dourado de milho */}
      <path d="M32 9L48 85C37 89 27 89 16 85L32 9Z" fill="#FFD329" />

      {/* Grãos geométricos centrais em alto relevo tonal */}
      <path d="M32 13L38 25L32 32L26 25L32 13Z" fill="#F5B91E" />
      <path d="M32 33L41 44L32 52L23 44L32 33Z" fill="#F5B91E" />
      <path d="M32 53L44 65L32 74L20 65L32 53Z" fill="#F5B91E" />
      <path d="M32 74L42 84C35 86 29 86 22 84L32 74Z" fill="#E8A90E" />

      {/* Detalhes laterais verdes que cruzam os gomos como na fachada */}
      <path d="M23 36L29 41L21 48L23 36Z" fill="#00A859" />
      <path d="M41 36L35 41L43 48L41 36Z" fill="#00A859" />
      <path d="M18 58L26 63L15 71L18 58Z" fill="#00A859" />
      <path d="M46 58L38 63L49 71L46 58Z" fill="#00A859" />
    </svg>
  );
}

/**
 * Ícone oficial do WhatsApp em SVG vetorial nítido
 */
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3C8.82 3 3 8.82 3 16c0 2.45.68 4.74 1.86 6.7L3.1 29l6.47-1.7A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Zm0 23.62a10.58 10.58 0 0 1-5.4-1.48l-.39-.23-3.84 1.01 1.03-3.74-.25-.39A10.56 10.56 0 0 1 5.38 16c0-5.86 4.76-10.62 10.62-10.62 5.86 0 10.62 4.76 10.62 10.62 0 5.86-4.76 10.62-10.62 10.62Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.83 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.67 0 1.57 1.15 3.09 1.31 3.31.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Logomarca oficial do iFood (wordmark + sorriso característico)
 */
export function IFoodLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 88 46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Letra i */}
      <circle cx="9.5" cy="9.5" r="3.4" fill="currentColor" />
      <path d="M6.3 15.2h6.1l-2.1 14.5H4.2l2.1-14.5Z" fill="currentColor" />
      {/* Letra F */}
      <path
        d="M18.3 8.2h13.5l-.8 5.2h-7.6l-.7 4.2h6.5l-.8 5h-6.5l-1.1 7.1h-6.1l3.6-21.5Z"
        fill="currentColor"
      />
      {/* Primeiro o */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M39.5 14.6c4.8 0 7.9 3.1 7.3 7.6-.6 4.6-4.5 7.9-9.4 7.9-4.8 0-7.9-3.1-7.3-7.6.6-4.6 4.5-7.9 9.4-7.9Zm-.7 4.7c-1.8 0-3.1 1.3-3.4 3.1-.3 1.8.6 3.1 2.4 3.1 1.8 0 3.1-1.3 3.4-3.1.3-1.8-.6-3.1-2.4-3.1Z"
        fill="currentColor"
      />
      {/* Segundo o */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M56.9 14.6c4.8 0 7.9 3.1 7.3 7.6-.6 4.6-4.5 7.9-9.4 7.9-4.8 0-7.9-3.1-7.3-7.6.6-4.6 4.5-7.9 9.4-7.9Zm-.7 4.7c-1.8 0-3.1 1.3-3.4 3.1-.3 1.8.6 3.1 2.4 3.1 1.8 0 3.1-1.3 3.4-3.1.3-1.8-.6-3.1-2.4-3.1Z"
        fill="currentColor"
      />
      {/* Letra d */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M78.9 7.8h6l-3.3 21.9h-5.8l.3-2c-1.4 1.5-3.3 2.4-5.4 2.4-4.2 0-6.8-3.1-6.2-7.6.6-4.6 4.2-7.9 8.5-7.9 2 0 3.6.8 4.6 2.1l1.3-8.9Zm-5.1 11.5c-1.8 0-3.1 1.3-3.4 3.1-.3 1.8.6 3.1 2.4 3.1 1.8 0 3.1-1.3 3.4-3.1.3-1.8-.6-3.1-2.4-3.1Z"
        fill="currentColor"
      />
      {/* Sorriso do iFood */}
      <path
        d="M27.5 36.2c7.5 5.4 22.8 5.9 32.1-1.7"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M55.2 33.4l5.9.1-.8 5.8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Ícone elegante para Cardápio Digital
 */
export function MenuBookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path
        d="M5.5 5.5A2.5 2.5 0 0 1 8 3h13.5a1.5 1.5 0 0 1 1.5 1.5v17.25a1.5 1.5 0 0 1-1.5 1.5H8a2.5 2.5 0 0 0-2.5 2.5V5.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 23.25A2.25 2.25 0 0 1 7.75 21H22.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10.5 8.75h7.5M10.5 12.75h5.5M10.5 16.75h3.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
