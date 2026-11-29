M507.tr(14, {
  title: "Talha de polias",
  lede: "Uma corda vai e volta entre dois conjuntos de polias. Com ela você levanta um peso grande puxando pouco. Em troca, precisa puxar muito mais corda.",
  alt: "Dois cadernais de polias, um pendurado numa viga e outro segurando um peso, ligados por uma corda que vai e volta entre eles e desce até um pequeno guincho no chão.",
  parts: {
    upper: { name: "Cadernal de cima", note: "Fica pendurado na viga e não se mexe." },
    lower: { name: "Cadernal de baixo", note: "Segura o peso e sobe junto com ele." },
    sheaves: { name: "Polias", note: "Rodas por onde a corda passa. As mais perto do guincho giram mais rápido." },
    rope: { name: "Corda", note: "Uma corda comprida só. Uma ponta é amarrada no cadernal de cima e o guincho puxa a outra. Observe a marca vermelha para ver quanto ela anda." },
    weight: { name: "Peso", note: "100 kg, divididos entre todas as cordas que seguram o cadernal de baixo." },
    winch: { name: "Guincho", note: "Enrola a corda. Faz o trabalho de uma pessoa puxando." }
  },
  controls: { n: { label: "Polias em cada cadernal" } },
  readouts: { f: "Força necessária", r: "Corda puxada", l: "Peso levantado" },
  how: [
    "Conte as cordas entre os dois cadernais. Cada polia do cadernal de baixo tem uma corda subindo de cada lado. Então 4 polias dão 8 cordas, e as 8 seguram o peso juntas.",
    "Na verdade é uma corda comprida só, então cada parte dela puxa com a mesma força. Com 8 partes dividindo 100 kg, cada parte segura 12,5 kg. O guincho só precisa segurar uma parte. Essa é a regra de Brown: divida o peso pelo dobro do número de polias de baixo.",
    "Mas tem um preço. Para levantar o peso 1 cm, as 8 partes precisam ficar 1 cm mais curtas, então é preciso puxar 8 cm de corda. Menos força, mais corda. Experimente 1 polia, depois 4, e compare."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a ponta da corda solta; o guincho foi acrescentado para ela ter para onde ir. Polias de verdade têm atrito e corda de verdade é pesada, então uma talha real precisa de um pouco mais de força do que aparece aqui.",
  values: { " kg of 100": " kg de 100" },
  text: "Talha de polias. A força obtida com este dispositivo é calculada assim: divida o peso pelo dobro do número de polias do cadernal de baixo; o quociente é a força necessária para equilibrar o peso."
});
