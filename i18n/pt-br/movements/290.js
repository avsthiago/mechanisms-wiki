M507.tr(290, {
  title: "Escape de pêndulo",
  lede: "Aqui a haste do pêndulo leva um anel que envolve toda a roda de escape. Duas pequenas saliências dentro do anel se revezam para prender um dente. A cada balanço do pêndulo, a roda avança meio dente.",
  alt: "Uma roda pequena com sete dentes em gancho fica dentro de um anel redondo. O anel faz parte de uma haste comprida de pêndulo, que pende de um pino bem no alto e continua abaixo do anel. Duas pequenas saliências saem do anel para dentro, uma à esquerda e outra à direita, na altura do meio da roda.",
  parts: {
    wheel: { name: "Roda de escape", note: "Um peso, que não aparece, tenta girá-la sempre no sentido horário. Observe o dente vermelho dar a volta aos passos." },
    ring: { name: "Anel e saliências", note: "O anel balança de um lado para o outro com o pêndulo. A saliência de cada lado é uma palheta. Quando uma saliência entra sob um dente, a outra sai." },
    pend: { name: "Pêndulo", note: "A haste pende do pino no alto, com o anel preso no meio dela e um peso embaixo. O comprimento dela define o ritmo." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "540": "Curto", "620": "Médio", "700": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço", rec: "Empurrada para trás" },
  how: [
    "O peso tenta girar a roda no sentido horário. Do lado direito, a ponta de um dente desce sobre o topo plano de uma saliência e para. A roda não pode se mover.",
    "O pêndulo balança o anel para a direita e a saliência sai de debaixo do dente. O dente desce pela ponta inclinada da saliência e a empurra mais ainda para o mesmo lado. Esse empurrão mantém o pêndulo balançando. A roda gira até um dente do lado esquerdo subir sob a outra saliência, que acabou de entrar. Na volta do balanço, acontece o mesmo do lado esquerdo. As faces planas também movem um pouco o dente parado a cada balanço, então a roda é empurrada levemente para trás. O número de Empurrada para trás mostra quanto.",
    "O pêndulo marca o ritmo. Um pêndulo longo balança mais devagar, então as batidas ficam mais espaçadas. Experimente Curto e depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não dá descrição além do nome, então o funcionamento das saliências foi deduzido da figura. As pontas inclinadas das saliências, o peso na ponta de baixo da haste, o pino no alto, a placa de trás e os tamanhos foram inventados. As costas dos dentes são mais escavadas do que no desenho, para as saliências terem espaço. O peso que gira a roda foi deixado de fora, e a puxada dele é considerada constante. Os dentes deslizam nas saliências sem atrito, e só o pêndulo e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Outro tipo de escape de pêndulo."
});
