M507.tr(329, {
  title: "Guia de engrenagens para haste de pistão",
  lede: "Uma engrenagem pequena rola por dentro de um anel fixo com dentes, de tamanho duas vezes maior. Um ponto da borda da engrenagem pequena sobe e desce em linha reta, sem nenhum balanço para o lado. A haste do pistão é presa a esse ponto, então não precisa de outra guia.",
  alt: "Um volante grande com quatro raios e, na frente dele, um anel fixo com dentes por dentro, preso em duas pernas inclinadas. Uma rodinha dentada com metade da largura rola dentro do anel, levada num pino por uma placa no eixo principal. Uma haste de pistão em pé é presa à borda da engrenagem pequena e desce para dentro de um cilindro.",
  parts: {
    crank: { name: "Eixo, placa e volante", note: "O eixo principal gira o volante e uma placa redonda. Um pino na placa leva a engrenagem pequena em círculo." },
    wheel: { name: "Engrenagem pequena", note: "Uma engrenagem com metade da largura do anel. Ela gira no pino da placa e rola por dentro do anel." },
    ring: { name: "Anel fixo", note: "Um anel com dentes por dentro, mantido parado pelas duas pernas. A engrenagem pequena rola por ele." },
    rod: { name: "Haste do pistão", note: "Presa à borda da engrenagem pequena. Desce para dentro do cilindro, onde o vapor empurra o pistão." },
    dot: { name: "Ponto vermelho", note: "Um ponto na engrenagem pequena. Observe a linha que ele traça. Use o controle para movê-lo." }
  },
  controls: { k: { label: "Ponto vermelho", options: { "1": "Na borda", "0.5": "A meio caminho", "0": "No centro" } } },
  readouts: { p: "Pistão", s: "Ponto para o lado" },
  closed: "Cilindro",
  how: [
    "A placa no eixo leva a engrenagem pequena em círculo. Os dentes dela rolam nos dentes do anel fixo. Enquanto ela é levada para um lado, o rolar a faz girar para o outro lado, com a mesma velocidade.",
    "O anel tem exatamente o dobro da largura da engrenagem pequena. Por isso, um ponto da borda da engrenagem pequena não anda em laço. Ele desliza para cima e para baixo numa linha reta pelo meio do anel. A haste do pistão é presa a esse ponto, então sobe e desce em linha reta. Nada a empurra para o lado, então ela não precisa de corrediça.",
    "Experimente o ponto vermelho na borda, depois a meio caminho, depois no centro. Só um ponto da borda traça uma linha reta. Os outros traçam um oval ou um círculo. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O cilindro, a tampa dele, a base, o mancal atrás do volante, o braço que leva o pino da engrenagem pequena, o número de dentes e todas as medidas foram inventados. O cilindro é desenhado transparente para que o pistão apareça. O ponto vermelho e a linha dele foram acrescentados para mostrar o caminho.",
  text: "Uma guia de haste de pistão. A haste do pistão, A, é ligada a um pino preso a uma roda dentada, B, que gira num pino de manivela, levado por uma placa, C, fixa no eixo. A roda, B, gira em torno de uma engrenagem interna estacionária, D, de diâmetro duplo ao de B, e assim se dá movimento ao pino de manivela, e a haste do pistão é mantida em pé."
});
