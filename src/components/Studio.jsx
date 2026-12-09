import { WA } from '../config';

export default function Studio() {
  return (
    <>
<section id="studio" style={{ background: "#EFE4D2", padding: "80px clamp(20px,5vw,64px)", boxSizing: "border-box" }}>
  <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexWrap: "wrap-reverse", alignItems: "center", justifyContent: "center", gap: "40px 72px" }}>
    <div style={{ flex: "1 1 340px", minWidth: "0", maxWidth: "520px", display: "flex", flexDirection: "column", gap: "28px" }}>
      <p style={{ margin: "0", fontSize: "12px", fontWeight: "400", letterSpacing: ".3em", textTransform: "uppercase", color: "#6B6153" }}>Tour pelo studio</p>
      <h2 style={{ margin: "0", fontFamily: "'Raleway','Montserrat',system-ui,sans-serif", fontSize: "clamp(2.2rem,4.6vw,3.75rem)", fontWeight: "200", lineHeight: "1.08", color: "#6F561C", textWrap: "balance" }}>Conheça o <em style={{ fontFamily: "'Cormorant Garamond',Georgia,'Times New Roman',serif", fontWeight: "500" }}>studio.</em></h2>
      <div style={{ width: "88px", height: "1px", background: "#8B6E2F" }}></div>
      <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#4A4234", textWrap: "pretty" }}>você acabou de chegar ao seu novo cantinho de autocuidado: um espaço pensado para relaxar, com atendimento personalizado do começo ao fim.</p>
      <a className="btn" href={WA} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 32px", borderRadius: "999px", background: "#6F561C", color: "#F6F0E6", fontSize: "13px", fontWeight: "500", letterSpacing: ".2em", textTransform: "uppercase" }}>Agendar pelo WhatsApp</a>
    </div>
    <div style={{ position: "relative", flex: "0 1 360px", width: "100%", maxWidth: "360px", minWidth: "0" }}>
      <div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", transform: "translate(14px,14px)", boxSizing: "border-box", border: "1px solid #8B6E2F", borderRadius: "999px 999px 0 0", opacity: ".6" }}></div>
      <div style={{ position: "relative", aspectRatio: "9/16", borderRadius: "999px 999px 0 0", overflow: "hidden", background: "#3B301D" }}>
        <video src="assets/studio.mp4" poster="assets/studio-poster.jpg" autoPlay muted loop playsInline controls preload="metadata" aria-label="Vídeo do studio Cibele Barbosa" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover" }}></video>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
