// Número do WhatsApp: só DDI + DDD + número, sem símbolos.
const NUMERO = '5571993879729';
const MSG = 'Olá! Gostaria de agendar um horário no Studio Cibele Barbosa.';
export const WA = `https://wa.me/${NUMERO}?text=${encodeURIComponent(MSG)}`;
