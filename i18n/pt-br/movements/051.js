M507.tr(51, {
  title: "Junta universal",
  lede: "Uma junta universal deixa um eixo girar outro que o encontra em ângulo. Cada eixo termina num garfo de tira larga e pesada, aberto do lado de longe. Uma cruz presa por pinos entre os dois garfos os liga, e o giro faz a curva.",
  alt: "Dois eixos descem para a esquerda e para a direita como um telhado baixo. Cada um se alarga num garfo de tira larga que se curva como um oval, mas fica aberto na ponta de longe. Os dois garfos passam um pelo outro, e uma cruz chata e pesada, com quatro pontas largas, está presa entre eles, nas pontas dos garfos. Cada eixo termina num pequeno mancal sobre um suporte e leva um ponteiro vermelho.",
  parts: {
    drive: { name: "Eixo motor", note: "Gira com velocidade constante. O garfo dele está preso por pinos a duas pontas da cruz. Observe o ponteiro vermelho." },
    driven: { name: "Eixo movido", note: "O garfo dele está preso por pinos às outras duas pontas da cruz. Observe o ponteiro vermelho correr à frente e ficar para trás quando a junta está dobrada." },
    cross: { name: "Cruz", note: "Uma peça chata com quatro braços, estreita no meio e larga nas pontas. Duas pontas ficam presas em cada garfo, então os garfos podem se inclinar um contra o outro e ainda girar juntos." }
  },
  controls: { bend: { label: "Curva entre os eixos", presets: { 0: "Reto", 20: "Um pouco curvo", 40: "Como no desenho" } } },
  readouts: { in: "Motor", out: "Movido" },
  how: [
    "O eixo da esquerda gira, e o garfo dele leva duas pontas da cruz junto. As outras duas pontas estão presas no garfo do eixo da direita, então esse eixo também precisa girar. Cada garfo pode balançar em seu próprio par de pinos. O lado aberto de cada garfo deixa espaço para o outro garfo passar. É isso que permite aos dois eixos se encontrarem em ângulo.",
    "Quando os eixos ficam numa linha reta, os dois giram na mesma velocidade. Quando estão dobrados, o eixo movido ainda dá uma volta para cada volta do eixo motor, mas não de forma uniforme. Duas vezes a cada volta ele corre mais rápido que o eixo motor, e duas vezes mais devagar. A cruz precisa balançar enquanto gira, e o balanço empurra o eixo movido para a frente e depois o deixa cair para trás.",
    "Experimente Reto, depois Um pouco curvo, depois Como no desenho. Observe o mostrador Movido e os dois ponteiros vermelhos. Quanto mais dobrada a junta, mais a velocidade oscila."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só as duas pontas de eixo, os garfos e a cruz. Os mancais, os suportes e a base, os ponteiros vermelhos e todos os tamanhos foram inventados. O controle da curva foi acrescentado para mostrar o que o ângulo muda.",
  values: {},
  text: "Dois tipos de juntas universais."
});
