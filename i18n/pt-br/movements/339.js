M507.tr(339, {
  title: "Movimento paralelo com extremidade deslizante",
  lede: "Numa máquina sem balancim, a haste do pistão empurra uma manivela acima dela. O topo da haste ainda precisa subir e descer em linha reta. Aqui, uma ponta de uma barra desliza numa ranhura reta, e uma barra de raio segura o meio da barra. A outra ponta da barra anda então numa linha perfeitamente reta.",
  alt: "Uma armação de máquina em arco e transparente, com uma manivela no alto e um cilindro embaixo. Uma barra amarela vai de um bloco verde deslizando numa ranhura à esquerda até a haste vermelha do pistão à direita. Uma barra de raio laranja liga o meio da barra amarela a um pino fixo na armação. Uma linha escura mostra o caminho reto do topo da haste do pistão.",
  parts: {
    crank: { name: "Manivela e biela", note: "A manivela gira no alto da armação. A biela a liga ao topo da haste do pistão." },
    bar: { name: "Barra deslizante", note: "Uma ponta desliza pela ranhura, e a outra é presa ao topo da haste do pistão. A barra de raio segura o meio dela." },
    radius: { name: "Barra de raio", note: "Balança em torno de um pino fixo na armação. O comprimento dela é igual à metade da barra deslizante." },
    slide: { name: "Bloco deslizante", note: "Leva a ponta da barra deslizante ao longo da ranhura reta, à esquerda." },
    piston: { name: "Haste do pistão", note: "Desce para dentro do cilindro. Observe o pino vermelho no topo dela: a linha escura é o caminho." }
  },
  controls: { k: { label: "Comprimento da barra de raio", presets: { 96: "Mais curta", 100: "Como no desenho", 104: "Mais longa" } } },
  readouts: { off: "Desvio da reta", y: "Pistão" },
  closed: "Cilindro",
  how: [
    "O bloco deslizante mantém uma ponta da barra amarela numa linha reta, de lado a lado. A barra de raio é presa ao meio da barra amarela. Ela tem exatamente a metade do comprimento da barra amarela, e o pino fixo dela fica na linha da ranhura.",
    "Então o pino fixo, a ponta deslizante e a ponta do pistão ficam todos à mesma distância do pino do meio. Eles ficam num círculo em volta dele. A ranhura passa pelo pino fixo, então a ponta do pistão tem de ficar na linha em pé que passa por esse pino. O caminho não é quase reto, é realmente reto.",
    "Olhe a leitura Desvio da reta. Como no desenho, ela fica em zero. Experimente Mais curta ou Mais longa. Agora o pino vermelho corre para um lado do pino fixo, numa linha que já não é bem reta. A haste do pistão tem de se inclinar para acompanhá-lo. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A armação é desenhada plana e transparente, e a manivela, o cilindro e todos os tamanhos foram inventados para combinar com o desenho. O pino fixo fica um pouco acima do topo do curso, para as peças nunca se empilharem sobre ele. Os outros comprimentos da barra de raio foram acrescentados para comparação.",
  text: "Movimento paralelo para máquinas de ação direta. Nele, a ponta da barra, B, C, é ligada à haste do pistão, e a ponta, B, desliza numa ranhura fixa, D. A barra de raio, F, A, é ligada em F a um pivô fixo, e em A, no meio entre as pontas de B, C."
});
