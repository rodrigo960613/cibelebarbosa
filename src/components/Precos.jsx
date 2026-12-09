const servicos = [
  {
    titulo: 'Olhar',
    img: 'assets/olhar.jpg',
    alt: 'Sobrancelha com brow lamination e cílios com lash lift',
    itens: [['Brow lamination', 100], ['Design de sobrancelha', 40], ['Design com henna', 50], ['Lash lift', 110]],
    texto: 'realce sua beleza natural através de um olhar ainda mais marcante.',
  },
  {
    titulo: 'Pele',
    img: 'assets/pele.jpg',
    alt: 'Máscara facial sendo aplicada com pincel na limpeza de pele',
    itens: [['Hydragloss', 90], ['Dermaplaning', 90], ['Limpeza de pele', 100]],
    texto: 'cuidados que renovam, iluminam e devolvem aquele viço lindo à pele.',
  },
  {
    titulo: 'Corpo',
    img: 'assets/corpo.jpg',
    alt: 'Massagem modeladora no abdômen feita com as duas mãos',
    itens: [['Drenagem linfática', 70], ['Massagem modeladora', 70], ['Massagem relaxante com ventosa', 100]],
    texto: 'cuidado, leveza e bem estar para você se sentir ainda melhor na própria pele.',
  },
];

const arco = '999px 999px 0 0';

export default function Precos() {
  return (
    <section id="servicos" style={{ background: '#F6F0E6', padding: '112px clamp(20px,5vw,64px)', boxSizing: 'border-box' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 64 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '20px 32px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
            <h2 style={{ margin: 0, fontFamily: "'Raleway','Montserrat',system-ui,sans-serif", fontSize: 'clamp(2.2rem,4.6vw,3.75rem)', fontWeight: 200, lineHeight: 1.08, color: '#6F561C', textWrap: 'balance' }}>Tabela de valores</h2>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 400, letterSpacing: '.3em', textTransform: 'uppercase', color: '#6B6153' }}>Beleza · Bem-estar · Autocuidado</p>
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', minHeight: 40, padding: '0 28px', borderRadius: 999, background: '#6F561C', color: '#F6F0E6', fontSize: 12, fontWeight: 500, letterSpacing: '.3em', textTransform: 'uppercase' }}>Valores promocionais</span>
        </div>

        <div className="prices" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '56px 40px' }}>
          {servicos.map((s) => (
            <article key={s.titulo} style={{ display: 'flex', flexDirection: 'column', gap: 32, minWidth: 0 }}>
              <div style={{ position: 'relative' }}>
                <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', transform: 'translate(14px,14px)', boxSizing: 'border-box', border: '1px solid #8B6E2F', borderRadius: arco, opacity: 0.6 }} />
                <div className="art" style={{ aspectRatio: '4/5', borderRadius: arco, overflow: 'hidden', background: '#E6D9C8' }}>
                  <img src={s.img} alt={s.alt} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24, minWidth: 0, flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: 'clamp(1.8rem,3vw,2.4rem)', fontWeight: 300, letterSpacing: '.5em', textTransform: 'uppercase', color: '#8B6E2F' }}>{s.titulo}</h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 16, fontSize: 17, flex: 1 }}>
                  {s.itens.map(([nome, preco]) => (
                    <li key={nome} style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                      <span style={{ minWidth: 0 }}>{nome}</span>
                      <span style={{ flex: 1, minWidth: 16, borderBottom: '1px dotted #8B6E2F', transform: 'translateY(-4px)' }} />
                      <span style={{ whiteSpace: 'nowrap', fontWeight: 400, color: '#6F561C' }}>R$ {preco}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ width: 56, height: 1, background: '#8B6E2F' }} />
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: '#6B6153', textWrap: 'pretty' }}>{s.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
