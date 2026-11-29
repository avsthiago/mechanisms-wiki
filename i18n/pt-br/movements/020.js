M507.tr(20, {
  title: "Três polias, cordas amarradas no peso",
  lede: "Três cordas são amarradas no peso, e todas ajudam a levantá-lo. As polias ficam penduradas numa corrente, então cada corda puxa duas vezes mais forte que a de baixo. Juntas, elas levantam 7 vezes a puxada no guincho.",
  alt: "Três polias penduradas uma abaixo da outra numa viga. Três cordas sobem de um peso plano, cada uma passando por uma polia. A corda de baixo desce até um pequeno guincho no chão.",
  parts: {
    top: { name: "Polia de cima", note: "Fica pendurada na viga e não se mexe. Ela só vira a corda de cima." },
    hanging: { name: "Polias penduradas", note: "Cada uma fica pendurada na corda de cima. Elas descem enquanto o peso sobe, e a de baixo desce três vezes mais rápido." },
    rope: { name: "Cordas", note: "Três cordas, cada uma amarrada no peso. Use o controle para pôr marcas vermelhas numa delas e veja a rapidez com que ela anda." },
    weight: { name: "Peso", note: "As três cordas o levantam ao mesmo tempo." },
    winch: { name: "Guincho", note: "Enrola a corda de baixo. Faz o trabalho de uma mão puxando." }
  },
  controls: { k: { label: "Marcas vermelhas na", options: { "0": "Corda de cima", "1": "Corda do meio", "2": "Corda de baixo" } } },
  readouts: { t: "Corda marcada", r: "Recolhido", l: "Peso subiu" },
  how: [
    "Cada corda é amarrada no peso numa ponta. Ela sobe por cima de uma polia e desce de novo. A corda de baixo vai até o guincho. As outras duas seguram, cada uma, a polia seguinte.",
    "A corda de baixo puxa a polia dela duas vezes, uma de cada lado. Então a corda que segura essa polia puxa duas vezes mais forte. O mesmo acontece de novo uma polia acima. As três cordas puxam 1, 2 e 4 vezes mais forte que o guincho. As três levantam o peso, então ele recebe 7 vezes a puxada do guincho.",
    "Agora observe as polias. Enquanto o peso sobe, as polias penduradas descem, e a de baixo desce três vezes mais rápido. O guincho recolhe 7 vezes mais do que o peso sobe. Marque a corda de cima, depois a de baixo: cada corda descendo pela corrente puxa metade da força, mas anda duas vezes mais rápido."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown deixa a ponta da corda solta; o guincho foi acrescentado para puxá-la. A regra dele para essas figuras dobra a força a cada polia móvel, o que daria 4 aqui. Mas as cordas dele são amarradas no peso, então cada uma também o levanta diretamente. Contando as puxadas no desenho, o resultado é 7, e é isso que o modelo mostra. O peso e os tamanhos foram inventados. Polias de verdade esfregam um pouco, então uma real precisa de uma puxada um pouco maior.",
  text: "São diferentes arranjos de polias. A seguinte regra se aplica a essas polias: num sistema de polias em que cada polia é abraçada por um cordão preso numa ponta a um ponto fixo e na outra ao centro da polia móvel, o efeito do conjunto será igual ao número 2, multiplicado por si mesmo tantas vezes quantas forem as polias móveis do sistema."
});
