M507.tr(230, {
  title: "Duas manivelas em ângulo reto",
  lede: "Dois eixos giram juntos porque elos compridos ligam as manivelas deles. Há dois pares de elos, defasados em um quarto de volta. Quando um par não puxa, o outro puxa com toda a força, então os eixos nunca emperram.",
  alt: "Dois eixos paralelos, um acima do outro. Cada um tem uma manivela na ponta de longe e um disco na ponta de perto. Um elo comprido liga as duas manivelas e um segundo elo liga os dois discos.",
  parts: {
    drive: { name: "Eixo motor", note: "O eixo de cima. Leva uma manivela na ponta de longe e um disco na ponta de perto." },
    driven: { name: "Eixo movido", note: "O eixo de baixo. É girado pelos elos e sempre acompanha o de cima." },
    link: { name: "Elos", note: "Uma barra liga as duas manivelas de longe e outra liga os dois discos. Cada barra fica em pé e anda em círculo." },
    pin: { name: "Pinos das manivelas", note: "Ligam os elos às manivelas e aos discos. Observe eles darem a volta defasados em um quarto de volta." }
  },
  controls: { ang: { label: "Ângulo entre os dois pares", unit: "°", presets: { 90: "Ângulo reto", 45: "Meio a meio", 0: "Mesmo ângulo" } } },
  readouts: { far: "Elo de longe puxa", near: "Elo de perto puxa" },
  how: [
    "Observe os dois elos compridos. As manivelas têm o mesmo comprimento e os elos são tão compridos quanto a distância entre os eixos. Então cada elo se mantém em pé enquanto anda, e o eixo de baixo gira exatamente junto com o de cima.",
    "Um elo não consegue girar uma manivela quando ela aponta direto ao longo dele. Isso é um ponto morto. A manivela de longe e o disco de perto ficam defasados em um quarto de volta. Quando um elo está num ponto morto, o outro puxa com toda a força. As leituras mostram o quanto cada elo consegue puxar.",
    "Experimente o controle do ângulo. Em ângulo reto, as duas leituras se revezam, e uma sempre está forte. Com o Mesmo ângulo, as duas caem a zero juntas. É por isso que Brown não precisa de um volante pesado para passar os eixos pelo ponto morto."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha os eixos no ar, então nenhum mancal é desenhado. Os dois elos compridos aparecem como barras planas na frente das manivelas e dos discos. Todos os tamanhos foram inventados. As leituras de puxão mostram quanto de cada manivela está de lado em relação ao elo, em proporção ao melhor valor. Brown mostra só ângulos retos, e o controle deslizante foi acrescentado.",
  values: {},
  text: "Movimento circular em movimento circular. As bielas são dispostas de modo que, quando um par de elos ligados está sobre o ponto morto, ou no fim do seu curso, o outro está em ângulo reto; assim se garante movimento contínuo sem volante."
});
