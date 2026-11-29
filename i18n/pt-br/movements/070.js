M507.tr(70, {
  title: "Ressalto e pinos com aro de trava",
  lede: "Uma roda que gira o tempo todo move uma segunda roda um pequeno passo a cada volta. Entre os passos, um aro da roda motora trava a segunda roda, e ela não pode escorregar. Contadores usam passos assim.",
  alt: "Dois discos numa placa em pé. O disco da direita fica na frente do da esquerda e o cobre em parte. O disco da direita é transparente e mostra um aro alto e um braço curto na face de trás. O disco da esquerda tem um anel de pinos curtos, e um pino fica encostado por fora do aro.",
  parts: {
    drive: { name: "Roda motora", note: "Gira o tempo todo. Ela aparece transparente para você ver o aro e o braço na face de trás." },
    studs: { name: "Roda de pinos", note: "Um disco com pinos curtos saindo da face. Ela anda um pino de cada vez. Observe o pino vermelho." },
    tappet: { name: "Braço ressalto", note: "Fixo atrás da roda motora. Uma vez a cada volta, pega um pino e o empurra. Um braço assim se chama ressalto." },
    rim: { name: "Aro", note: "Um anel alto atrás da roda motora. Um pino apoiado por fora dele não consegue se mover, então a roda de pinos fica travada. Uma abertura no aro deixa um pino passar." }
  },
  controls: { n: { label: "Pinos na roda" } },
  readouts: { t: "Motor", s: "Roda de pinos" },
  how: [
    "A roda motora gira o tempo todo. Uma vez a cada volta, o braço de trás dela passa pela roda de pinos. Ele pega um pino e o empurra para baixo. Isso move a roda de pinos exatamente um pino.",
    "No resto do tempo, um pino fica apoiado por fora do aro. A roda de pinos não consegue girar, porque esse pino teria de entrar no aro. A abertura do aro fica bem na frente do braço. Assim, a roda de pinos só fica livre enquanto o braço está empurrando. O pino entra pela abertura e sai de novo pela mesma abertura.",
    "Assim, a roda de pinos precisa de tantas voltas do motor quantos são os pinos para dar uma volta inteira. Experimente 8 pinos, depois 12, e veja como o aro fica maior ou menor para se ajustar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não dá tamanhos, então os tamanhos das rodas, do aro, da abertura e do braço, e a placa em pé que segura tudo foram inventados. A roda motora é transparente aqui, porque Brown desenha o aro em linhas pontilhadas. A escolha de 8 ou 12 pinos foi acrescentada para mostrar o que ela muda.",
  values: { " turn": " volta", " turns": " voltas", " stud": " pino", " studs": " pinos" },
  text: "A roda motora, C, tem um aro, mostrado em contorno pontilhado, cujo exterior serve de apoio e de parada para os pinos da outra roda, A, quando o ressalto, B, está fora de contato com os pinos. Uma abertura nesse aro serve para permitir que um pino passe para dentro e outro para fora. O ressalto fica oposto ao meio dessa abertura."
});
