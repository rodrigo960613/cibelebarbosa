# Cibele Barbosa, Studio de Estética

Duas versões do mesmo site, com o mesmo visual.

## `html/`: HTML + CSS + JavaScript puros
Abra `index.html` no navegador, ou envie a pasta inteira para qualquer hospedagem.
Sem instalação.

## `react/`: React + Vite
```
cd react
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/ para publicar
```

## O que editar
- **WhatsApp**: `html/script.js` (`WHATSAPP`) ou `react/src/config.js` (`NUMERO`). Só dígitos: `5571993879729`.
- **Preços e textos dos serviços**: `html/index.html` ou `react/src/components/Precos.jsx`.
- **Fotos e vídeo**: `assets/` (html) ou `public/assets/` (react), mantendo os mesmos nomes.
- **Estilos**: `styles.css` (mesmo arquivo nas duas versões).

## Limites
- O mapa é um cartão que abre o Google Maps. Para o mapa embutido, cole o iframe do Google Maps em `Localizacao.jsx` / na seção `#localizacao` do `index.html`.
