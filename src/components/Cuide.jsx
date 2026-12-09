export default function Cuide() {
  return (
    <>
<section style={{ background: "#EEE4D8", padding: "80px clamp(20px,5vw,64px)", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: "32px", textAlign: "center" }}>
  <div style={{ display: "flex", alignItems: "center", gap: "24px", width: "100%", maxWidth: "720px" }}>
    <span style={{ flex: "1", height: "1px", background: "#8B6E2F", opacity: ".6" }}></span>
    <p style={{ margin: "0", fontFamily: "'Cormorant Garamond',Georgia,'Times New Roman',serif", fontStyle: "italic", fontWeight: "500", fontSize: "clamp(2rem,4vw,3rem)", lineHeight: "1.2", color: "#8B6E2F" }}>cuide de você</p>
    <span style={{ flex: "1", height: "1px", background: "#8B6E2F", opacity: ".6" }}></span>
  </div>
  <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px 48px", fontSize: "12px", fontWeight: "400", letterSpacing: ".3em", textTransform: "uppercase", color: "#6B6153" }}>
    <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8B6E2F" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20c-3-2.6-4.4-5.6-4.4-8.7C7.6 8.4 9.4 6 12 4c2.6 2 4.4 4.4 4.4 7.3 0 3.1-1.4 6.1-4.4 8.7z"></path><path d="M7.8 13.4C5.2 12.7 3.4 11 2.6 8.6 5.4 8.4 7.1 9.2 8.2 10.6"></path><path d="M16.2 13.4c2.6-.7 4.4-2.4 5.2-4.8-2.8-.2-4.5.6-5.6 2"></path><path d="M6 17.5c2.2 1.7 4 2.5 6 2.5s3.8-.8 6-2.5"></path></svg>
      <span>Beleza</span>
    </li>
    <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8B6E2F" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5C5.5 15.5 3 12.2 3 8.9 3 6.2 5 4.5 7.3 4.5c1.9 0 3.5 1 4.7 2.9 1.2-1.9 2.8-2.9 4.7-2.9C19 4.5 21 6.2 21 8.9c0 3.3-2.5 6.6-9 11.6z"></path></svg>
      <span>Bem-estar</span>
    </li>
    <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8B6E2F" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3c.6 4.8 3.6 8 9 9-5.4 1-8.4 4.2-9 9-.6-4.8-3.6-8-9-9 5.4-1 8.4-4.2 9-9z"></path></svg>
      <span>Autocuidado</span>
    </li>
  </ul>
</section>
    </>
  );
}
