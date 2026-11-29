M507.tr(41, {
  title: "Engrenagens de dentes inclinados",
  lede: "Duas engrenagens com dentes cortados em ângulo passam o giro de um eixo para o outro. Cada dente entra no seu par aos poucos, em vez de todo de uma vez. Isso faz com que rodem com mais suavidade e menos barulho do que engrenagens de dentes retos.",
  alt: "Duas engrenagens iguais vistas de lado, uma sobre a outra, em eixos deitados presos entre dois suportes. Os dentes correm de viés pela borda e se encaixam onde as engrenagens se encontram. Um dente da engrenagem de cima é vermelho.",
  parts: {
    drive: { name: "Engrenagem motora", note: "A engrenagem de cima. Os dentes dela correm de viés pela borda, como um pedaço de filete de parafuso." },
    driven: { name: "Engrenagem movida", note: "A engrenagem de baixo. Os dentes dela se inclinam para o lado oposto, para encaixar nos de cima onde as duas se encontram." },
    tooth: { name: "Dente marcado", note: "Um dente pintado de vermelho. Observe-o passar pelo lugar onde as engrenagens se encontram." }
  },
  controls: { teeth: { label: "Dentes", options: { slant: "Inclinados", straight: "Retos" } } },
  readouts: { in: "Motora", out: "Movida" },
  how: [
    "A engrenagem de cima gira e os dentes dela empurram a de baixo para o outro lado. As duas engrenagens têm o mesmo tamanho, então giram na mesma velocidade. Um sinal de menos no mostrador quer dizer o outro sentido.",
    "Olhe onde as engrenagens se encontram. Um dente inclinado toca o par primeiro numa ponta. O ponto de contato então desliza pelo dente até a outra ponta. Antes de esse dente soltar, o próximo já começou. Então sempre há algum dente carregando o empurrão. Engrenagens assim se chamam helicoidais. A inclinação tem um custo: ela também empurra cada engrenagem para o lado, ao longo do eixo, então os eixos precisam ficar bem presos.",
    "Um dente reto encontra o par ao longo de todo o comprimento de uma vez, com uma pequena batida. Experimente Retos, depois Inclinados, e observe o dente vermelho passar pelo lugar de encontro."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só as duas engrenagens nos eixos. Os suportes, a base, os tamanhos, a inclinação e o número de dentes foram inventados. Brown desenha as duas engrenagens com os dentes inclinados para o mesmo lado, mas eles precisam se inclinar para lados opostos para encaixar, então o modelo mostra isso. Os dentes retos foram acrescentados para comparação.",
  values: {},
  text: "Movimento rotativo convertido em movimento rotativo. Os dentes dessas engrenagens, por serem oblíquos, dão um contato mais contínuo do que as engrenagens de dentes retos comuns."
});
