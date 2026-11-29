M507.tr(89, {
  title: "Excêntrico",
  lede: "Um disco redondo é fixo num eixo, mas fora do centro dele. Isso se chama excêntrico. Quando o eixo gira, o disco oscila e empurra uma haste para lá e para cá. As máquinas a vapor usavam isso para abrir e fechar as válvulas.",
  alt: "Um disco redondo num eixo, fora do centro, gira dentro de um anel preso em volta dele em duas metades parafusadas. Uma haste parafusada no anel vai para a direita, até um pequeno bloco que desliza entre dois trilhos.",
  parts: {
    disc: { name: "Disco excêntrico", note: "Um disco redondo fixo no eixo, longe do centro dele. O pino vermelho marca o centro do disco. Observe-o dar voltas em torno do eixo." },
    strap: { name: "Anel", note: "Um anel em duas metades, parafusadas em volta do disco. O disco gira dentro dele, então o anel só se desloca e se inclina." },
    rod: { name: "Haste do excêntrico", note: "Parafusada no anel, então os dois se movem como uma peça só. Ela se inclina um pouco quando o disco gira." },
    valve: { name: "Corrediça e haste da válvula", note: "Um bloco que desliza entre dois trilhos fixos, com uma haste reta do outro lado. Numa máquina a vapor, essa haste moveria a válvula." }
  },
  controls: { e: { label: "Deslocamento do disco", options: { "18": "Pequeno", "28": "Médio", "37.5": "Como no desenho" } } },
  readouts: { x: "Curso da haste", a: "Inclinação da haste" },
  how: [
    "O eixo gira, e o disco gira com ele. O disco não está centrado no eixo, então o centro dele dá voltas num círculo pequeno. Observe o pino vermelho.",
    "O anel se encaixa em volta do disco como uma gola folgada. Ele não consegue girar, porque a haste o segura, então só acompanha o centro do disco. Quando o pino está à direita, a haste é empurrada para fora. Quando está à esquerda, a haste é puxada de volta. Funciona como uma manivela, mas o eixo pode passar reto por ela.",
    "A haste anda o dobro da distância entre o centro do disco e o eixo. Experimente Pequeno, depois Como no desenho, e veja o curso e a inclinação crescerem."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os trilhos e o bloco deslizante na ponta da haste, o mancal atrás do eixo, a base e os tamanhos foram inventados. A haste de Brown sai da borda do desenho. Os deslocamentos menores foram acrescentados para comparar.",
  text: "Um excêntrico, geralmente usado no eixo de manivela para comunicar o movimento retilíneo alternado às válvulas das máquinas a vapor, e às vezes usado para bombeamento."
});
