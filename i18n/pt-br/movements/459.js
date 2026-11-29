M507.tr(459, {
  title: "Elevador de poço movido a vento",
  lede: "Uma roda de vento gira um parafuso que fica pendurado entre duas rodas dentadas. O parafuso move uma roda de cada vez, então um balde sobe enquanto o outro desce. Cada balde que chega ao alto bate numa alavanca, que joga o parafuso para a outra roda e manda os baldes de volta no sentido contrário.",
  alt: "Uma roda de vento plana no topo de um eixo vertical. Mais embaixo, o eixo leva um parafuso que fica pendurado entre duas rodas com pinos em volta. Uma corda passa por uma polia atrás de cada roda e segura um balde em cada ponta, um perto do alto ao lado de uma calha e outro embaixo no poço. Abaixo do parafuso, uma alavanca de três braços gira sob um pequeno bloco deslizante que segura a ponta de baixo do parafuso.",
  parts: {
    wind: { name: "Roda de vento e parafuso", note: "O vento gira a roda plana de cima, sempre para o mesmo lado. O eixo dela leva um parafuso, também chamado rosca sem-fim. Uma junta frouxa acima do parafuso deixa a ponta de baixo balançar um pouco para a esquerda ou para a direita." },
    wheel: { name: "Rodas da rosca", note: "Duas rodas com pinos, uma de cada lado do parafuso. O parafuso empurra os pinos da roda em que ele se inclina. Uma polia é fixada atrás de cada roda. Observe as marcas vermelhas." },
    bucket: { name: "Baldes e corda", note: "Uma corda passa pelas duas polias, com um balde em cada ponta. Quando um balde sobe, o outro tem de descer." },
    tappet: { name: "Alavanca de batida", note: "Uma alavanca de três braços. Um balde que sobe levanta um dos braços laterais. O braço pesado de cima então tomba para o outro lado e empurra o apoio. Observe o pino vermelho dela." },
    step: { name: "Apoio deslizante", note: "Um pequeno bloco que segura a ponta de baixo do parafuso. Desliza para a esquerda ou para a direita e leva o parafuso de uma roda para a outra." }
  },
  speed: { label: "Roda de vento" },
  readouts: { rpm: "Roda de vento", drive: "Parafuso move", h: "Balde da esquerda" },
  how: [
    "Olhe o parafuso entre as duas rodas laranja. Ele se inclina para uma delas, e a rosca empurra os pinos dessa roda para baixo. A roda gira a sua polia e enrola a corda. Um balde sobe cheio e o outro desce vazio.",
    "Perto do alto, o balde se prende num gancho, tomba e derrama na calha. Ele também levanta um braço da alavanca amarela, chamada alavanca de batida. Quando o braço pesado de cima passa da vertical, ele tomba para o outro lado. O pino vermelho empurra o apoio roxo, e o parafuso passa para a outra roda.",
    "A roda de vento nunca muda de sentido. Mas agora o parafuso empurra os pinos da outra roda para baixo, do lado oposto da corda, então a corda anda para o outro lado. Observe a alavanca de batida cada vez que um balde chega. Depois aumente o vento com o controle de velocidade e veja os baldes trocarem mais cedo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra o poço, como o balde tomba, nem como a alavanca de batida termina o movimento depois que o parafuso a solta. Aqui um gancho em cada calha tomba o balde, o braço de cima da alavanca é pesado e tomba sozinho pelo próprio peso, e o pino dela tem um pouco de folga no apoio. O parafuso também empurra um pouco uma roda ao deslizar entre dois pinos. O poço, as calhas, a tábua de fundo, o número de pinos e todos os tamanhos foram inventados.",
  values: { "left": "esquerda", "right": "direita", "none": "nenhuma" },
  text: "Elevador alternado para poços. A parte de cima representa uma roda de vento horizontal num eixo que leva uma rosca espiral. O acoplamento desta permite uma pequena vibração, para que ela atue em uma roda de rosca de cada vez. Atrás das rodas de rosca há polias, sobre as quais passa a corda que leva um balde em cada extremidade. No centro há uma alavanca de batida oscilante, contra a qual o balde bate na subida, e que, por meio de um braço no apoio em que a espiral e o eixo se sustentam, desloca a espiral de uma roda para a outra, de modo que o balde que despejou a água é descido e o outro é levantado."
});
