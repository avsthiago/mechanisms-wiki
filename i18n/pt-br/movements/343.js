M507.tr(343, {
  title: "Movimento paralelo para máquina vertical",
  lede: "Nesta máquina vertical, a manivela fica no alto da armação, bem acima do cilindro. O topo da haste do pistão é segurado por uma pequena peça oscilante com duas hastes de raio, uma para cada lado da armação. Elas mantêm a haste do pistão subindo e descendo quase reta.",
  alt: "Uma armação alta e transparente com duas colunas e uma plataforma no alto. Uma manivela na plataforma move uma biela comprida que desce até uma pequena peça oscilante amarela. Duas hastes de raio laranja ligam as pontas da peça oscilante a suportes nas colunas esquerda e direita. Uma haste vermelha de pistão pende do meio da peça oscilante para dentro de um cilindro, e um grande volante gira atrás da armação. Uma linha escura mostra o caminho do topo da haste do pistão.",
  parts: {
    crank: { name: "Manivela e biela", note: "A manivela e o volante giram no alto da armação. A biela liga a manivela ao meio da peça oscilante." },
    link: { name: "Peça oscilante", note: "Uma barra curta no topo da haste do pistão. Ela se inclina de um lado para o outro quando o pistão sobe e desce." },
    radius: { name: "Hastes de raio", note: "Duas hastes do mesmo comprimento, uma de cada coluna. Uma segura o topo da peça oscilante, a outra segura a parte de baixo." },
    piston: { name: "Haste do pistão", note: "Pende do meio da peça oscilante para dentro do cilindro. Observe o pino vermelho no topo dela: a linha escura é o caminho." }
  },
  controls: { rc: { label: "Curso", presets: { 12: "Curto", 22: "Como no desenho", 28: "Longo" } } },
  readouts: { off: "Para o lado", y: "Pistão" },
  closed: "Cilindro",
  how: [
    "A haste de raio da esquerda segura o topo da peça oscilante. A da direita segura a parte de baixo. Cada haste balança numa curva, então a ponta dela anda em direção à própria coluna no alto e no fim do curso.",
    "Uma ponta da peça oscilante é puxada para a esquerda e a outra para a direita, na mesma medida. O meio fica onde está, de lado. É ali que a haste do pistão pende, então ela sobe e desce quase reta. A peça só se inclina.",
    "A linha é só quase reta, e menos ainda quanto mais as hastes balançam. Olhe a leitura Para o lado. Experimente Curto, depois Longo, e observe o caminho escuro. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A manivela é desenhada mais curta que na figura de Brown, porque as hastes de raio não conseguiriam acompanhar um curso tão longo. As duas hastes de raio têm o mesmo comprimento; os suportes, o chão, o cilindro e todos os tamanhos foram inventados, e o volante fica atrás da armação. Os outros cursos foram acrescentados para comparação.",
  text: "Movimento paralelo para máquina vertical. A, A, são hastes de raio ligadas numa ponta à armação e na outra a uma peça oscilante no topo da haste do pistão."
});
