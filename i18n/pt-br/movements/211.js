M507.tr(211, {
  title: "Pinhão intermitente com curva de travamento",
  lede: "Uma engrenagem grande gira o tempo todo, mas a pequena ao lado, chamada de pinhão, só gira de vez em quando. Cada vez que a grande dá uma volta, a pequena dá exatamente uma volta e para. Enquanto espera, ela fica travada e não consegue se mexer.",
  alt: "Uma engrenagem grande com dentes só em parte da borda e o resto da borda liso. Ao lado, à esquerda, uma engrenagem pequena com um braço curvo na frente e uma placa verde atrás, com a borda escavada para encaixar na borda lisa. Um pequeno pino fica na face da engrenagem grande, logo antes dos dentes.",
  parts: {
    wheel: { name: "Engrenagem grande", note: "Gira sem parar. Tem dentes em cerca de um terço da borda e uma borda lisa no resto. Observe o pino vermelho na face dela." },
    pinion: { name: "Engrenagem pequena", note: "Tem dentes em toda a volta. Dá uma volta cada vez que os dentes da grande passam, depois espera." },
    guide: { name: "Peça-guia", note: "Um braço na frente da engrenagem pequena. O pino da grande bate nele e faz a pequena começar a girar, para os primeiros dentes se encontrarem direito." },
    lock: { name: "Placa de travamento", note: "Uma placa atrás da engrenagem pequena. A borda dela é escavada na mesma curva da borda lisa da grande, e por isso segura a pequena parada enquanto a borda desliza." }
  },
  readouts: { out: "Engrenagem pequena", n: "Voltas" },
  how: [
    "A engrenagem grande gira sem parar. Quase o tempo todo a pequena fica parada. Então o pino vermelho da grande bate no braço curvo da pequena. A pequena começa a se mover, os dentes se encontram e a levam por uma volta inteira. Depois ela para de novo.",
    "Atrás da engrenagem pequena há uma placa verde. A borda dela é escavada na mesma curva da borda lisa da grande. Enquanto a borda lisa passa, ela desliza dentro dessa cavidade. A placa não consegue girar sem raspar na borda, então a engrenagem pequena fica travada. Onde a grande tem dentes, o disco liso atrás deles é recortado, e a placa verde fica livre para girar.",
    "Observe o contador de voltas. Cada volta da engrenagem grande soma exatamente uma. Diminua bem a velocidade e veja o pino começar a mover a pequena antes de o primeiro dente chegar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa e a base que seguram os eixos, os tamanhos, o número de dentes e o formato da peça-guia foram inventados. A peça de travamento e a guia de Brown são difíceis de distinguir, então aqui a placa de travamento fica atrás da engrenagem pequena e a borda lisa da grande é um disco atrás dos dentes. O movimento foi calculado para que o pino e os dentes empurrem a engrenagem pequena exatamente uma volta, sem nada raspar. Como numa máquina de verdade, a pequena começa e para com uma pequena batida.",
  values: { " turns": " voltas", " turn": " volta" },
  text: "Um movimento rotativo contínuo da roda grande dá um movimento rotativo intermitente ao eixo do pinhão. A parte do pinhão mostrada junto à roda é cortada na mesma curva da parte lisa da circunferência da roda, e por isso serve de trava enquanto a roda faz parte de uma revolução, até que o pino da roda bata na peça-guia do pinhão, quando o eixo do pinhão começa outra revolução."
});
