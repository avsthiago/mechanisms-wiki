M507.tr(283, {
  title: "Cremalheiras e pinhão de bomba de ar",
  lede: "Um cabo curvo balança uma pequena engrenagem, chamada pinhão, de um lado para o outro. A roda empurra duas barras dentadas, chamadas cremalheiras, uma de cada lado. Uma sobe enquanto a outra desce, e assim duas pequenas bombas de ar trabalham em revezamento. Antigamente isso era usado para tirar o ar de potes de vidro em experiências de ciências.",
  alt: "Uma roda dentada com um cabo curvo subindo dela para o alto, à esquerda. Uma barra dentada curta fica à esquerda da roda e uma mais alta, à direita. Cada barra termina numa haste e num disco dentro de um tubo transparente, embaixo.",
  parts: {
    gear: { name: "Pinhão", note: "A engrenagem pequena do meio. Os dentes dela se encaixam nos dentes das duas cremalheiras. Observe a listra vermelha balançar para lá e para cá." },
    lever: { name: "Cabo", note: "Um braço curvo preso ao pinhão. Uma mão move a ponta dele para cima e para baixo para balançar o pinhão." },
    rack: { name: "Cremalheiras", note: "Duas barras retas com dentes. Uma é empurrada para cima enquanto a outra é puxada para baixo. Observe as faixas vermelhas." },
    piston: { name: "Pistões", note: "Cada cremalheira leva uma haste e um disco que desliza num tubo. O disco empurra o ar para fora num movimento e o puxa para dentro no seguinte." }
  },
  controls: { swing: { label: "Quanto o cabo balança", presets: { "50": "Curto", "80": "Médio", "100": "Longo" } } },
  closed: "Bombas",
  readouts: { h: "Cabo", l: "Pistão esquerdo", r: "Pistão direito" },
  how: [
    "Balance o cabo e o pinhão gira para um lado e depois volta. Os dentes dele empurram os dentes das duas cremalheiras ao mesmo tempo. A cremalheira da esquerda desce enquanto a da direita sobe. Depois elas trocam.",
    "Cada cremalheira está ligada a uma haste e a um disco, chamado pistão, que se encaixa num tubo. Quando um pistão desce, ele empurra o ar para fora do tubo. Quando sobe, ele puxa o ar para dentro. As duas bombas sempre trabalham em turnos opostos, então uma delas está sempre empurrando ar.",
    "Experimente Curto e depois Longo. Observe quanto os discos deslizam dentro dos tubos. Escolha Fechado para ver as bombas como elas parecem por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra o pinhão, o cabo curvo e as duas cremalheiras, a da direita mais alta que a da esquerda. A placa de trás e a base, os trilhos-guia atrás das cremalheiras, as hastes, os discos e os tubos das bombas, os tamanhos e o número de dentes foram inventados. A escolha de quanto o cabo balança foi acrescentada para mostrar o que ela muda.",
  values: {},
  text: "Por um movimento vibratório do cabo, o movimento é comunicado pelo pinhão às cremalheiras. Isto é usado para acionar pequenas bombas de ar para experiências científicas."
});
