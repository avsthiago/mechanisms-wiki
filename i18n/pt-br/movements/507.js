M507.tr(507, {
  title: "Trem epicicloidal para movimento muito lento",
  lede: "Sete engrenagens são dispostas de modo que dois movimentos quase iguais se cancelam. O que sobra é minúsculo. O braço de cima precisa dar 25.000 voltas para a engrenagem grande do lado girar uma só vez.",
  alt: "Um eixo fixo na vertical sobre uma base. Dois tubos giram nele, um dentro do outro, cada um com uma engrenagem cônica pequena embaixo e uma engrenagem chata grande no alto. Uma engrenagem cônica grande num suporte, à direita, engrena com as duas engrenagens cônicas pequenas. No alto, um braço vai para a esquerda e leva mais duas engrenagens chatas, unidas, que engrenam com as dos tubos.",
  parts: {
    arm: { name: "Braço", note: "Gira livre no alto do eixo fixo e leva o par de engrenagens em volta. A velocidade dele é definida pelo controle de velocidade." },
    pair: { name: "Engrenagens do braço", note: "Duas engrenagens unidas num pino na ponta do braço. Cada uma engrena com uma das duas engrenagens dos tubos." },
    long: { name: "Tubo comprido", note: "Gira no eixo fixo. Tem a engrenagem de cima na ponta de cima e a engrenagem cônica pequena mais baixa no pé. O pino escuro na engrenagem mostra que ela anda devagar." },
    short: { name: "Tubo curto", note: "Gira no tubo comprido. Tem a segunda engrenagem e a engrenagem cônica pequena de cima. Anda devagar no sentido oposto ao do tubo comprido." },
    big: { name: "Engrenagem grande", note: "Uma engrenagem cônica num suporte. Engrena com as duas engrenagens cônicas pequenas, então os dois tubos só podem girar em sentidos opostos. Observe o pino vermelho perto da borda dela." }
  },
  controls: { fast: { label: "Tempo", options: { "1": "Velocidade real", "200": "200 vezes mais rápido" } } },
  readouts: { a: "Braço", e: "Engrenagem de cima", c: "Engrenagem grande" },
  speed: { label: "Velocidade do braço" },
  how: [
    "O braço gira e o par de engrenagens dele rola em volta das duas engrenagens de baixo. Essas duas quase não parecem se mover. A engrenagem grande do lado engrena com os dois tubos, um acima do centro dela e outro abaixo, então os tubos só podem girar em sentidos opostos e na mesma velocidade.",
    "As duas engrenagens do braço são unidas, então precisam girar juntas. O par de cima tem 61 e 49 dentes e o par de baixo, 51 e 41. Essas duas razões são quase iguais, mas não exatamente. Para satisfazer as duas, os tubos precisam andar uma volta a cada 2.500 voltas do braço. A engrenagem grande tem dez vezes mais dentes que as engrenagens cônicas pequenas, então gira dez vezes mais devagar ainda.",
    "Na velocidade real você não vai ver a engrenagem grande se mover. Escolha 200 vezes mais rápido. O braço vira um borrão, os dois pinos das engrenagens se afastam em sentidos opostos e o pino vermelho da engrenagem grande só anda devagar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, com os números de dentes que ele dá. Com esses números, os dois pares de engrenagens não ficariam à mesma distância um do outro, então o par de baixo tem dentes um pouco maiores. A base, o suporte, as arruelas e os pinos foram inventados. A opção rápida só acelera o tempo; as engrenagens são as mesmas.",
  values: {},
  text: "Outra forma de trem epicicloidal, feita para produzir um movimento muito lento. m é um eixo fixo no qual está ajustada solta uma luva comprida, em cuja extremidade inferior está fixada uma roda, D, e na superior uma roda, E. Nesta luva comprida está ajustada uma mais curta que leva em suas extremidades as rodas, A e H. Uma roda, C, engrena tanto com D quanto com A, e um braço que leva o trem, m, n, que gira livremente sobre o eixo, m, p, leva num pino em n as rodas unidas, F e G. Se A tiver 10 dentes, C 100, D 10, E 61, F, 49, G 41 e H 51, haverá 25.000 revoluções do braço que leva o trem, m, n, para uma da roda, C."
});
