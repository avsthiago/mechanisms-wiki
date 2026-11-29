M507.tr(19, {
  title: "Polias em cima e no peso",
  lede: "Três cordas passam, cada uma, por baixo de uma polia pequena no peso, então cada corda o levanta duas vezes. As polias de cima ficam penduradas numa corrente, e cada corda puxa três vezes mais forte que a de baixo. Juntas, elas levantam 26 vezes a puxada no guincho.",
  alt: "Três polias que diminuem de tamanho penduradas uma abaixo da outra numa viga. Embaixo delas, um peso plano carrega três polias pequenas. Cada corda vai da armação de uma polia, desce por baixo de uma polia pequena, sobe por cima da polia de cima e desce de novo. A corda de baixo vai até um pequeno guincho.",
  parts: {
    top: { name: "Polia de cima", note: "Fica pendurada na viga e não se mexe. A corda de cima é amarrada na armação dela." },
    hanging: { name: "Polias penduradas", note: "Cada uma fica pendurada na corda de cima. Elas descem enquanto o peso sobe, e a de baixo desce quatro vezes mais rápido." },
    small: { name: "Polias no peso", note: "Três polias pequenas presas ao peso. Cada corda passa por baixo de uma, então cada corda levanta o peso duas vezes." },
    rope: { name: "Cordas", note: "Três cordas, cada uma amarrada na armação de uma polia de cima. Use o controle para pôr marcas vermelhas numa delas e veja a rapidez com que ela anda." },
    weight: { name: "Peso", note: "As três cordas o levantam, cada uma duas vezes." },
    winch: { name: "Guincho", note: "Enrola a corda de baixo. Faz o trabalho de uma mão puxando." }
  },
  controls: { k: { label: "Marcas vermelhas na", options: { "0": "Corda de cima", "1": "Corda do meio", "2": "Corda de baixo" } } },
  readouts: { t: "Corda marcada", r: "Recolhido", l: "Peso subiu" },
  how: [
    "Cada corda é amarrada na armação de uma polia de cima. Ela desce por baixo de uma polia pequena no peso, sobe por cima da polia de cima e desce de novo. A corda de baixo vai até o guincho. As outras duas seguram, cada uma, a polia seguinte.",
    "A corda de baixo puxa a polia dela três vezes: uma de cada lado da roda e uma onde está amarrada. Então a corda que segura essa polia puxa 3 vezes mais forte que o guincho. Uma polia acima, a mesma coisa dá 9 vezes. Cada corda levanta o peso duas vezes, então o peso recebe 2 + 6 + 18 = 26 vezes a puxada do guincho.",
    "O preço é muita corda. O guincho recolhe 26 vezes mais do que o peso sobe, então o peso quase não se mexe. A polia de baixo desce correndo quatro vezes mais rápido que a do meio. Marque a corda de cima, depois a de baixo: cada corda descendo pela corrente puxa um terço da força, mas anda três vezes mais rápido."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown deixa a ponta da corda solta; o guincho foi acrescentado para puxá-la. A regra dele para essas figuras dobra a força a cada polia móvel. Isso não combina com este desenho, porque as polias pequenas no peso fazem cada corda levantá-lo duas vezes. Contando as puxadas no desenho, o resultado é 26, e é isso que o modelo mostra. O peso e os tamanhos foram inventados. Polias de verdade esfregam um pouco, então uma real precisa de uma puxada um pouco maior.",
  text: "São diferentes arranjos de polias. A seguinte regra se aplica a essas polias: num sistema de polias em que cada polia é abraçada por um cordão preso numa ponta a um ponto fixo e na outra ao centro da polia móvel, o efeito do conjunto será igual ao número 2, multiplicado por si mesmo tantas vezes quantas forem as polias móveis do sistema."
});
