M507.tr(57, {
  title: "Correias movendo duas engrenagens e um pinhão errante",
  lede: "Uma polia pequena move duas correias. Elas giram um anel grande e uma engrenagem dentro dele em sentidos opostos. Uma engrenagem pequena entre eles gira e também anda em volta do centro, então uma manivela dá três movimentos diferentes.",
  alt: "Uma polia pequena com uma manivela, em cima. Uma correia vai dela em volta de fora de um anel grande com dentes por dentro. Uma segunda correia se cruza e desce até uma polia numa engrenagem no meio do anel. Uma pequena engrenagem vermelha, embaixo, engrena com as duas e é segura por um braço que balança em torno do centro.",
  parts: {
    drive: { name: "Polia motora", note: "A polia pequena de cima, girada pela manivela. As duas correias passam por ela, então ela move todo o resto." },
    ring: { name: "Anel", note: "Um anel grande com dentes por dentro. A correia simples envolve a borda de fora dele, então ele gira para o mesmo lado da polia motora. Observe a faixa escura." },
    pinion: { name: "Pinhão", note: "Uma engrenagem pequena, chamada de pinhão, presa entre o anel e a engrenagem de dentro. Observe-a girar no pino e andar em volta do centro ao mesmo tempo." },
    inner: { name: "Engrenagem de dentro", note: "Uma engrenagem no meio do anel, com uma polia presa na frente. A correia cruzada a gira para o lado oposto ao do anel." },
    arm: { name: "Braço oscilante", note: "Segura o pino do pinhão. Balança livre em torno do mesmo centro do anel, e assim o pinhão pode andar em volta." },
    belt: { name: "Correias", note: "Duas correias planas de couro. A que passa pelo anel é aberta. A da engrenagem de dentro se cruza, então gira a polia dela para o outro lado. Observe as marcas vermelhas." }
  },
  controls: { sun: { label: "Polia da engrenagem de dentro", presets: { 40: "Pequena", 91: "O braço fica parado", 130: "Grande" } } },
  readouts: { ring: "Anel", sun: "Engrenagem de dentro", arm: "Braço do pinhão" },
  how: [
    "Gire a manivela e as duas correias andam. A correia simples gira o anel para o mesmo lado da manivela. A correia cruzada gira a engrenagem de dentro para o outro lado. O pinhão vermelho fica entre elas, com os dentes nas duas.",
    "O anel empurra o pinhão para um lado e a engrenagem de dentro o empurra para o outro. Se um empurrão é mais forte, o braço do pinhão é levado junto. Então o pinhão gira no pino e também anda em volta do centro.",
    "Experimente a polia pequena, depois O braço fica parado, depois a polia grande. Uma polia maior faz a engrenagem de dentro girar mais devagar. Observe o braço parar e depois andar devagar para o mesmo lado do anel."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra como as peças são seguradas. A placa, os suportes, os raios atrás do anel e o braço que leva o pinhão foram inventados, assim como os tamanhos e o número de dentes. A escolha do tamanho da polia na engrenagem de dentro foi acrescentada para mostrar como ela guia o braço.",
  values: {},
  text: "A polia pequena de cima, sendo a motora, o anel grande de dentes internos e a engrenagem concêntrica dentro dele serão movidos em sentidos opostos pelas correias e, ao mesmo tempo, darão movimento ao pinhão intermediário de baixo, tanto em torno do seu próprio centro quanto em torno do centro comum das duas engrenagens concêntricas."
});
