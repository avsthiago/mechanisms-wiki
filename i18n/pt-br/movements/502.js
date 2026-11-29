M507.tr(502, {
  title: "Trem epicicloidal",
  lede: "Um braço gira em torno de um centro e leva engrenagens com ele. As engrenagens rolam numa engrenagem do centro, então giram nos próprios pinos enquanto viajam. Trens assim somam dois movimentos de giro em um só.",
  alt: "Um braço na vertical girando num pino na ponta de baixo. Atrás dessa ponta há uma engrenagem grande, com uma engrenagem menor na frente dela. No meio do braço há um par de engrenagens presas uma à outra, e no alto uma engrenagem pequena. As engrenagens formam uma corrente da engrenagem grande até a de cima.",
  parts: {
    arm: { name: "Braço", note: "Gira em torno do pino central e leva as engrenagens que estão acima dele. A velocidade dele é definida pelo controle de velocidade." },
    big: { name: "Engrenagem grande do centro", note: "Fica no pino central, atrás do braço. Quando é mantida parada, faz as engrenagens do braço rolarem em volta dela." },
    pair: { name: "Par do meio", note: "Duas engrenagens presas uma à outra num pino do braço. A de trás rola na engrenagem grande do centro. A da frente aciona a engrenagem de cima e a engrenagem pequena do centro." },
    top: { name: "Engrenagem de cima", note: "Gira no pino da ponta do braço. Observe a listra vermelha dela para ver o giro enquanto ela é levada em volta." },
    small: { name: "Engrenagem pequena do centro", note: "Solta no pino central, na frente da engrenagem grande. A engrenagem da frente do par do meio a faz girar." }
  },
  controls: { big: { label: "Engrenagem grande do centro", options: { held: "Parada", with: "Girando com o braço", against: "Girando contra o braço" } } },
  readouts: { arm: "Braço", top: "Engrenagem de cima", small: "Engrenagem pequena do centro" },
  speed: { label: "Velocidade do braço" },
  how: [
    "O braço gira em torno do pino central. A engrenagem grande do centro é mantida parada. A engrenagem de trás do par do meio a toca, então o par precisa rolar em volta dela e girar no próprio pino.",
    "A engrenagem da frente do par passa esse giro para a engrenagem de cima e para a engrenagem pequena do centro. Cada uma gira em parte porque o braço a leva em volta e em parte porque o par a faz girar. Os números na tela mostram os dois movimentos somados.",
    "O que importa é como a engrenagem grande se move em comparação com o braço. Experimente Girando com o braço: nada rola, e o conjunto todo gira como uma peça só. Depois experimente Girando contra o braço, e cada engrenagem gira duas vezes mais rápido no seu pino."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown descreve a engrenagem de cima e a engrenagem pequena do centro como duas maneiras diferentes de terminar o trem; o desenho dele mostra as duas, e este modelo também. O poste, a base, os tamanhos e o número de dentes foram inventados. A escolha de como a engrenagem grande do centro se move também foi inventada, e segue a observação de Brown de que ela pode girar além do braço.",
  values: {},
  text: "Um \"trem epicicloidal\". Qualquer trem de engrenagens cujos eixos das rodas giram em torno de um centro comum é chamado propriamente por este nome. A roda de uma ponta de tal trem, se não as das duas, é sempre concêntrica com a armação giratória. C é a armação, ou braço que leva o trem. A roda central, A, concêntrica com esta armação, engrena com um pinhão, F, preso ao mesmo eixo de uma roda, E, que engrena com uma roda, B. Se a primeira roda, A, for fixa e se der movimento à armação, C, o trem girará em torno da roda fixa e o movimento relativo da armação em relação à roda fixa comunicará, através do trem, um movimento de rotação a B em seu eixo. Ou então a primeira roda, assim como a armação, pode ser feita girar com velocidades diferentes, com o mesmo resultado, exceto quanto à velocidade de rotação de B em seu eixo. No trem epicicloidal assim descrito apenas a roda de uma extremidade é concêntrica com a armação giratória; mas se a roda, E, em vez de engrenar com B, for feita engrenar com a roda, D, que, como a roda, A, é concêntrica com a armação, temos um trem epicicloidal em que as rodas das duas extremidades são concêntricas com a armação. Neste trem podemos comunicar o movimento de acionamento ao braço e a uma roda extrema, a fim de produzir uma rotação resultante da outra roda extrema, ou então dar-se movimento às duas rodas extremas, A e D, do trem, e o movimento resultante será assim comunicado ao braço."
});
