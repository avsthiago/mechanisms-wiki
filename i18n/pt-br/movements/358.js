M507.tr(358, {
  title: "Carrinho movido por fuso cônico",
  lede: "Uma manivela gira um cone com uma ranhura em espiral, chamado fuso cônico. Uma fita enrolada na ranhura puxa um carrinho por uma pista. Onde o cone é largo, o carrinho anda depressa, e onde é fino ele se arrasta, embora a manivela gire de modo regular.",
  alt: "Uma manivela gira um eixo na horizontal, preso em dois mancais, com um cone na ponta. Uma fita enrolada na ranhura em espiral do cone volta até um braço num pequeno carrinho de quatro rodas sobre dois trilhos. Na ponta distante dos trilhos, um tambor num pino em pé segura um cordão amarrado na parte de trás do carrinho.",
  parts: {
    crank: { name: "Manivela e eixo", note: "Girada à mão, em velocidade constante. O cone é fixo na ponta do eixo." },
    fusee: { name: "Fuso cônico", note: "Um cone com uma ranhura em espiral cortada em volta, largo na ponta da manivela e fino na ponta." },
    band: { name: "Fita", note: "Amarrada na ponta larga do fuso cônico e enrolada ao longo da ranhura. A outra ponta é amarrada no braço do carrinho." },
    carriage: { name: "Carrinho", note: "Corre sobre dois trilhos. A fita o puxa em direção ao fuso cônico. Observe como a velocidade dele muda." },
    drum: { name: "Tambor com mola", note: "Um tambor com uma mola dentro. O cordão dele puxa o carrinho de volta sempre que a fita é solta." }
  },
  controls: { body: { label: "A fita se enrola em", options: { fusee: "Fuso cônico", drum: "Tambor liso" } } },
  readouts: { v: "Carrinho", r: "Raio da fita" },
  how: [
    "A manivela gira em velocidade constante. Cada volta enrola uma laçada de fita no fuso cônico e puxa o carrinho para mais perto. A fita sobe pela ranhura quando se enrola, da ponta larga em direção à ponta fina.",
    "Uma volta recolhe tanta fita quanto a distância em volta da ranhura naquele ponto. Em volta da ponta larga, é um caminho longo, então o carrinho anda depressa. Em volta da ponta fina, é curto, então o carrinho anda devagar. A velocidade do carrinho acompanha o tamanho do cone no ponto onde está a fita. Quando a fita é solta de novo, o tambor com mola puxa o carrinho de volta.",
    "Observe as duas leituras subirem e descerem juntas. Depois experimente Tambor liso. Agora a fita se enrola sempre no mesmo tamanho, então o carrinho anda quase numa velocidade só."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra o que traz o carrinho de volta, então o tambor com mola e o cordão dele foram acrescentados. Os trilhos, o braço do carrinho, os tamanhos e o número de voltas da ranhura foram inventados. O carrinho de Brown tem uma roda em cada eixo; este tem duas, para ficar de pé sobre dois trilhos. O tambor liso é um extra para comparar.",
  text: "Translação de carrinho, tornada variável pelo fuso cônico conforme a variação do diâmetro no ponto onde a fita atua."
});
