M507.tr(55, {
  title: "Duas velocidades com um só pinhão",
  lede: "Uma engrenagem pequena gira duas engrenagens maiores que têm o mesmo centro. Uma gira para um lado, a outra para o outro, cada uma com a sua velocidade. Assim, um só movimento dá duas velocidades ao mesmo tempo.",
  alt: "Um anel grande com dentes na borda de dentro. No centro dele fica uma engrenagem comum, no mesmo eixo. Uma engrenagem pequena com uma manivela fica entre elas, à esquerda, com os dentes encaixados nas duas. Uma faixa escura marca a engrenagem do centro e uma faixa vermelha marca o anel.",
  parts: {
    drive: { name: "Pinhão", note: "A engrenagem pequena que move, girada pela manivela. Ela fica num lugar só e toca as duas outras engrenagens ao mesmo tempo." },
    driven: { name: "Engrenagem de dentro", note: "Uma engrenagem comum no meio, empurrada pelo lado de fora do pinhão. Observe a faixa escura. Ela gira para o lado oposto ao do pinhão." },
    ring: { name: "Anel", note: "Um anel grande com os dentes por dentro, empurrado pelo outro lado do pinhão. Observe a faixa vermelha. Ela gira para o mesmo lado do pinhão, mas devagar." },
    crank: { name: "Manivela", note: "O cabo que gira o pinhão. Numa máquina de verdade, um motor faria isso." }
  },
  controls: { size: { label: "Engrenagem de dentro", options: { small: "Pequena", mid: "Média", big: "Grande" } } },
  readouts: { in: "Pinhão", a: "Engrenagem de dentro", c: "Anel" },
  how: [
    "Gire a manivela e a engrenagem pequena, chamada de pinhão, gira. Os dentes dela alcançam a engrenagem de dentro de um lado e o anel do outro. As duas começam a girar, mas em sentidos opostos. Um sinal de menos no mostrador quer dizer o outro sentido.",
    "A engrenagem de dentro toca o lado de fora do pinhão, então gira contra ele, como duas engrenagens lado a lado. O anel envolve o pinhão, então é levado para o mesmo lado. O anel tem muito mais dentes que a engrenagem de dentro, então gira bem mais devagar.",
    "Experimente Pequena, depois Média, depois Grande. O anel fica igual e gira quase na mesma velocidade. A engrenagem de dentro fica bem mais lenta quando cresce. Observe as duas faixas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só as três engrenagens. A manivela, a placa, o suporte que segura o pinhão, os raios do anel e o eixo oco dele, os tamanhos e o número de dentes foram inventados. A escolha do tamanho da engrenagem de dentro foi acrescentada para mostrar como ela define as velocidades.",
  values: {},
  text: "Velocidades diferentes dadas a duas engrenagens, A e C, no mesmo eixo, pelo pinhão D."
});
