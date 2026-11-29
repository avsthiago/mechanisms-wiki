M507.tr(473, {
  title: "Bomba de ar com água",
  lede: "Uma bomba simples para tirar o ar ruim de um poço fundo. Um tonel fica de cabeça para baixo dentro de um tonel maior com água, e duas alavancas o levantam e o descem. Duas abas que só abrem para cima fazem o ar andar num só sentido.",
  alt: "Uma armação de madeira com duas alavancas compridas em cima. Cordas das alavancas se cruzam e seguram um barril de cabeça para baixo dentro de um tonel maior com água. Os dois tonéis são cortados ao meio. Um cano sobe pelo fundo do tonel grande até um pouco acima da água.",
  parts: {
    vat: { name: "Tonel de água", note: "O tonel grande, cheio de água quase até o topo. A água veda a parte de baixo do tonel de cima, para o ar não entrar por baixo." },
    bell: { name: "Tonel de cima", note: "Fica de cabeça para baixo na água. Tem um cano curto com uma aba em cima. Levantá-lo abre espaço para o ar dentro; descê-lo espreme o ar para fora." },
    pipe: { name: "Cano de sucção", note: "Vem do poço e sobe pela água até um pouco acima da superfície. Termina numa aba." },
    flaps: { name: "Abas", note: "Duas tampinhas que só abrem para cima. Observe-as se revezarem: a de baixo abre quando o tonel sobe, a de cima quando ele desce." },
    levers: { name: "Alavancas", note: "Duas barras compridas em pinos no alto da armação. Puxar para baixo as alças pendentes levanta o tonel de cima pelas cordas cruzadas." }
  },
  controls: { stroke: { label: "Curso", options: { short: "Curto", full: "Completo" } } },
  speed: { label: "Bombeando", unit: " por min" },
  readouts: { p: "Dentro", v: "Gás retirado" },
  closed: "Tonéis",
  how: [
    "Observe o tonel de cima subir e descer na água. Quando ele sobe, a aba do cano abre e o gás do poço sobe para dentro do tonel. Quando ele desce, essa aba fecha, a aba de cima abre e o gás é empurrado para o ar livre.",
    "A água funciona como uma vedação. O ar não consegue entrar sob a borda do tonel de cima, então as únicas entradas e saídas são as duas abas. Levantar o tonel deixa mais espaço lá dentro, então o ar dele se rarefaz e o gás do poço é empurrado para encher o espaço. Descer o tonel comprime esse gás, que só consegue escapar por cima. Brown diz que esta bomba foi usada para tirar um gás pesado e sufocante de um poço fundo.",
    "Experimente um curso curto, depois um completo. Conte quanto gás cada curso retira. Escolha Fechados para ver os tonéis como eles são por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os dois tonéis são cortados ao meio para mostrar o interior. A armação é desenhada com duas vigas no alto para as cordas passarem entre elas, e a tábua sob o tonel, o modo como o cano sai do tonel e todos os tamanhos foram inventados. Os pontos mostram o gás. A água dentro do tonel de cima desce e sobe um pouco com a pressão; isso é exagerado para você ver.",
  values: { " kPa": " kPa", " L": " L" },
  keep: ["kPa"],
  text: "Bomba de ar de construção simples. Um tonel menor emborcado dentro de um maior. Este contém água até a linha pontilhada de cima, e o cano vindo do poço ou do espaço a esvaziar passa por ela até poucas polegadas acima da água, terminando com uma válvula que abre para cima. O tonel de cima tem um cano curto e uma válvula que abre para cima no topo, e é suspenso por cordas ligadas a alavancas. Quando o tonel de cima desce, grande parte do ar dentro dele é expulsa pela válvula de cima, de modo que, quando depois é levantado, a rarefação lá dentro faz o gás ou o ar subir pela válvula de baixo. Esta bomba foi usada com êxito para retirar o ácido carbônico de um grande e profundo poço."
});
