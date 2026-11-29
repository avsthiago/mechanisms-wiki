M507.tr(351, {
  title: "Pilão com pinhão de dentes parciais",
  lede: "Uma engrenagem pequena, chamada pinhão, com dentes em só uma parte da borda, levanta uma haste em pé que tem uma fileira de dentes. Quando o último dente solta, a haste cai pelo próprio peso e bate na base. Depois a engrenagem volta e a levanta de novo.",
  alt: "Uma haste em pé com uma fileira de dentes de engrenagem no lado direito, segurada por duas guias, com uma pesada cabeça de seis lados no pé, acima de uma base. À direita, uma engrenagem com dentes em só uma parte da borda engrena com os dentes da haste.",
  parts: {
    gear: { name: "Engrenagem motora", note: "Um pinhão com dentes em só uma parte da borda. Ele gira o tempo todo. Observe a listra vermelha para contar as voltas." },
    rod: { name: "Haste do pilão", note: "A haste em pé com uma fileira de dentes, chamada cremalheira. Ela desliza para cima e para baixo em duas guias. Observe como sobe devagar e cai depressa." },
    head: { name: "Cabeça do pilão", note: "O pé pesado da haste. Ele faz o golpe quando a haste cai." },
    anvil: { name: "Bloco da base", note: "O bloco onde a cabeça cai. Ele não se mexe." }
  },
  controls: { k: { label: "Dentes da engrenagem", options: { 3: "3 dentes", 5: "5 dentes", 7: "7 dentes" } } },
  readouts: { h: "Haste levantada", n: "Golpes" },
  how: [
    "A engrenagem gira de modo regular. Enquanto os dentes dela passam pela haste, eles se encaixam nos dentes da haste e a empurram para cima. A haste sobe na mesma velocidade que a borda da engrenagem.",
    "Então o último dente solta. A parte lisa da borda não consegue segurar a haste, então nada a mantém no alto. Ela cai pelo próprio peso e a cabeça bate na base. Fica ali até o primeiro dente voltar e cair no mesmo vão.",
    "Quanto mais dentes a engrenagem tem, mais alto a haste sobe e mais forte é o golpe. Experimente 3 dentes, depois 7, e veja quanto a haste cai."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As duas guias, a placa de trás, a base e os tamanhos foram inventados. A cabeça é mostrada com seis lados, como no desenho. A haste cai só pelo próprio peso, como no livro, sem mola. A escolha de 3 ou 5 dentes foi acrescentada para comparação.",
  text: "Pilão. Quedas percussivas verticais obtidas de um eixo horizontal giratório. O pinhão dentado mutilado atua sobre a cremalheira para levantar a haste até que os dentes dela deixem a cremalheira e permitam que a haste caia."
});
