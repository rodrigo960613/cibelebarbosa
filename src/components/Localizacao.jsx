export default function Localizacao() {
  return (
    <>
<section id="localizacao" style={{ background: "#F6F0E6", padding: "112px clamp(20px,5vw,64px)", boxSizing: "border-box" }}>
  <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "stretch", justifyContent: "center", gap: "48px 80px" }}>
    <div style={{ flex: "1 1 340px", minWidth: "0", maxWidth: "480px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "28px" }}>
      <p style={{ margin: "0", fontSize: "12px", fontWeight: "400", letterSpacing: ".3em", textTransform: "uppercase", color: "#6B6153" }}>Onde estamos</p>
      <h2 style={{ margin: "0", fontFamily: "'Raleway','Montserrat',system-ui,sans-serif", fontSize: "clamp(2.2rem,4.6vw,3.75rem)", fontWeight: "200", lineHeight: "1.08", color: "#6F561C", textWrap: "balance" }}>Venha nos <em style={{ fontFamily: "'Cormorant Garamond',Georgia,'Times New Roman',serif", fontWeight: "500" }}>visitar.</em></h2>
      <div style={{ width: "88px", height: "1px", background: "#8B6E2F" }}></div>
      <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#4A4234", textWrap: "pretty" }}>CEO Salvador Shopping</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
        <a className="btn" href="https://www.google.com/maps/dir/?api=1&destination=CEO+Salvador+Shopping" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 32px", borderRadius: "999px", background: "#6F561C", color: "#F6F0E6", fontSize: "13px", fontWeight: "500", letterSpacing: ".2em", textTransform: "uppercase" }}>Como chegar</a>
        <a className="btn" href="https://www.google.com/maps/search/?api=1&query=CEO+Salvador+Shopping" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 32px", borderRadius: "999px", border: "1px solid #8B6E2F", color: "#6F561C", fontSize: "13px", fontWeight: "500", letterSpacing: ".2em", textTransform: "uppercase" }}>Abrir no Google Maps</a>
      </div>
    </div>
    <a href="https://www.google.com/maps/search/?api=1&query=CEO+Salvador+Shopping" target="_blank" rel="noopener" aria-label="Abrir a localização no Google Maps" style={{ position: "relative", flex: "1 1 360px", minWidth: "0", maxWidth: "560px", minHeight: "340px", borderRadius: "999px 999px 0 0", overflow: "hidden", background: "#EFE4D2", border: "1px solid #D9C9A8", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%" }}>
        <g fill="none" stroke="#D9C9A8" strokeWidth="10" strokeLinecap="round"><path d="M-20 90 L420 150"></path><path d="M-20 300 L420 250"></path><path d="M110 -20 L150 440"></path><path d="M290 -20 L250 440"></path></g>
        <g fill="none" stroke="#E4D7BE" strokeWidth="4"><path d="M-20 200 L420 210"></path><path d="M200 -20 L205 440"></path><path d="M-20 20 L420 60"></path><path d="M-20 380 L420 350"></path></g>
      </svg>
      <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", textAlign: "center", padding: "24px" }}>
        <svg width="64" height="64" viewBox="0 0 24 24" fill="#6F561C" aria-hidden="true"><path d="M12 22s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z"></path><circle cx="12" cy="10" r="2.6" fill="#F6F0E6"></circle></svg>
        <span style={{ fontSize: "13px", letterSpacing: ".25em", textTransform: "uppercase", color: "#6F561C", fontWeight: "500" }}>CEO Salvador Shopping</span>
        <span style={{ fontSize: "13px", color: "#6B6153" }}>toque para abrir no mapa</span>
      </div>
    </a>
  </div>
</section>
    </>
  );
}
