M507.tr(71, {
  title: "Ressalto e pinos com aro de trava interno",
  lede: "Uma roda que gira o tempo todo move uma segunda roda um pequeno passo a cada volta. Entre os passos, dois pinos ficam encostados por dentro de um aro da roda motora, e a segunda roda não pode escorregar. Contadores usam passos assim.",
  alt: "Dois discos numa placa em pé. O disco da direita fica na frente do da esquerda e o cobre em parte. O disco da direita é transparente e mostra um anel alto com duas aberturas e um braço curto na face de trás. O disco da esquerda tem um anel de pinos curtos, e três deles ficam dentro do anel.",
  parts: {
    drive: { name: "Roda motora", note: "Gira o tempo todo. Ela aparece transparente para você ver o aro e o braço na face de trás." },
    studs: { name: "Roda de pinos", note: "Um disco com pinos curtos saindo da face. Ela anda um pino de cada vez. Observe o pino vermelho." },
    tappet: { name: "Braço ressalto", note: "Fixo atrás da roda motora. Uma vez a cada volta, bate no pino do meio e o empurra para baixo. Um braço assim se chama ressalto." },
    rim: { name: "Aro", note: "Um anel alto atrás da roda motora. Dois pinos ficam encostados por dentro dele, então a roda de pinos fica travada. Duas aberturas no aro deixam os pinos entrar e sair." }
  },
  controls: { n: { label: "Pinos na roda" } },
  readouts: { t: "Motor", s: "Roda de pinos" },
  how: [
    "A roda motora gira o tempo todo. Três pinos ficam dentro do aro dela. Uma vez a cada volta, o braço de trás bate no do meio e o empurra para baixo. O pino desliza para fora ao longo do braço e cai da ponta redonda. Nessa hora, a roda de pinos já andou exatamente um pino.",
    "No resto do tempo, o pino de cima e o de baixo ficam encostados por dentro do aro. A roda de pinos não consegue girar para nenhum dos lados, porque um deles teria de empurrar para fora através do aro. As duas aberturas do aro ficam uma de cada lado do braço. Enquanto o braço empurra, o pino de baixo sai por uma abertura e um pino novo entra pela outra.",
    "Assim, a roda de pinos precisa de tantas voltas do motor quantos são os pinos para dar uma volta inteira. Experimente 8 pinos, depois 12, e veja como o aro fica maior ou menor para se ajustar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não dá tamanhos, então os tamanhos das rodas, do aro, das aberturas e do braço, e a placa em pé que segura tudo foram inventados. A roda motora é transparente aqui, porque Brown desenha o aro em linhas pontilhadas. O braço tem a ponta redonda para soltar cada pino com suavidade. Por um instante, enquanto uma abertura passa por um pino parado, o aro só segura a roda para um lado. A escolha de 8 ou 12 pinos foi acrescentada para mostrar o que ela muda.",
  values: { " turn": " volta", " turns": " voltas", " stud": " pino", " studs": " pinos" },
  text: "A circunferência interna (mostrada por linhas pontilhadas) do aro da roda motora, B, serve de trava contra a qual dois dos pinos da roda C se apoiam, até que o ressalto, A, batendo num dos pinos, o seguinte, mais abaixo, sai da guarda do aro pelo entalhe inferior, e outro pino entra no aro pelo entalhe superior."
});
