M507.tr(84, {
  title: "Came e armação de cremalheira dupla",
  lede: "Uma came girando pode empurrar uma armação para a esquerda, para a direita, ou deixá-la em paz. O que acontece depende só da altura em que a armação está pendurada. Uma máquina a vapor usava isso para abrir ou fechar a válvula de vapor aos poucos.",
  alt: "Uma armação comprida de pontas arredondadas tem dentes de serra nas bordas de dentro, em cima e embaixo. Ela pende de uma haste por uma alça cujos pinos ficam numa fenda da armação. Uma roda com quatro braços gira no meio da armação, e um pino em cada braço pode alcançar uma fileira de dentes. Hastes nas pontas da armação deslizam por fendas em dois suportes.",
  parts: {
    cam: { name: "Came", note: "Uma roda com um pino curto em cada um dos quatro braços. Ela gira o tempo todo. Observe o pino vermelho para contar as voltas." },
    frame: { name: "Armação de cremalheira", note: "Uma armação com uma fileira de dentes de serra na borda de cima e outra na de baixo. As hastes das pontas deslizam nas fendas dos dois suportes." },
    rod: { name: "Haste de suspensão", note: "Segura a armação por uma alça com dois pinos. Os pinos ficam numa fenda comprida, então a armação pode deslizar para os lados, mas precisa subir e descer com a haste." }
  },
  controls: { rod: { label: "Haste", options: { up: "Levantada", mid: "No meio", down: "Abaixada" } } },
  readouts: { turns: "Came", pos: "Armação" },
  how: [
    "A came gira no vão entre as duas fileiras de dentes. Quando a armação está pendurada no meio, os pinos passam longe das duas fileiras. A came gira e a armação fica parada.",
    "Levante a haste e a fileira de baixo dos dentes sobe até o caminho dos pinos. Os pinos passam pelo ponto mais baixo do círculo indo para a direita, então cada um empurra a armação um dente para a direita. Abaixe a haste e a fileira de cima encontra os pinos. No ponto mais alto do círculo, eles vão para a esquerda, então a armação vai para a esquerda. Quando uma fileira acaba os dentes, os pinos passam longe e a armação para no fim da fenda.",
    "O modelo abre com a haste levantada. Conte: quatro pinos movem a armação quatro dentes a cada volta da came. Depois experimente No meio, e então Abaixada. Numa máquina a vapor, um regulador de velocidade levantava ou abaixava a haste, e a armação abria ou fechava a válvula de vapor."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a came como uma roda de raios, então aqui cada braço leva um pino que alcança os dentes. Os suportes, a base, a viga de cima que guia a haste, o suporte do eixo e todos os tamanhos e números de dentes foram inventados. As fileiras de dentes são curtas, para acabarem justo quando a armação chega às pontas da fenda.",
  values: { " turns": " voltas", " teeth": " dentes" },
  text: "A armação de cremalheira dupla, B, é suspensa da haste A. Um movimento rotativo contínuo é dado à came D. Quando o eixo da came está a meio caminho entre as duas cremalheiras, a came não age sobre nenhuma delas; mas, levantando ou abaixando a haste A, a cremalheira de baixo ou a de cima é trazida ao alcance da came, e a armação é movida para a esquerda ou para a direita. Este movimento foi usado em ligação com o regulador de uma máquina a vapor, estando a haste A ligada ao regulador e a armação à válvula de estrangulamento ou de regulagem."
});
