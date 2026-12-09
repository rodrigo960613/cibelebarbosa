import { WA } from '../config';

export default function FloatingActions() {
  return (
    <div className="floating-actions">
      <a className="floating-whatsapp" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Fale pelo WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.8a8.5 8.5 0 1 1 16.1-4.1Z" />
          <path d="M8.2 7.7c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.2.1.4.2.4.4 0 .3-.1 1.1-.7 1.6-.6.5-1.3.7-2 .5-.8-.2-1.8-.6-3.1-1.7-1.5-1.3-2.5-2.9-2.8-3.8-.3-.9 0-1.9.6-2.5Z" />
        </svg>
      </a>
      <a className="floating-top" href="#topo" aria-label="Voltar ao topo">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 14 6-6 6 6M12 8v11" />
        </svg>
      </a>
    </div>
  );
}
