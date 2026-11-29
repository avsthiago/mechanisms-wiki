M507.tr(368, {
  title: "Traçando uma espiral num cilindro",
  lede: "Uma manivela gira um cilindro e, ao mesmo tempo, faz descer uma ponta marcadora ao lado dele. A ponta traça uma linha que se enrola no cilindro como a rosca de um parafuso. Como uma manivela move as duas coisas, o giro e a descida andam sempre juntos.",
  alt: "Sobre uma mesa, uma manivela gira um eixo deitado que leva uma engrenagem de dentes retos e uma engrenagem cônica. A engrenagem cônica gira uma engrenagem cônica plana e o eixo vertical dela, que desce pela mesa até um cilindro claro embaixo. A engrenagem de dentes retos move uma barra dentada vertical, que desliza para baixo pela mesa e leva um braço com uma ponta vermelha encostada no cilindro, que traça uma linha escura inclinada.",
  parts: {
    drive: { name: "Manivela e engrenagem de dentes retos", note: "Girar a manivela gira o eixo deitado, a engrenagem de dentes retos nele e a engrenagem cônica na ponta." },
    bevel: { name: "Engrenagens cônicas", note: "Duas engrenagens de dentes inclinados que viram o movimento numa esquina. A plana gira o eixo vertical do cilindro." },
    cyl: { name: "Cilindro", note: "Fica pendurado sob a mesa no eixo vertical e gira junto com a engrenagem cônica plana." },
    rack: { name: "Barra dentada", note: "Uma barra vertical com dentes, chamada cremalheira. Os dentes da engrenagem de dentes retos a empurram para baixo pela mesa, levando o braço." },
    point: { name: "Ponta marcadora", note: "Vai no braço e aperta o cilindro. Observe como ela traça a linha." }
  },
  controls: { ratio: { label: "Giro do cilindro", options: { "1": "Igual à manivela", "2": "Duas vezes mais rápido" } } },
  readouts: { turns: "Cilindro", down: "Ponta deslocada" },
  how: [
    "Gire a manivela e duas coisas acontecem ao mesmo tempo. As engrenagens cônicas giram o cilindro. A engrenagem de dentes retos empurra a barra dentada para baixo, e a ponta marcadora desce pela lateral do cilindro.",
    "Os dois movimentos vêm da mesma manivela, então andam sempre juntos. A cada volta do cilindro, a ponta desce a mesma distância. Isso faz uma espiral regular, chamada hélice, como a rosca de um parafuso. Quando a ponta chega embaixo, a manivela gira para trás e a ponta sobe pela mesma linha.",
    "As engrenagens cônicas definem quanto o cilindro gira enquanto a ponta desce. Experimente Igual à manivela, depois Duas vezes mais rápido. Com o cilindro girando mais rápido, a linha se enrola mais e fica mais deitada."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As pernas, o mancal do chão sob o cilindro, o poste atrás da barra dentada, os tamanhos e o número de dentes foram inventados. A segunda engrenagem cônica, menor, é um extra para comparar. A manivela gira para trás sozinha em cada ponta para o modelo continuar.",
  values: { " turns": " voltas" },
  text: "Traçar uma linha em espiral num cilindro. A engrenagem de dentes retos que move as engrenagens cônicas, e assim dá movimento rotativo ao cilindro, também engrena na cremalheira dentada, e assim faz a ponta marcadora percorrer o cilindro de ponta a ponta."
});
