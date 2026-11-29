M507.tr(366, {
  title: "Furadeira",
  lede: "Uma manivela gira uma engrenagem cônica grande, que gira uma pequena, chamada pinhão, num eixo vertical da broca, e a broca gira rápido. O eixo da broca pode deslizar pela engrenagem pequena, e um pedal empurra a broca para baixo, contra a peça, enquanto ela gira.",
  alt: "Uma armação segura uma engrenagem cônica grande num eixo deitado com uma manivela, encaixada numa engrenagem cônica pequena no eixo vertical da broca. A broca pende abaixo da armação. Um pedal comprido embaixo está ligado, por uma haste e uma alavanca angular, ao alto do eixo da broca.",
  parts: {
    big: { name: "Manivela e engrenagem motora", note: "Você gira a manivela. A engrenagem motora no mesmo eixo tem o dobro de dentes da pequena." },
    small: { name: "Pinhão", note: "Gira duas vezes a cada volta da engrenagem motora. Ele gira o eixo da broca, mas deixa o eixo deslizar para cima e para baixo." },
    drill: { name: "Eixo da broca", note: "Gira com a engrenagem pequena e desliza para baixo por dentro dela. Uma ranhura ao longo do eixo prende uma chaveta na engrenagem. Observe a broca descer." },
    levers: { name: "Pedal e alavancas", note: "Apertar a ponta do pedal levanta a haste, e a alavanca angular no alto empurra a broca para baixo." }
  },
  controls: { p: { label: "Pedal apertado", presets: { "0": "Em cima", "50": "Na metade", "100": "Embaixo" } } },
  speed: { label: "Velocidade da manivela" },
  readouts: { c: "Manivela", d: "Broca", p: "Broca descida" },
  how: [
    "Gire a manivela. A engrenagem motora gira junto, e os dentes dela empurram os dentes da engrenagem pequena. A pequena tem metade dos dentes, então gira duas vezes mais rápido. Ela fica no eixo vertical da broca, então a broca gira duas vezes mais rápido que a manivela.",
    "O eixo da broca passa pela engrenagem pequena. Uma ranhura ao longo do eixo faz a engrenagem e o eixo girarem juntos, mas o eixo fica livre para deslizar. Aperte o pedal e as alavancas empurram o eixo para baixo, enquanto as engrenagens continuam a girá-lo.",
    "Experimente apertar o pedal até a metade, depois até o fim, e veja a broca descer enquanto gira."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A armação, o chão e o suporte do pedal foram acrescentados para o conjunto ficar em pé. O número de dentes, os tamanhos e o quanto a broca pode descer foram inventados. A ranhura e a chaveta dentro da engrenagem pequena ficam escondidas, então só uma listra no eixo mostra a ranhura.",
  values: {},
  text: "Furadeira. Pela engrenagem cônica grande, o movimento rotativo é dado ao eixo vertical da broca, que desliza pela engrenagem cônica pequena mas é obrigado a girar com ela por uma chaveta e uma ranhura, e é abaixado por um pedal ligado à alavanca de cima."
});
