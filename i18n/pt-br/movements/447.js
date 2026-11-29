M507.tr(447, {
  title: "Balsa voadora",
  lede: "Um barco é amarrado por uma corda longa a uma âncora bem rio acima. Com o leme posto de través, o próprio rio o empurra de uma margem à outra. Não precisa de remos nem de vela.",
  alt: "Visto de cima: um rio correndo da esquerda para a direita entre duas margens. À esquerda, uma âncora no fundo, com uma boia em cima. Uma corda longa vai da boia até a frente de um barco no meio do rio. Um leme sai da traseira do barco, inclinado.",
  parts: {
    anchor: { name: "Âncora e boia", note: "A âncora fica presa no fundo do rio. A boia mantém a corda fora da lama." },
    rope: { name: "Corda", note: "Amarra a frente do barco à boia. Impede o barco de ser levado, então ele só pode girar numa curva." },
    boat: { name: "Barco", note: "O lado comprido dele fica virado um pouco para a correnteza. A água empurrando esse lado o move para o outro lado do rio." },
    rudder: { name: "Leme", note: "Mantém o barco inclinado em relação à correnteza. Em cada margem ele é virado para o outro lado. Observe a ponta vermelha." }
  },
  controls: { al: { label: "Inclinação do barco", presets: { 5: "Pouca demais", 20: "Normal", 30: "Forte" } } },
  speed: { label: "Velocidade do tempo" },
  readouts: { ang: "Ângulo da corda", vz: "Atravessando", n: "Travessias" },
  how: [
    "O rio corre da esquerda para a direita. A corda impede o barco de ser levado, então ele só pode girar numa curva em volta da boia. A frente do barco aponta rio acima, virada um pouco para a margem de lá.",
    "A correnteza bate no lado inclinado do barco. A água o empurra em parte rio abaixo e em parte para o lado. A corda segura a parte que vai rio abaixo. A parte para o lado leva o barco para o outro lado. Na margem, o leme é virado para o outro lado e o barco volta.",
    "Experimente uma inclinação pequena: o barco anda um pedaço e para no meio do rio. Depois experimente 20 graus e 30, e veja o barco atravessar mais rápido."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. O rio é desenhado um pouco mais largo que o de Brown para o barco inclinado caber, e o leito do rio, a corrente da âncora e as medidas foram inventados. O leme não é calculado sozinho: o barco simplesmente é mantido na inclinação escolhida e vira devagar em cada margem. O empurrão da água é calculado a partir da correnteza e da velocidade do próprio barco.",
  text: "Este método de passar um barco de uma margem do rio à outra é comum no Reno e em outros lugares, e se realiza pela ação da correnteza sobre o leme, que leva o barco através da correnteza num arco de círculo, cujo centro é a âncora que impede o barco de ser levado rio abaixo."
});
