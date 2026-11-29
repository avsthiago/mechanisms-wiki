M507.tr(253, {
  title: "Ganchos de segurança centrífugos",
  lede: "Uma trava de segurança para o tambor que enrola a corda de uma mina. Se o tambor girar rápido demais, ganchos saem dele para fora e prendem em pinos fixos. O tambor para antes que a carga despenque pelo poço.",
  alt: "Uma placa redonda grande com três pinos redondos. Na frente dela gira um tambor que leva um disco menor com três ganchos compridos em pinos. Uma corda passa pelo tambor e pende dos dois lados.",
  parts: {
    drum: { name: "Tambor e disco", note: "A corda é enrolada no tambor. O disco atrás dele gira junto com o tambor e leva os ganchos." },
    hooks: { name: "Ganchos", note: "Três ganchos em pinos perto do meio do disco. Molas os mantêm dobrados para dentro. Observe-os abrir para fora quando o tambor gira rápido demais." },
    springs: { name: "Molas", note: "Cada mola puxa seu gancho para dentro, contra um pequeno batente. Um tambor mais rápido lança o gancho para fora com mais força, e acima de certa velocidade a mola perde." },
    frame: { name: "Armação e pinos", note: "Uma placa fixada na lateral do poço da mina, com três pinos fortes. Um gancho que sai para fora prende em um deles." },
    rope: { name: "Corda", note: "Passa pelo tambor e desce pelo poço. As marcas vermelhas mostram para onde ela corre." }
  },
  controls: { run: { label: "Tambor", options: { safe: "Velocidade normal", fast: "Disparado" } } },
  readouts: { w: "Tambor", h: "Ganchos" },
  how: [
    "O tambor enrola a corda que desce uma gaiola ou uma carga de minério. Na velocidade normal, os ganchos ficam dobrados contra o disco. As pontas passam por dentro dos pinos, então nada se toca.",
    "Cada gancho é puxado para dentro por uma mola. Conforme o tambor gira, o gancho também é lançado para fora, como uma pedra girada num barbante. Essa força para fora cresce depressa: com o dobro da velocidade, ela fica quatro vezes maior. Acima de certa velocidade, ela vence a mola e o gancho abre.",
    "Um gancho aberto alcança além dos pinos. O próximo pino que ele encontra cai na curva do gancho, e o tambor para na hora. Experimente a velocidade normal, depois disparado, e observe qual gancho prende."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra os ganchos abertos; a posição dobrada, as molas e os pequenos batentes foram acrescentados para mostrar como eles ficam presos para dentro na velocidade normal. As pontas da corda, os tamanhos e as velocidades foram inventados. Brown também diz que o tambor deveria ter uma mola própria para amortecer o solavanco quando para; isso foi deixado de fora, então aqui ele para de uma vez.",
  values: { "caught": "preso", "freeing": "soltando", "held in": "recolhidos", "folding in": "recolhendo", "flying out": "saindo para fora" },
  text: "Ganchos de segurança centrífugos, para evitar acidentes caso se quebre a máquina que sobe e desce operários, minérios etc. nas minas. A é uma armação fixada na lateral do poço da mina, com pinos fixos D presos a ela. O tambor em que a corda é enrolada tem um flange B, ao qual os ganchos de segurança estão presos. Se o tambor adquire um movimento perigosamente rápido, os ganchos saem para fora por força centrífuga, e um deles, ou outro, ou todos prendem nos pinos D, detendo o tambor e a descida de tudo que estiver preso à corda. O tambor deveria ter, além disso, uma mola aplicada a ele; caso contrário, o solavanco da parada súbita da corda poderia produzir efeitos piores do que seu movimento rápido."
});
