M507.tr(402, {
  title: "Escape de dois balanços de Guernsey",
  lede: "Um relógio mede o tempo com um balanço que oscila de um lado para o outro. Uma pancada súbita pode acelerar ou frear o balanço. Este relógio tem dois balanços que oscilam sempre em sentidos opostos, então uma pancada que ajuda um atrapalha o outro na mesma medida.",
  alt: "Uma roda pequena com dentes de serra, embaixo à direita. Ao lado dela, uma peça com duas pontas em gancho balança num pino. Uma alavanca presa a essa peça sobe para a esquerda e termina numa barra curva com dentes finos de engrenagem nas duas bordas. Dois anéis grandes se sobrepõem atrás da barra. Cada um tem uma engrenagem pequena no eixo. Uma engrenagem pequena engrena com a borda de dentro da barra e a outra com a borda de fora.",
  parts: {
    wheel: { name: "Roda de escape", note: "A mola principal do relógio, que não aparece, tenta sempre girá-la no sentido horário. Observe o ponto vermelho para vê-la avançar meio dente a cada batida." },
    anchor: { name: "Âncora e alavanca", note: "Uma peça só, que balança num pino. As duas pontas em gancho, chamadas palhetas, se revezam para prender um dente. A alavanca comprida termina numa barra curva com dentes de engrenagem na borda de dentro de uma metade e na borda de fora da outra." },
    bal1: { name: "Balanço de cima", note: "Uma roda que oscila para um lado e depois para o outro. A engrenagem pequena no eixo dela engrena com os dentes de dentro da barra curva, então gira para o mesmo lado que a alavanca. Observe o ponto vermelho dele." },
    bal2: { name: "Balanço de baixo", note: "Igual ao balanço de cima, mas a engrenagem pequena dele engrena com os dentes de fora da barra curva. Por isso ele sempre gira para o lado oposto. Observe o ponto vermelho dele." },
    spring: { name: "Molas dos balanços", note: "Duas tiras em espiral, uma para cada balanço. A ponta de fora é presa à armação e a de dentro ao balanço. Elas sempre puxam os balanços de volta para o meio." }
  },
  controls: { spring: { label: "Molas dos balanços", options: { s: "Moles", m: "Médias", h: "Duras" } } },
  readouts: { beat: "Batidas", up: "Oscilação do balanço" },
  how: [
    "A roda de escape está sempre tentando girar. Uma palheta da âncora fica no caminho de um dente e o segura. Quando a âncora balança, essa palheta se levanta e sai do caminho. O dente escorrega pela ponta inclinada e dá um pequeno empurrão na âncora. Depois a outra palheta prende o dente seguinte.",
    "A alavanca é presa à âncora, então também balança. A barra curva na ponta dela é um pedaço de engrenagem com dentes nas duas bordas. O balanço de cima tem a engrenagem pequena dentro da curva e o de baixo tem a dele fora da curva. Quando a barra balança, uma engrenagem pequena gira no sentido horário e a outra no anti-horário.",
    "Agora pense numa pancada que torce o relógio inteiro. Ela tenta girar os dois balanços para o mesmo lado. Mas os dentes das engrenagens só deixam os dois girarem em sentidos opostos, então os dois empurrões se anulam e o relógio mantém o ritmo. As molas definem esse ritmo. Experimente Moles, depois Duras, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As molas em espiral, a placa de trás, o número de dentes e os tamanhos foram inventados. O desenho não mostra a forma das palhetas, então elas são do tipo comum, com uma face redonda que prende e uma ponta inclinada. A mola principal foi deixada de fora e o empurrão dela na roda é considerado constante. A alavanca, os dentes das engrenagens e os dois balanços são tratados como um corpo só, que oscila junto. As peças deslizam umas nas outras sem atrito, e só esse corpo e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Escape para relógios, patenteado por G. O. Guernsey. Neste escape são empregados dois balanços, movidos pela mesma força motriz, mas oscilando em sentidos opostos, com o fim de anular o efeito de qualquer sacudida súbita sobre um relógio ou cronômetro. A sacudida que aceleraria o movimento de um balanço retardaria o movimento do outro. A âncora, A, é presa à alavanca, B, que tem na ponta um segmento dentado interno e externo, cada um dos quais engrena com o pinhão de um dos balanços."
});
