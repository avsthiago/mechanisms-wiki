M507.tr(361, {
  title: "Embreagem de pino para uma polia",
  lede: "Um cordão gira uma polia solta num eixo. Deslize a polia ao longo do eixo e um pino do lado dela encontra um pino do eixo, então o eixo gira junto. Deslize de volta e o eixo fica livre de novo. É um jeito simples de ligar e desligar uma máquina enquanto o eixo motor continua girando.",
  alt: "Dois eixos horizontais, um acima do outro, cada um apoiado em dois suportes verticais. O eixo motor tem um volante pesado numa ponta, uma manivela na outra e um tambor com ranhura. Um cordão desce dele até uma polia no eixo movido. Uma alavanca à direita desliza essa polia ao longo do eixo. Um pino se ergue do eixo movido e um segundo pino sai do lado da polia.",
  parts: {
    upper: { name: "Eixo motor", note: "Girado pela manivela. O volante pesado nele ajuda a girar com suavidade." },
    cord: { name: "Cordão", note: "Vai do tambor de cima, desce e dá a volta na polia. A marca vermelha anda nele." },
    pulley: { name: "Polia deslizante", note: "Fica solta no eixo movido, então gira sem girar o eixo. Também desliza ao longo dele." },
    shaft: { name: "Eixo movido", note: "Só gira quando o pino da polia empurra o pino do eixo." },
    pins: { name: "Pinos", note: "Um fica em pé no eixo e outro sai da polia. Observe os dois. Quando se tocam, o eixo é arrastado." },
    lever: { name: "Alavanca", note: "Balança no suporte da direita. A ponta dela se encaixa entre dois discos da polia e a desliza." }
  },
  controls: { cl: { label: "Polia", options: { "0": "Solta", "1": "Acoplada" } } },
  readouts: { u: "Eixo motor", l: "Eixo movido", s: "Polia deslocada" },
  how: [
    "Gire a manivela. O eixo motor gira, e o cordão faz a polia de baixo girar na mesma velocidade. Mas a polia está solta no eixo movido, então o eixo movido fica parado.",
    "Agora aperte Acoplada. A alavanca desliza a polia ao longo do eixo, e o pino do lado dela entra no caminho do pino do eixo. Depois de uma parte de volta, os pinos se encontram. A polia empurra o eixo e o leva junto. Aperte Solta e os pinos se afastam, então o eixo desacelera e para.",
    "Experimente Acoplada, depois Solta. Repare que os pinos precisam se encontrar antes de o eixo começar, então há uma pequena espera. Por isso essa embreagem simples serve melhor para máquinas lentas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O tambor de cima foi feito largo para o cordão ficar nele enquanto a polia desliza. Os suportes, a base, o apoio da alavanca e todos os tamanhos foram acrescentados ou inventados. O atrito faz o eixo movido parar quando é solto.",
  values: {},
  text: "Outra forma simples de embreagem para polias, formada por um pino no eixo de baixo e um pino no lado da polia. A polia é movida ao longo do eixo por meio de uma alavanca ou de outro meio, para levar o pino dela a tocar ou deixar de tocar o pino do eixo."
});
