M507.tr(500, {
  title: "Manômetro de Magdeburgo",
  lede: "A pressão empurra um disco fino de metal para cima por uma distância minúscula. Uma alavanca e duas engrenagens transformam esse empurrão minúsculo num grande giro do ponteiro.",
  alt: "Manômetro visto de frente. Um disco ondulado embaixo empurra uma haste para cima contra um setor com dentes, que gira um pinhão com o ponteiro sobre um mostrador.",
  parts: {
    A: { name: "Disco", note: "Um disco fino de metal, ondulado, preso com firmeza em volta da borda. O líquido ou o gás o empurra por baixo." },
    rod: { name: "Haste de empurrar", note: "Passa o empurrão do disco para cima, até o setor com dentes." },
    e: { name: "Setor com dentes", note: "Uma fatia de uma engrenagem grande. Ele balança num pino perto da base." },
    out: { name: "Pinhão e ponteiro", note: "Uma engrenagem pequena com o ponteiro preso a ela. O setor a faz girar." },
    dial: { name: "Mostrador", note: "A escala sobre a qual o ponteiro se move, de 0 a 10." }
  },
  controls: { pressure: { label: "Pressão", unit: " de 10", presets: { "0": "Vazio", "5": "Metade", "10": "Cheio" } } },
  readouts: { p: "Pressão", s: "Giro do setor", o: "Giro do ponteiro" },
  how: [
    "O líquido ou o gás que você quer medir entra por baixo do disco. O disco é preso em toda a borda, então só o meio pode se mover. Mais pressão faz o meio inchar mais. As ondas no metal o deixam elástico, e ele volta quando a pressão cai.",
    "Esse inchaço é pequeno demais para ser visto. Então uma haste o passa para uma alavanca com dentes de engrenagem na ponta, chamada setor. Os dentes ficam bem mais longe do pino do que a haste, então se movem bem mais.",
    "Depois as engrenagens aumentam o movimento outra vez. O setor é uma fatia de uma engrenagem grande e gira uma engrenagem pequena no eixo do ponteiro. A engrenagem pequena tem bem menos dentes, então o ponteiro gira muito mais do que o setor balança. Um giro pequeno leva o ponteiro quase até o fim do mostrador."
  ],
  note: "Este modelo foi refeito a partir da descrição de Brown. O disco se move bem mais aqui do que num manômetro de verdade, para você poder ver. A caixa, os tamanhos, o número de dentes e a escala de 0 a 10 foram inventados.",
  values: {}
});
