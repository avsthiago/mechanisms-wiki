M507.tr(50, {
  title: "Junta universal dupla",
  lede: "Duas juntas universais com um elo curto entre elas levam o giro por duas curvas. Uma junta sozinha faz o segundo eixo acelerar e desacelerar a cada volta. A segunda junta desfaz isso, e o último eixo gira tão regularmente quanto o primeiro.",
  alt: "Dois eixos descem para a esquerda e para a direita como um telhado. Cada um se alarga num garfo de tira larga e chata, aberto na ponta de longe. Entre eles há um elo chato em forma de óculos, com os dois aros abertos para os eixos. Uma cruz chata e pesada, com quatro pontas largas, está presa dentro de cada junta, nas pontas de um garfo de eixo e de um aro do elo. Cada eixo termina num pequeno mancal sobre um suporte e leva um ponteiro vermelho.",
  parts: {
    drive: { name: "Eixo motor", note: "Gira com velocidade constante. O garfo dele está preso por pinos a duas pontas da primeira cruz. Observe o ponteiro vermelho." },
    driven: { name: "Eixo movido", note: "O garfo dele está preso por pinos a duas pontas da segunda cruz. Observe o ponteiro vermelho e compare com o do eixo motor." },
    link: { name: "Elo do meio", note: "Dois garfos de tira chata feitos numa peça só, como óculos com os lados de fora abertos. Ele acelera e desacelera duas vezes a cada volta." },
    cross: { name: "Cruzes", note: "Cada cruz é uma peça chata com quatro pontas largas. Duas pontas ficam presas no elo e duas no garfo de um eixo." }
  },
  controls: {
    bend: { label: "Curva em cada junta", presets: { 0: "Reto", 20: "Um pouco curvo", 40: "Como no desenho" } },
    twist: { label: "Garfos do elo do meio", options: { line: "Alinhados", quarter: "Girados um quarto" } }
  },
  readouts: { in: "Motor", mid: "Meio", out: "Movido" },
  how: [
    "O eixo da esquerda gira o elo do meio pela primeira cruz. O elo gira o eixo da direita pela segunda cruz. Cada garfo pode balançar em seu par de pinos, então a linha dos eixos pode se dobrar nas duas juntas.",
    "Uma junta dobrada não passa o giro de forma uniforme. Observe o mostrador Meio. O elo corre mais rápido que o eixo motor duas vezes a cada volta, e mais devagar duas vezes. Mas a segunda junta está tão dobrada quanto a primeira e faz o mesmo ao contrário. Cada vez que o elo acelera, a segunda junta desacelera o giro de novo na mesma medida. Então o eixo movido gira com regularidade.",
    "Isso só funciona se os dois garfos do elo ficarem chatos e alinhados um com o outro. Experimente Girados um quarto e observe o mostrador Movido. Agora a segunda junta soma à oscilação em vez de tirá-la. Depois experimente Reto e Como no desenho, com os garfos alinhados."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só as duas pontas de eixo, o elo do meio e as duas cruzes. As barras chatas com um pino em cada ponta, na frente do desenho dele, são lidas aqui como braços das cruzes vistos de frente. Os mancais, os suportes e a base, os ponteiros vermelhos e todos os tamanhos foram inventados. O controle da curva e a escolha de girar um garfo do elo um quarto foram acrescentados para mostrar por que os garfos são feitos alinhados.",
  values: {},
  text: "Dois tipos de juntas universais."
});
