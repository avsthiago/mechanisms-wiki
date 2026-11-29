M507.tr(53, {
  title: "Engrenagem de inversão com embreagem dupla",
  lede: "Um eixo sempre gira para o mesmo lado. Uma embreagem deslizante deixa esse eixo mover um segundo eixo para a frente, para trás ou nada.",
  alt: "Uma engrenagem cônica num eixo vertical engrena com duas engrenagens cônicas, frente a frente, num eixo horizontal. Uma luva de embreagem entre elas desliza para a esquerda ou para a direita, movida por uma alavanca dobrada num canto, chamada de alavanca angular.",
  parts: {
    drive: { name: "Engrenagem motora", note: "No eixo motor, que fica em pé. Ela sempre gira para o mesmo lado." },
    loose: { name: "Engrenagens soltas", note: "Duas engrenagens que ficam frente a frente e giram em sentidos opostos. Elas não estão presas ao eixo em que ficam." },
    clutch: { name: "Embreagem dupla", note: "Uma luva com dentes nas duas pontas. Ela pode deslizar ao longo do eixo, mas sempre gira com ele." },
    out: { name: "Eixo movido", note: "O eixo que é movido. Observe o disco na ponta dele para ver para que lado ele gira." },
    lever: { name: "Alavanca de troca", note: "Empurra a embreagem para a esquerda ou para a direita." }
  },
  controls: { clutch: { label: "Posição da embreagem", options: { left: "Engrenagem da esquerda", mid: "Ponto morto", right: "Engrenagem da direita" } } },
  readouts: { in: "Eixo motor", out: "Eixo movido", st: "Embreagem" },
  how: [
    "A engrenagem motora toca as duas engrenagens laterais ao mesmo tempo, uma à esquerda e outra à direita. Isso as faz girar em sentidos opostos. Mas elas estão soltas no eixo, então o eixo em si ainda não gira.",
    "A embreagem é a única peça travada ao eixo. Deslize-a para a esquerda e os dentes dela agarram a engrenagem da esquerda, então o eixo gira com essa engrenagem. Deslize-a para a direita e ela agarra a outra, então o eixo gira para o outro lado. No meio ela não agarra nenhuma, e o eixo vai parando.",
    "Observe com atenção quando você muda de lado. A embreagem espera até os vãos se alinharem com os dentes dela, e então cai dentro."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenhou dentes de embreagem inclinados; aqui foram usados dentes quadrados, para os dois lados agarrarem do mesmo jeito. O número de dentes das engrenagens, os tamanhos e o suporte da alavanca foram inventados.",
  values: { "Left gear": "Engrenagem da esquerda", "Right gear": "Engrenagem da direita", "Neutral": "Ponto morto", "Engaging": "Engatando", "Waiting": "Esperando" },
  text: "O eixo vertical é feito para mover o horizontal em qualquer sentido, como se desejar, por meio da embreagem dupla e das engrenagens cônicas. As engrenagens do eixo horizontal são soltas e são movidas em sentidos opostos pela terceira engrenagem; a embreagem dupla desliza numa chaveta fixada no eixo horizontal, que é feito girar para a direita ou para a esquerda, conforme o lado em que está engatada."
});
