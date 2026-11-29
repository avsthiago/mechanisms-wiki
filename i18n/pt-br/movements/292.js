M507.tr(292, {
  title: "Escape de pinos",
  lede: "Este escape foi feito para relógios grandes, como o de uma torre. Pequenos pinos saem das duas faces de uma roda. Duas palhetas numa armação que balança, uma na frente da roda e outra atrás, deixam os pinos passarem um de cada vez.",
  alt: "Uma roda grande com um anel de pequenos pinos na borda, nas duas faces. Um pino bem acima da roda leva dois braços compridos que descem até a borda direita da roda. Cada braço termina num bloco curto e curvo, um na frente da borda e outro atrás. Um pêndulo pende do mesmo pino.",
  parts: {
    wheel: { name: "Roda de pinos", note: "Um peso, que não aparece, tenta girá-la sempre no sentido horário. Ela tem o mesmo anel de pinos na frente e atrás. Observe o pino vermelho para vê-la avançar." },
    arms: { name: "Braços das palhetas", note: "Dois braços presos um ao outro que balançam no pino do alto. O bloco na ponta de cada braço é uma palheta. Uma trabalha nos pinos da frente e a outra nos de trás." },
    pend: { name: "Pêndulo", note: "Preso aos braços das palhetas e balança com eles. O comprimento dele define a rapidez com que eles balançam." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "220": "Curto", "280": "Médio", "340": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A roda está sempre tentando girar. Um pino bate na face curva de uma palheta e fica ali, então a roda não pode se mover.",
    "As palhetas balançam com o pêndulo. Cada face curva é parte de um círculo traçado em volta do pino do alto. Assim a palheta pode deslizar por baixo de um pino parado sem empurrar a roda para trás e sem deixá-la avançar. Quando a ponta da face sai de debaixo do pino, o pino desce pela ponta inclinada e empurra a palheta para o lado. Esse empurrão mantém o pêndulo balançando. A roda avança um pouco, até um pino da outra face pousar na outra palheta.",
    "O pêndulo marca o ritmo. Um pêndulo longo balança mais devagar, então as batidas ficam mais espaçadas e a roda gira mais devagar. Experimente Curto e depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra parte da roda e as duas palhetas. O resto da roda, o pêndulo, a placa de trás e os tamanhos foram inventados. Os pinos aqui são meio redondos. O pêndulo pende na frente para poder ser visto. O peso que gira a roda foi deixado de fora, e a puxada dele é considerada constante. Os pinos deslizam nas palhetas sem atrito, e só o pêndulo e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Escape de pinos, usado em relógios grandes. Uma palheta, B, trabalha na frente da roda e a outra atrás. Os pinos estão dispostos do mesmo modo, e repousam alternadamente na palheta da frente ou na de trás. Como a curva das palhetas é um arco descrito a partir de F, este é um escape de repouso ou de batida morta."
});
