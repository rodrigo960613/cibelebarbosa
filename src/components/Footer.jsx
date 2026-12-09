import { WA } from '../config';

export default function Footer() {
  return (
    <>
<section id="contato" style={{ background: "#2B2316", color: "#F1E8D6", padding: "112px clamp(20px,5vw,64px)", boxSizing: "border-box" }}>
  <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "56px 96px" }}>
    <div style={{ flex: "1 1 380px", minWidth: "0", maxWidth: "580px", display: "flex", flexDirection: "column", gap: "32px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Raleway','Montserrat',system-ui,sans-serif", fontSize: "clamp(2.2rem,4.6vw,3.75rem)", fontWeight: "200", lineHeight: "1.08", color: "#F1E8D6", textWrap: "balance" }}>Seu momento começa <em style={{ fontFamily: "'Cormorant Garamond',Georgia,'Times New Roman',serif", fontWeight: "500", color: "#D9BE86" }}>aqui.</em></h2>
      <div style={{ width: "88px", height: "1px", background: "#D9BE86" }}></div>
      <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#E4D9C3", textWrap: "pretty" }}>agende seu horário e permita-se viver essa experiência.</p>
      <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "20px", fontSize: "17px", color: "#F1E8D6" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#D9BE86" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4l-4.5 1.1z"></path><path d="M9 8.5c.2 2.6 3.6 6 6.2 6.2l1.3-1.3-2.2-1.1-.9.8c-1-.4-2.1-1.5-2.5-2.5l.8-.9-1.1-2.2z"></path></svg>
          <a href={WA} style={{ color: "inherit", textDecoration: "none" }}>+55 71 99387-9729</a>
        </li>
        <li style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#D9BE86" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}><rect x="3.5" y="3.5" width="17" height="17" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17" cy="7" r=".6" fill="#D9BE86"></circle></svg>
          <a href="https://www.instagram.com/cibeleb.estetica/" target="_blank" rel="noopener" style={{ color: "inherit", textDecoration: "none" }}>@cibeleb.estetica</a>
        </li>
      </ul>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px" }}>
        <a className="btn-gold" href={WA} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 32px", borderRadius: "999px", background: "#D9BE86", color: "#2B2316", fontSize: "13px", fontWeight: "500", letterSpacing: ".2em", textTransform: "uppercase" }}>Agendar pelo WhatsApp</a>
        
      </div>
    </div>
    
  </div>
</section><footer style={{ background: "#2B2316", borderTop: "1px solid #5A4A2A", padding: "64px clamp(20px,5vw,64px)", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", textAlign: "center" }}>
  <div style={{ width: "100%", maxWidth: "240px" }}>
    <svg viewBox="325 45 570 270" role="img" aria-label="Cibele Barbosa, Studio de Estética" style={{ display: "block", width: "100%", height: "auto" }}>
      <g fill="none" stroke="#D9BE86" strokeWidth="20" strokeLinejoin="miter" transform="translate(300 40) scale(0.25)">
        <path d="M647 107 A338 338 0 1 0 426 732"></path>
        <path d="M532 730 A338 338 0 0 0 640 676"></path>
        <path d="M481 553 H776 A161 161 0 0 1 776 875 H481 V240 H757 A156.5 156.5 0 0 1 757 553 H481"></path>
      </g>
      <g fontFamily="Raleway, Montserrat, 'Helvetica Neue', Arial, sans-serif">
        <g fill="#E8D7AE" fontSize="90" fontWeight="250">
          <text x="571" y="135" textLength="247" lengthAdjust="spacingAndGlyphs">Cibele</text>
          <text x="574" y="219" textLength="313" lengthAdjust="spacingAndGlyphs">Barbosa</text>
        </g>
        <text x="341" y="309" fill="#D9BE86" fontSize="21" fontWeight="600" textLength="536" lengthAdjust="spacing">STUDIO DE ESTÉTICA</text>
      </g>
    </svg>
  </div>
  <p style={{ margin: "0", fontSize: "12px", fontWeight: "400", letterSpacing: ".3em", textTransform: "uppercase", color: "#CDBF9F" }}>Beleza · Bem-estar · Autocuidado</p>
  <p style={{ margin: "0", fontSize: "13px", color: "#CDBF9F" }}>© 2026 Cibele Barbosa Studio de Estética</p>
</footer>
    </>
  );
}
