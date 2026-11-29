M507.tr(28, {
  title: "Rodas de atrito",
  lede: "Um disco plano gira num eixo em pé. Uma roda pequena apoiada na face dele é girada por atrito. Deslize a roda pequena para perto da borda e ela gira mais rápido, sem parar a máquina.",
  alt: "Um disco largo e plano num eixo em pé, revestido de borracha escura. Acima dele, um eixo deitado entre dois suportes em pé leva uma roda pequena que se apoia na face do disco e pode deslizar ao longo do eixo.",
  parts: {
    disc: { name: "Disco", note: "Uma roda larga e plana num eixo em pé. Ela faz o movimento. A face de cima é revestida de borracha para agarrar melhor." },
    wheel: { name: "Roda pequena", note: "Apoia-se no disco e é girada por atrito. Ela pode deslizar ao longo do eixo. Observe a marca vermelha para ver a velocidade com que ela gira." },
    shaft: { name: "Eixo movido", note: "O eixo deitado que a roda pequena move. Uma tira longa e fina nele, chamada chaveta, encaixa num sulco da roda. A roda pode deslizar, mas não gira sozinha." }
  },
  controls: { d: { label: "Lugar da roda pequena", unit: "% até a borda", presets: { "15": "Perto do centro", "45": "No meio", "85": "Perto da borda", "-45": "Outro lado" } } },
  readouts: { disc: "Disco", wheel: "Roda pequena" },
  how: [
    "O disco gira e a roda pequena gira com ele, porque as duas se esfregam. Nada mais as liga. A borracha na face do disco ajuda a agarrar.",
    "Um ponto perto da borda do disco anda muito a cada volta. Um ponto perto do centro quase não se move. A borda da roda pequena precisa acompanhar a parte do disco em que está. Então, perto da borda ela gira rápido, e perto do centro quase não gira.",
    "Experimente mover a roda pequena do centro até a borda enquanto ela funciona. Depois deslize-a para além do centro, para o outro lado, e veja-a girar ao contrário."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só o disco, o eixo dele e a roda pequena. Os suportes, o mancal de pé, a base e a chaveta no eixo foram inventados, assim como todos os tamanhos. Um acionamento por atrito de verdade escorrega um pouco, então a roda pequena gira um pouco mais devagar que o mostrado.",
  text: "Às vezes são chamadas de \"rodas de escova\". As velocidades relativas podem ser variadas mudando a distância da roda de cima ao centro da de baixo. Uma move a outra por atrito ou aderência, e isso pode ser aumentado revestindo a de baixo com borracha."
});
