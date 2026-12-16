// DANASHEEL brand tokens
export const C = {
  ivory: '#F7F1EC',
  cocoa: '#2B1B1E',
  berry: '#8E2F4B',
  mauve: '#B57C86',
  nude: '#E8C7BE',
  orange: '#FF904A', // logo underline
  ink: '#2F2F2F',    // logo wordmark
};
export const BRAND = 'DANASHEEL';
export type Lang = 'es' | 'en';
export const TEXT: Record<Lang, {hook1: string; hook2: string; product: string; shade: string; cta: string}> = {
  es: {hook1: 'Por fin encontré', hook2: 'MI TONO', product: 'Labial Líquido Hidratante Mate', shade: 'Tono Nº 7', cta: 'Disponible en el link de la bio'},
  en: {hook1: 'Finally found', hook2: 'MY SHADE', product: 'Hydrating Matte Liquid Lipstick', shade: 'Shade No. 7', cta: 'Available at the link in bio'},
};
// Instagram UI safe zone on 1080x1920
export const SAFE = {top: 250, bottom: 400, side: 80};
