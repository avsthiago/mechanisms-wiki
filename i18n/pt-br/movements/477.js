M507.tr(477, {
  title: "Purgador de vapor de diafragma",
  lede: "O vapor num cano de aquecimento vira água aos poucos, e essa água precisa sair. Esta caixa deixa a água sair, mas mantém o vapor dentro. Uma válvula selada e cheia de líquido incha quando o vapor chega a ela e encolhe quando chega a água.",
  alt: "Uma caixa redonda cortada ao meio, com um cano entrando em cima e outro saindo embaixo. Dentro, uma válvula oca com uma haste comprida pende no cano de cima. O fundo largo dela é uma lâmina fina e arqueada que se apoia numa barra atravessada na saída.",
  parts: {
    box: { name: "Caixa", note: "A água e o vapor entram pelo cano de cima e saem pelo cano de baixo. O anel sob o cano de cima é a sede contra a qual a válvula fecha." },
    valve: { name: "Válvula oca", note: "Fechada hermeticamente e cheia de líquido. A haste comprida dela sobe para dentro do cano de cima, onde sente se há vapor ou água." },
    skin: { name: "Fundo flexível", note: "Uma lâmina fina que fecha o fundo da válvula e se apoia na barra atravessada na saída. Observe-a se arquear para baixo quando o líquido esquenta, levantando a válvula." },
    bar: { name: "Barra", note: "Uma ponte atravessada na boca do cano de saída. A válvula se apoia nela, e a água corre para fora passando por ela." }
  },
  controls: { cond: { label: "Água formada nos canos", options: { little: "Pouca", lots: "Muita" } } },
  speed: false,
  readouts: { g: "Válvula", t: "Líquido" },
  closed: "Caixa",
  how: [
    "O vapor entra por cima. Enquanto o vapor enche a caixa, a válvula é empurrada contra o anel e nada consegue sair. A água que entra se junta no cano de cima, em volta da haste da válvula. Observe-a subir.",
    "O líquido selado na válvula cresce quando está quente e encolhe quando esfria. Quente, ele arqueia o fundo fino para baixo, sobre a barra, e levanta a válvula, fechando-a. A água é mais fria que o vapor, então, quando a água se acumula em volta da haste, o líquido encolhe. A válvula desce, e a água passa por ela e sai embaixo. Quando o vapor vem atrás, a válvula esquenta e fecha de novo.",
    "Experimente pouca água, depois muita. Observe com que frequência a válvula abre. Escolha Fechada para ver o purgador como ele é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A metade da frente é cortada para mostrar o interior, como na gravura. O inchaço da lâmina de baixo e o movimento da válvula são muito maiores do que num purgador de verdade, para você poder vê-los. As temperaturas, os tempos e os tamanhos foram inventados. Os pontos mostram o vapor e a água.",
  values: { " mm": " mm", " °C": " °C" },
  text: "Purgador de vapor para reter o vapor, mas deixar escapar a água de serpentinas e radiadores de vapor (patente de Hoard & Wiggin). Consiste numa caixa, ligada em A à ponta da serpentina ou ao cano de descarga, com uma saída em B, e munida de uma válvula oca, D, cujo fundo é composto de um diafragma flexível. A válvula é cheia de líquido e selada hermeticamente, e o diafragma dela se apoia numa ponte sobre o cano de saída. A presença de vapor na caixa externa aquece tanto a água da válvula que o diafragma se expande e levanta a válvula até a sede, a, a. A água de condensação que se acumula reduz a temperatura da válvula; e, como o líquido da válvula se contrai, o diafragma permite que a válvula desça e deixe sair a água."
});
