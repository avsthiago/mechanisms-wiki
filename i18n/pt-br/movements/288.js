M507.tr(288, {
  title: "Escape de recuo",
  lede: "Um peso tenta girar a roda dentada de um relógio. Uma peça que balança, em forma de âncora, deixa passar só um dente a cada balanço do pêndulo. Cada vez que ela prende um dente, também empurra a roda um pouco para trás, e por isso se chama escape de recuo.",
  alt: "Uma roda grande com dentes pontudos em volta da borda. Acima dela fica uma peça larga e chata em forma de âncora, num pino logo acima da roda. As duas pontas dela se curvam para baixo e cada uma termina numa face inclinada que entra entre os dentes, uma à esquerda e outra à direita. Um pêndulo pende do mesmo pino.",
  parts: {
    wheel: { name: "Roda de escape", note: "Um peso, que não aparece, tenta girá-la sempre no sentido anti-horário. Observe o dente vermelho. Ele dá um passo para a frente, e antes de cada passo é empurrado um pouco para trás." },
    anchor: { name: "Âncora", note: "Balança no pino acima da roda. A face inclinada em cada ponta é uma palheta. As duas palhetas se revezam para prender um dente." },
    pend: { name: "Pêndulo", note: "Preso à âncora e balança junto com ela. O comprimento dele define a rapidez com que a âncora balança." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "240": "Curto", "280": "Médio", "320": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço", rec: "Empurrada para trás" },
  how: [
    "O peso tenta girar a roda no sentido anti-horário. Um dente bate na face inclinada de uma palheta e para. A roda não pode continuar até o pêndulo tirar essa palheta do caminho.",
    "O dente aperta a face inclinada, e esse aperto empurra a palheta para fora. Esse pequeno empurrão a cada balanço é o que mantém o pêndulo andando. Quando a palheta se afasta, o dente escapa e a outra palheta entra para prender um dente do lado oposto. Mas o pêndulo não para de uma vez. Ele leva a palheta um pouco mais fundo, e a face inclinada empurra o dente para trás. Esse passo para trás é o recuo. Observe o dente vermelho e o número de Empurrada para trás.",
    "O pêndulo marca o ritmo. Um pêndulo longo balança mais devagar, então as batidas ficam mais espaçadas. Experimente Curto e depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra o alto da roda e a âncora. O resto da roda, o pêndulo, a placa de trás e os tamanhos foram inventados. Brown diz que não é preciso explicar a forma das faces das palhetas, então aqui elas são rampas retas e simples. O pêndulo pende na frente para poder ser visto. O peso que gira a roda foi deixado de fora, e a puxada dele é considerada constante. Os dentes deslizam nas palhetas sem atrito, e só o pêndulo e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "O primeiro é o que se chama escape de recuo, e o segundo, escape de repouso ou de batida morta, para relógios. As mesmas letras de referência indicam partes iguais nos dois. A âncora, H, L, K, é levada, pela oscilação do pêndulo, a vibrar sobre o eixo, a. Entre as duas extremidades, ou palhetas, H, K, fica a roda de escape, A, cujos dentes vêm alternadamente contra a superfície de fora da palheta, K, e a superfície de dentro da palheta, H. No 289, essas superfícies são cortadas numa curva concêntrica ao eixo, a; por isso, enquanto um dos dentes está contra a palheta, a roda fica em perfeito repouso. Daí o nome repouso ou batida morta. No 288, as superfícies têm uma forma diferente, que não é necessário explicar, pois se compreende que qualquer forma não concêntrica ao eixo, a, deve produzir um ligeiro recuo da roda durante o escape do dente, e daí o termo escape de recuo. Quando as palhetas largam os dentes, a cada oscilação do pêndulo, as pontas dos dentes deslizam ao longo das superfícies, c, e, e d, b, e dão impulso suficiente ao pêndulo."
});
