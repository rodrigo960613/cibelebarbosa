import { WA } from '../config';

// Fecha o menu do celular ao escolher uma opção.
const fechar = (e) => e.currentTarget.closest('details').removeAttribute('open');

export default function Hero() {
  return (
    <>
<section style={{ position: "relative", overflow: "hidden", boxSizing: "border-box", padding: "32px clamp(20px,5vw,64px) 112px", background: "#EEE4D8" }}>
  <img src="assets/parede.jpg" alt="" aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top", pointerEvents: "none" }} />
  <svg viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "24px", width: "100%", height: "120px", pointerEvents: "none" }}>
    <path d="M0 35 C 200 -5 380 20 560 80 S 900 150 1100 130 S 1340 100 1440 115" fill="none" stroke="#8B6E2F" strokeWidth="1.2" opacity=".6" vectorEffect="non-scaling-stroke"></path>
  </svg>
  <header className="site-header">
    <a className="lockup" href="#topo" aria-label="Cibele Barbosa, Studio de Estética — início">
      <svg viewBox="325 45 570 270" aria-hidden="true" style={{ display: "block", width: "100%", height: "auto" }}>
        <g fill="none" stroke="#8B6E2F" strokeWidth="20" strokeLinejoin="miter" transform="translate(300 40) scale(0.25)">
          <path d="M647 107 A338 338 0 1 0 426 732"></path>
          <path d="M532 730 A338 338 0 0 0 640 676"></path>
          <path d="M481 553 H776 A161 161 0 0 1 776 875 H481 V240 H757 A156.5 156.5 0 0 1 757 553 H481"></path>
        </g>
        <g fontFamily="Raleway, Montserrat, 'Helvetica Neue', Arial, sans-serif">
          <g fill="#85703F" fontSize="90" fontWeight="250">
            <text x="571" y="135" textLength="247" lengthAdjust="spacingAndGlyphs">Cibele</text>
            <text x="574" y="219" textLength="313" lengthAdjust="spacingAndGlyphs">Barbosa</text>
          </g>
          <text x="341" y="309" fill="#8A7340" fontSize="21" fontWeight="600" textLength="536" lengthAdjust="spacing">STUDIO DE ESTÉTICA</text>
        </g>
      </svg>
    </a>
    <nav className="topnav" aria-label="Principal" style={{ position: "static", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 32px", fontSize: "12px", letterSpacing: ".2em", textTransform: "uppercase", fontWeight: "400" }}>
      <a className="hide-sm" href="#topo" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#4F463A" }}>Início</a>
      <a className="hide-sm" href="#servicos" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#4F463A" }}>Serviços e valores</a>
      <a className="hide-sm" href="#studio" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#4F463A" }}>Studio</a>
      <a className="hide-sm" href="#contato" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#4F463A" }}>Contato</a>
      <a className="hide-sm" href="#localizacao" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#4F463A" }}>Localização</a>
      <a className="btn hide-sm" href={WA} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "44px", padding: "0 26px", borderRadius: "999px", background: "#6F561C", color: "#F6F0E6", fontWeight: "500" }}>Agendar</a>
      <details className="mm">
        <summary aria-label="Abrir menu"><span className="bar b1"></span><span className="bar b2"></span><span className="bar b3"></span></summary>
        <div className="mm-panel">
          <a onClick={fechar} href="#topo">Início</a>
          <a onClick={fechar} href="#servicos">Serviços e valores</a>
          <a onClick={fechar} href="#studio">Studio</a>
          <a onClick={fechar} href="#contato">Contato</a>
          <a onClick={fechar} href="#localizacao">Localização</a>
          <a onClick={fechar} className="mm-cta" href={WA}>Agendar pelo WhatsApp</a>
        </div>
      </details>
    </nav>
  </header>
  <div style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "center", gap: "56px 64px" }}>

    <div style={{ flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "32px" }}>
      <div className="lockup-slot" aria-hidden="true"></div>
      <p style={{ margin: "0", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 14px", fontSize: "12px", fontWeight: "400", letterSpacing: ".28em", textTransform: "uppercase", color: "#6B6153" }}><span aria-hidden="true" style={{ display: "inline-block", width: "40px", height: "1px", background: "#8B6E2F" }}></span><span>Atendimentos personalizados</span></p>
      <h1 style={{ margin: "0", fontFamily: "'Raleway','Montserrat',system-ui,sans-serif", fontSize: "clamp(2.6rem,6vw,5rem)", fontWeight: "200", lineHeight: "1.06", letterSpacing: "-.01em", color: "#6F561C", textWrap: "balance" }}>Beleza que valoriza a sua <em style={{ fontFamily: "'Cormorant Garamond',Georgia,'Times New Roman',serif", fontWeight: "500", color: "#8B6E2F" }}>essência.</em></h1>
      <p style={{ margin: "0", maxWidth: "440px", fontSize: "18px", lineHeight: "1.7", color: "#4F463A", textWrap: "pretty" }}>agende seu horário e permita-se viver essa experiência.</p>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px" }}>
        <a className="btn" href={WA} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 32px", borderRadius: "999px", background: "#6F561C", color: "#F6F0E6", fontSize: "13px", fontWeight: "500", letterSpacing: ".2em", textTransform: "uppercase" }}>Agendar pelo WhatsApp</a>
        <a href="#servicos" style={{ display: "inline-flex", alignItems: "center", gap: "16px", minHeight: "44px", fontSize: "17px", fontWeight: "400", color: "#6F561C" }}>conheça nossos serviços
          <svg width="36" height="12" viewBox="0 0 36 12" aria-hidden="true"><path d="M0 6h34M29 1l5 5-5 5" fill="none" stroke="#8B6E2F" strokeWidth="1.2"></path></svg>
        </a>
      </div>
    </div>
    <div className="herophoto" style={{ position: "relative", flex: "0 1 480px", width: "100%", maxWidth: "480px", minWidth: "0" }}>
      <div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", transform: "translate(-14px,14px)", boxSizing: "border-box", border: "1px solid #8B6E2F", borderRadius: "999px 999px 0 0", opacity: ".6" }}></div>
      <div className="art" style={{ aspectRatio: "3/4", borderRadius: "999px 999px 0 0", overflow: "hidden", background: "#E6D9C8" }}>
        <img src="assets/studio-hero.jpg" alt="Atendimento no studio, com o letreiro dourado Cibele Barbosa ao fundo" style={{ objectPosition: "50% 60%" }} />
      </div>
      <div className="art inset" style={{ position: "absolute", right: "-24px", bottom: "-32px", width: "38%", aspectRatio: "3/4", borderRadius: "999px 999px 0 0", overflow: "hidden", background: "#E6D9C8", border: "5px solid #F6F0E6", boxSizing: "border-box", boxShadow: "0 10px 30px rgba(43,35,22,.18)" }}>
        <img src="assets/cibele.jpg" alt="Cibele Barbosa sorrindo no studio, ao lado do letreiro dourado" style={{ objectPosition: "70% 50%" }} />
      </div>
      <div role="img" aria-label="Valores promocionais" style={{ position: "absolute", left: "-12px", bottom: "72px", width: "128px", height: "128px", borderRadius: "50%", background: "#6F561C" }}>
        <svg viewBox="0 0 128 128" aria-hidden="true" style={{ display: "block", width: "100%", height: "100%" }}>
          <path id="bdgCircle" d="M64 64 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" fill="none"></path>
          <text fontFamily="Montserrat, system-ui, sans-serif" fontSize="9" fontWeight="500" fill="#F6F0E6" textLength="285" lengthAdjust="spacing"><textPath href="#bdgCircle">VALORES PROMOCIONAIS • BEM-ESTAR • </textPath></text>
          <path d="M64 50 c1 9 5 13 14 14 -9 1 -13 5 -14 14 -1 -9 -5 -13 -14 -14 9 -1 13 -5 14 -14z" fill="none" stroke="#F6F0E6" strokeWidth="1.2" strokeLinejoin="round"></path>
        </svg>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
