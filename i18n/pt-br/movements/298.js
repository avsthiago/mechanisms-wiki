M507.tr(298, {
  title: "Escape de relógio antigo",
  lede: "Uma roda dentada é movida pela mola do relógio. Duas lâminas inclinadas numa haste que oscila deixam passar um dente de cada vez. Engrenagens ligam a haste a um balanço grande, que oscila para lá e para cá e freia tudo.",
  alt: "Uma roda pequena em pé, com dentes de serra em toda a volta, na parte baixa, à esquerda. Uma haste fina passa logo acima do alto dela, com duas lâminas pequenas e inclinadas sobre os dentes. Na ponta direita, a haste leva uma engrenagem com dentes na face. Essa engrenagem gira uma engrenagem pequena numa haste em pé, e um anel chato e muito grande, o balanço, fica no alto da haste em pé como o tampo de uma mesa.",
  parts: {
    wheel: { name: "Roda de escape", note: "A mola do relógio, que não aparece, tenta girá-la sempre. Os dentes de cima correm por baixo da haste que oscila. Observe o ponto vermelho dar a volta em passos pequenos." },
    verge: { name: "Haste, lâminas e engrenagem", note: "A haste oscila para lá e para cá. As duas lâminas são inclinadas em sentidos opostos, e cada dente precisa empurrar uma lâmina para o lado para passar. A engrenagem na ponta tem os dentes na face." },
    balance: { name: "Balanço", note: "Um anel grande numa haste em pé com uma engrenagem pequena. As engrenagens o fazem balançar três vezes mais que a haste que oscila. O peso dele é o que faz cada batida levar tempo." }
  },
  controls: { tau: { label: "Força da mola", presets: { "60": "Fraca", "100": "Média", "160": "Forte" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A mola gira a roda de escape, então os dentes de cima correm por baixo da haste, da direita para a esquerda. Um dente encontra a primeira lâmina. A lâmina é inclinada, então o dente a empurra para o lado, e isso gira a haste. As engrenagens passam o giro para o balanço grande.",
    "A lâmina balança para o lado até o dente escorregar pela borda dela. A roda salta para a frente, mas outro dente logo encontra a segunda lâmina. Essa lâmina é inclinada para o outro lado, então agora a haste é empurrada de volta. O balanço pesado demora um instante para parar, e enquanto isso a lâmina até empurra a roda um pouco para trás. Depois o balanço vai para o outro lado. Cada empurrão e escorregão é uma batida.",
    "Nada aqui marca o ritmo, a não ser o peso do balanço. Se a mola puxa mais forte, o balanço é jogado de um lado para o outro mais depressa, e o relógio anda adiantado. Por isso os relógios antigos marcavam mal as horas. Experimente Fraca e depois Forte, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não dá descrição, então o funcionamento das duas palhetas é a melhor leitura possível da figura dele. Aqui elas são feitas como lâminas chatas postas em diagonal na haste. Os postes, a base, o número de dentes e os tamanhos foram inventados. A ponte que segura o alto do balanço num relógio de verdade foi deixada de fora, e a mola que move a roda também. O atrito que mantém o balanço regular é um palpite simples.",
  values: { " a min": " por min" },
  text: "Um escape de relógio de bolso antigo."
});
