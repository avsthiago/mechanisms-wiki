M507.tr(299, {
  title: "Escape de relógio de parede antigo",
  lede: "Uma roda com grandes dentes de serra na borda é puxada por um peso. Dois braços numa haste que oscila prendem os dentes dela um de cada vez, então ela anda um passo de cada vez. Um pêndulo na haste marca o ritmo. Os relógios antigos marcavam o tempo assim.",
  alt: "Uma faixa larga, em pé, como uma coroa, com alguns dentes de serra grandes cortados na borda de cima. Logo acima dela, uma haste aponta direto para você, vista de ponta como um pequeno círculo. Dois braços curtos saem da haste para baixo, um para cada lado. Um braço chega a um dente do lado de perto da faixa e o outro a um dente do lado de longe. Um pêndulo pende da haste, atrás da faixa.",
  parts: {
    wheel: { name: "Roda de coroa", note: "Os dentes dela ficam em pé em volta da borda, como as pontas de uma coroa. Um peso, que não aparece, tenta girá-la sempre. Observe a listra vermelha dar a volta um passo de cada vez." },
    verge: { name: "Haste e braços", note: "A haste fica atravessada sobre o alto da roda. Um braço pende entre os dentes do lado de perto e o outro entre os dentes do lado de longe. Os braços são chamados palhetas." },
    pend: { name: "Pêndulo", note: "Preso à haste, então os dois oscilam juntos. O comprimento dele define a rapidez com que eles oscilam." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "100": "Curto", "150": "Médio", "200": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "Você está olhando ao longo da haste que oscila. O peso puxa a roda de coroa, então os dentes mais perto de você vão para a direita e os do lado de longe vão para a esquerda. Um dente de perto aperta um braço e o empurra para longe. Isso gira a haste e faz o outro braço descer entre os dentes do lado de longe.",
    "O primeiro braço sobe até o dente escorregar por baixo da ponta. A roda salta para a frente, mas logo um dente de longe pousa no segundo braço. Esse dente empurra a haste de volta para o outro lado. O pêndulo não para de uma vez, então por um instante o braço até empurra a roda para trás. Cada empurrão e escorregão é uma batida, e a roda avança um dente a cada duas batidas.",
    "O pêndulo decide quanto tempo cada balanço leva. Um pêndulo longo balança mais devagar, então as batidas ficam mais espaçadas e a roda gira mais devagar. Experimente Curto e depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só a faixa de dentes e os dois braços na haste. O pêndulo, os postes, a base, o eixo sob a roda e os tamanhos foram inventados, e o peso que gira a roda foi deixado de fora. Os braços são um pouco mais curtos do que Brown desenha, para cada dente ser preso a tempo. É preciso dar um empurrão no pêndulo para ele começar, como num relógio de verdade. O atrito que mantém o balanço regular é um palpite simples.",
  values: { " a min": " por min" },
  text: "Um escape de relógio de parede antigo."
});
