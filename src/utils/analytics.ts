export type ConversionEvent =
  | 'click_whatsapp'
  | 'click_ifood'
  | 'click_cardapio'
  | 'click_localizacao'
  | 'click_skale';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    __PAMONHA85_CONSENT__?: boolean;
  }
}

function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.__PAMONHA85_CONSENT__ === true) return true;
  try {
    return window.localStorage.getItem('pamonha85_analytics_consent') === 'granted';
  } catch {
    return false;
  }
}

/**
 * Dispara eventos individuais de mensuração (GA4 / Meta Pixel) de forma
 * estritamente não-bloqueante e condicionada à configuração e ao consentimento LGPD.
 */
export function trackConversionEvent(eventName: ConversionEvent, destinationUrl: string): void {
  try {
    if (!hasAnalyticsConsent()) return;

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        event_category: 'bio_conversion',
        event_label: destinationUrl,
        unit: 'rio_verde_go',
        transport_type: 'beacon',
      });
    }

    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', eventName, {
        destination: destinationUrl,
        unit: 'Rio Verde - GO',
      });
    }
  } catch {
    // Nunca interrompe nem atrasa a navegação do usuário
  }
}
