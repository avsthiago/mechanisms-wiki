M507.tr(21, {
  title: "Duas polias, cordas amarradas no peso",
  lede: "Duas cordas são amarradas no peso, e as duas ajudam a levantá-lo. A polia de baixo fica pendurada na corda de cima, então essa corda puxa duas vezes mais forte que o guincho. Juntas, elas levantam 3 vezes a puxada no guincho.",
  alt: "Duas polias penduradas uma abaixo da outra numa viga. Duas cordas sobem de um peso plano, cada uma passando por uma polia. A corda de baixo desce até um pequeno guincho no chão.",
  parts: {
    top: { name: "Polia de cima", note: "Fica pendurada na viga e não se mexe. Ela só vira a corda de cima." },
    hanging: { name: "Polia pendurada", note: "Fica pendurada na corda de cima. Ela desce enquanto o peso sobe, na mesma velocidade." },
    rope: { name: "Cordas", note: "Duas cordas, cada uma amarrada no peso. Use o controle para pôr marcas vermelhas numa delas e veja a rapidez com que ela anda." },
    weight: { name: "Peso", note: "As duas cordas o levantam ao mesmo tempo." },
    winch: { name: "Guincho", note: "Enrola a corda de baixo. Faz o trabalho de uma mão puxando." }
  },
  controls: { k: { label: "Marcas vermelhas na", options: { "0": "Corda de cima", "1": "Corda de baixo" } } },
  readouts: { t: "Corda marcada", r: "Recolhido", l: "Peso subiu" },
  how: [
    "Cada corda é amarrada no peso numa ponta. Ela sobe por cima de uma polia e desce de novo. A corda de baixo vai até o guincho. A corda de cima segura a polia pendurada.",
    "A corda de baixo puxa a polia dela duas vezes, uma de cada lado. Então a corda de cima, que segura essa polia, puxa duas vezes mais forte que o guincho. As duas cordas levantam o peso: uma parte vem da corda de baixo e duas da de cima. Isso dá 3 vezes a puxada do guincho.",
    "Agora observe a polia pendurada. Enquanto o peso sobe, a polia desce ao encontro dele, na mesma velocidade. O guincho recolhe 3 vezes mais do que o peso sobe. Marque a corda de cima, depois a de baixo: a corda de baixo puxa metade da força, mas anda duas vezes mais rápido."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown deixa a ponta da corda solta; o guincho foi acrescentado para puxá-la. A regra dele para essas figuras dobra a força a cada polia móvel, o que daria 2 aqui. Mas as cordas dele são amarradas no peso, então cada uma também o levanta diretamente. Contando as puxadas no desenho, o resultado é 3, e é isso que o modelo mostra. O peso e os tamanhos foram inventados. Polias de verdade esfregam um pouco, então uma real precisa de uma puxada um pouco maior.",
  text: "São diferentes arranjos de polias. A seguinte regra se aplica a essas polias: num sistema de polias em que cada polia é abraçada por um cordão preso numa ponta a um ponto fixo e na outra ao centro da polia móvel, o efeito do conjunto será igual ao número 2, multiplicado por si mesmo tantas vezes quantas forem as polias móveis do sistema."
});
