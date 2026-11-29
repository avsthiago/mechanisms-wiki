M507.tr(116, {
  title: "Cremalheira dupla no lugar da manivela",
  lede: "Uma armação desliza para lá e para cá em linha reta, como uma gaveta. Duas barras com dentes na armação giram um eixo, e o eixo sempre gira para o mesmo lado. Ela transforma empurra e puxa em giro constante, o trabalho que uma manivela faz.",
  alt: "Uma armação retangular fica sobre uma bancada. Uma barra com dentes corre ao longo da borda da frente, abaixo de um eixo, e outra barra com dentes corre ao longo da borda de trás, acima do eixo. Duas engrenagens no eixo se encaixam nas barras. Do lado de fora de cada engrenagem, uma roda com dentes inclinados está presa ao eixo, e um dedo na engrenagem se apoia nela.",
  parts: {
    frame: { name: "Armação deslizante e cremalheiras", note: "Uma armação com uma barra com dentes em cada lado comprido, chamada cremalheira. Uma barra fica abaixo do eixo e a outra acima dele, e ficam lado a lado em profundidade. Observe o bloco vermelho na armação." },
    pinion: { name: "Engrenagens soltas", note: "Duas engrenagens soltas no eixo, uma para cada cremalheira. Giram para um lado quando a armação vai para a direita e para o outro quando vai para a esquerda." },
    pawl: { name: "Linguetas", note: "Uma lingueta é um dedo numa engrenagem que se apoia nos dentes inclinados da roda de catraca ao lado dela. Empurra num sentido e escorrega no outro. A que fica vermelha está empurrando." },
    shaft: { name: "Eixo e rodas de catraca", note: "O eixo tem uma roda de catraca presa a ele em cada ponta do par. Cada uma tem dentes inclinados. A marca vermelha na ponta do eixo sempre gira para o mesmo lado." }
  },
  controls: { stroke: { label: "Comprimento do curso", presets: { "50": "Curto", "100": "Médio", "160": "Longo" } } },
  speed: { label: "Cursos", unit: " por min" },
  readouts: { x: "Armação", t: "Eixo" },
  viewLabels: { "3d": "3D", front: "Frente", top: "Topo" },
  values: { " turns": " voltas" },
  how: [
    "A armação desliza para a esquerda e para a direita. Suas duas barras com dentes giram duas engrenagens no eixo. Como uma barra fica abaixo do eixo e a outra acima, as engrenagens sempre giram em sentidos opostos. Cada engrenagem tem um dedo, chamado lingueta, que se apoia numa roda de catraca, uma roda com dentes inclinados. A roda de catraca está presa ao eixo.",
    "Quando a armação vai para a direita, a engrenagem da frente gira para um lado. Sua lingueta pega um dente e empurra o eixo. A engrenagem de trás gira para o outro lado, então sua lingueta escorrega pelos dentes e faz clique. Quando a armação vai para a esquerda, os papéis se trocam. Agora a engrenagem de trás empurra o eixo para o mesmo lado de antes. Assim o eixo nunca gira para trás.",
    "Observe a lingueta que fica vermelha. Depois de cada mudança de sentido, há uma pequena espera até a outra lingueta pegar um dente. Experimente o curso Curto, depois o Longo, e compare quanto a marca vermelha do eixo gira com cada curso."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a armação oval com uma haste em cada ponta. A bancada, a placa de trás, o bloco vermelho, os mostradores nas pontas do eixo, as medidas e o número de dentes foram inventados. As engrenagens ficam em lados opostos do eixo para girarem em sentidos opostos, e é isso que faz as duas rodas de catraca girarem o eixo para o mesmo lado. Um eixo de verdade continuaria girando um pouco entre os empurrões. Aqui ele para na hora.",
  text: "Um substituto da manivela. O movimento retilíneo alternado da armação que leva a cremalheira dupla produz um movimento rotativo uniforme do eixo do pinhão. Usa-se um pinhão separado para cada cremalheira, estando as duas cremalheiras em planos diferentes. Ambos os pinhões são soltos no eixo. Uma roda de catraca é fixa no eixo, por fora de cada pinhão, e uma lingueta presa ao pinhão se encaixa nela, tendo uma roda de catraca os dentes voltados para um sentido e a outra os dentes voltados para o sentido oposto. Quando as cremalheiras se movem para um lado, um pinhão gira o eixo por meio de sua lingueta e catraca; e quando as cremalheiras se movem para o lado oposto, o outro pinhão age da mesma maneira, girando sempre um dos pinhões solto no eixo."
});
