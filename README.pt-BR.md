[English](README.md) · **Português (Brasil)**

<h1 align="center">mechanisms.wiki</h1>

<p align="center">
  <b>Veja como as máquinas se movem.</b><br>
  Todos os 507 movimentos de <i>Five Hundred and Seven Mechanical Movements</i> (1868), de Henry T. Brown, reconstruídos no navegador.
</p>

<p align="center">
  <img src="docs/img/banner.webp" alt="Doze dos modelos: cadernais e talhas, engrenagens planetárias, uma distribuição de locomotiva, uma cruz de Malta, um escape de âncora, uma máquina oscilante, uma roda de mangual, uma manivela de retorno rápido, uma roda d'água de cima, uma bomba elevatória, um moinho de vento e um trem epicicloidal." width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Licença MIT"></a>
  <img src="https://img.shields.io/badge/movements-507-orange.svg" alt="507 movimentos">
  <img src="https://img.shields.io/badge/build-none-brightgreen.svg" alt="Sem etapa de build">
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/contributions-welcome-4FA58A.svg" alt="Contribuições são bem-vindas"></a>
</p>

A versão em português do site está em https://mechanisms.wiki/pt-br/.

---

## O que é

Em 1868, Henry T. Brown publicou 507 pequenas gravuras dos mecanismos que punham o mundo industrial em movimento:
engrenagens, manivelas, cames, catracas, escapes, bombas, máquinas. Cada uma vinha com poucas linhas de texto. São
lindas, mas um desenho não consegue mostrar o movimento.

O mechanisms.wiki transforma cada uma delas em um modelo vivo:

- **Ele se move de verdade.** O movimento vem da cinemática (relações de engrenagens, geometria das articulações, perfis de cames), não de quadros-chave.
- **Dá para olhar por dentro.** Gire o modelo, aproxime, escolha uma peça para ver o que ela faz, abra ou feche a carcaça.
- **Um controle que ensina.** Cada modelo tem um controle deslizante ou uma escolha que mostra a ideia: mude a curvatura, acrescente polias, aumente a pressão.
- **Palavras simples.** Cada página explica o que você vê e por quê, escrita para uma criança curiosa de 12 anos. O texto original de Brown fica ao lado.
- **Honesto.** Quando um suporte, uma medida ou o número de dentes precisou ser inventado, a página avisa.

## Como rodar

Não há etapa de build nem código de servidor. As páginas têm endereços de verdade (`/brown/53`), então o servidor precisa
responder a qualquer caminho que não seja um arquivo com `index.html`. O servidor incluído faz isso:

```sh
git clone https://github.com/avsthiago/mechanisms-wiki.git
cd mechanisms-wiki
python3 scripts/serve.py
```

Depois abra <http://localhost:8000>. Abrir o `index.html` direto da pasta mostra uma página em branco, porque
a página carrega seus arquivos a partir da raiz do site (`/engine/...`). Use o servidor. Cada página também tem seu próprio arquivo (`brown/53.html`, escrito por `scripts/pages.py`), para que os buscadores e as prévias de links recebam o título, a descrição e o texto sem executar a página. O site no ar roda no Cloudflare Workers: o `wrangler.jsonc` serve a pasta como arquivos estáticos, e o `.assetsignore` deixa de fora do envio tudo que não faz parte do site (docs, scripts). A versão em português está em https://mechanisms.wiki/pt-br/.

| Endereço | Página |
|---|---|
| `/` | Índice: busca, famílias, um cartão para cada movimento |
| `/brown/53` | Um movimento (aqui, o nº 53) |
| `/brown/index` | O índice do próprio Brown, de A a Z |
| `/about` | Sobre |

## Como está organizado

```
index.html              the one page; routed by the address path
engine/engine.js        page shell, controls, camera, render loop
engine/parts.js         shared geometry: gears, racks, cams, pulleys, belts, springs...
engine/engine.css       all styling
movements/NNN/          one movement.js per movement; _template/ is a working start
data/movements.js       titles, families and Brown's text for every movement
data/index.js           Brown's index
brown/NNN.html          one page per movement for search engines, written by scripts/pages.py
og/NNN.jpg              link preview pictures, written by scripts/pages.py --og
ref/NNN.png             Brown's engravings, cleaned from a scan of the book
thumbs/NNN.webp         card pictures for the contents page
scripts/                screenshot check, card pictures, engraving cutter
vendor/                 three.js r128 and OrbitControls
```

Um movimento é uma única chamada:

```js
M507.define({
  number: 24,
  title: "Spur gears",
  parts: [ /* 3 to 6 parts, each with a colour and a note */ ],
  controls: [ /* the one control that teaches */ ],
  build: function (c) { /* make the meshes once */ },
  step: function (c, dt, S) { /* move them by dt seconds */ }
});
```

O contrato completo, as regras de modelagem e o estilo de escrita estão em [`CLAUDE.md`](CLAUDE.md).

## Como contribuir

Correções são a ajuda mais útil: um modelo que se move de forma errada, uma peça que flutua, uma frase que um estudante
não entenderia, ou uma diferença entre o modelo e a gravura de Brown. Veja [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

[MIT](LICENSE). Ela cobre o código, os modelos e as explicações escritas.
O texto e as gravuras do próprio Brown são de domínio público e continuam assim.

## Créditos

- Texto e gravuras: Henry T. Brown, *Five Hundred and Seven Mechanical Movements*, 1868. Domínio público.
- Renderização 3D: [three.js](https://threejs.org) r128 (MIT, veja `vendor/THREE-LICENSE`).
- Tipografia: [Atkinson Hyperlegible](https://brailleinstitute.org/freefont), Braille Institute.
