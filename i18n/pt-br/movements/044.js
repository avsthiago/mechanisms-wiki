M507.tr(44, {
  title: "Engrenagens escalonadas",
  lede: "Cada engrenagem é feita de várias engrenagens finas presas lado a lado, cada uma girada um pouco em relação à vizinha, de modo que os dentes formam degraus como uma escada. Quando um dente de uma engrenagem fina solta, um dente da próxima já está empurrando, então o empurrão nunca tem falha. Engrenagens fortes e suaves assim moviam hélices de navios.",
  alt: "Duas engrenagens largas vistas de lado, uma sobre a outra, em eixos deitados presos entre dois suportes. Cada uma é feita de quatro engrenagens finas lado a lado, com os dentes de cada uma um pouco mais adiante que os da anterior. Uma fileira de dentes da engrenagem de cima é vermelha.",
  parts: {
    drive: { name: "Engrenagem motora", note: "A engrenagem de cima. São várias engrenagens finas presas juntas, cada uma girada uma fração de dente em relação à vizinha." },
    driven: { name: "Engrenagem movida", note: "A engrenagem de baixo. Os degraus dela vão para o lado oposto, então cada engrenagem fina encaixa na de cima." },
    tooth: { name: "Dentes marcados", note: "Um dente de cada engrenagem fina é pintado de vermelho. Observe-os chegar ao lugar de encontro, um depois do outro." }
  },
  controls: { steps: { label: "Engrenagens finas em cada engrenagem" } },
  readouts: { in: "Motora", out: "Movida" },
  how: [
    "A engrenagem de cima gira e os dentes dela empurram a de baixo para o outro lado. As duas engrenagens têm o mesmo tamanho, então giram na mesma velocidade. Um sinal de menos no mostrador quer dizer o outro sentido.",
    "Siga os dentes vermelhos. Eles não chegam juntos à engrenagem de baixo. O de uma ponta chega primeiro, depois o vizinho, depois o seguinte. Cada engrenagem fina assume o empurrão logo depois da anterior. Então sempre chega um dente novo ao lugar, e o empurrão fica constante.",
    "Com uma só engrenagem lisa, cada dente encontra o par ao longo de todo o comprimento de uma vez, com uma pequena batida. Experimente 1, depois 2, depois 4, e observe como os dentes vermelhos chegam."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra quatro engrenagens finas em cada engrenagem. Os suportes, a base, os tamanhos e o número de dentes foram inventados. A escolha de 1 ou 2 engrenagens finas foi acrescentada para comparação.",
  values: {},
  text: "Um tipo de engrenagem usado para transmitir grande força e dar um contato contínuo aos dentes. Cada roda é composta de duas, três ou mais engrenagens de dentes retos distintas. Os dentes, em vez de estarem alinhados, são dispostos em degraus para dar um contato contínuo. Esse sistema é usado às vezes para mover hélices de navios e, às vezes, com uma cremalheira de caráter semelhante, para mover as mesas de grandes máquinas de aplainar de ferro."
});
