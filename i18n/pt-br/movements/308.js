M507.tr(308, {
  title: "Escape de pêndulo livre",
  lede: "Aqui o pêndulo balança quase livre. Uma alavanca segura a roda de escape parada. Uma vez a cada oscilação para a esquerda, um pequeno dedo no pêndulo, chamado lingueta, aciona a alavanca, e um dente dá um único empurrão no pêndulo.",
  alt: "Uma rodinha com cinco dentes curvos, presa a um suporte fixo. Uma armação larga de pêndulo pende em volta dela, com uma barra chata atravessada abaixo da roda. Na barra há um pequeno bloco, logo sob a roda, e um dedinho articulado mais embaixo. Uma alavanca comprida pende de um pino acima e à direita da roda. O braço curto dela chega ao alto da roda e a cauda comprida desce até o dedo.",
  parts: {
    wheel: { name: "Roda de escape", note: "Um peso, que não aparece, tenta girá-la no sentido horário. Os dentes dela são lâminas curvas. Observe o dente vermelho andar um lugar a cada duas batidas." },
    lever: { name: "Alavanca de trava", note: "Ela balança num pino fixo. A trava no braço curto cai na frente de um dente no alto da roda e o segura. A cauda comprida desce até a lingueta." },
    pallet: { name: "Palheta", note: "Um bloco no pêndulo, logo sob a roda. É a única peça que a roda empurra. Observe um dente bater na ponta direita dela." },
    click: { name: "Lingueta", note: "Um pequeno dedo articulado no pêndulo. Indo para a esquerda, ele fica rígido e empurra a cauda da alavanca. Indo para a direita, ele tomba e escorrega por baixo da cauda." },
    pend: { name: "Pêndulo", note: "Uma armação larga que pende de um pino e carrega a palheta e a lingueta, com um peso pesado embaixo. O comprimento dele define a rapidez com que balança." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "340": "Curto", "375": "Médio", "410": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A roda tenta girar no sentido horário, mas a trava da alavanca fica na frente do dente de cima e o segura. O pêndulo balança de um lado para o outro embaixo e, na maior parte do tempo, não encosta em nada.",
    "Quando o pêndulo balança para a esquerda, a lingueta encontra a cauda da alavanca e a empurra para o lado. Isso levanta a trava e a roda fica livre. Um dente na parte de baixo da roda bate na ponta direita da palheta e empurra o pêndulo para a esquerda, o mesmo lado para onde ele já vai. Depois a lingueta escapa de baixo da cauda, a alavanca volta a cair e a trava pega o dente seguinte.",
    "Na oscilação de volta para a direita, a lingueta só tomba e passa por baixo da cauda. Nada é solto, então o pêndulo recebe um empurrão a cada duas batidas. O comprimento define o ritmo. Experimente Curto, depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. O alto do pêndulo, o peso, a placa de trás, o pino em que a alavanca descansa e as medidas foram inventados. O formato exato do braço curto da alavanca e da trava é um palpite, porque o desenho é difícil de ler ali. Dos dois pinos pequenos ao lado da lingueta no desenho, só aquele em que ela descansa é mostrado. A lingueta é considerada tão leve que carregá-la não custa nada ao pêndulo. O peso que gira a roda foi deixado de fora e a força dele é considerada constante. As peças deslizam umas nas outras sem atrito, e só o pêndulo e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Um escape de pêndulo livre, que deixa o pêndulo, P, livre, ou solto da roda de escape, exceto no momento de receber o impulso e destravar a roda. Há apenas uma palheta, I, que recebe impulso somente durante as oscilações do pêndulo para a esquerda. A alavanca, Q, trava a roda de escape até pouco antes do momento de dar o impulso, quando é destravada pela lingueta, C, presa ao pêndulo. Quando o pêndulo volta para a direita, a lingueta, que oscila sobre um pivô, é empurrada para o lado pela alavanca."
});
