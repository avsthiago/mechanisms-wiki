M507.tr(302, {
  title: "Escape de balanço",
  lede: "Uma roda com dentes de serra em volta do aro é puxada por um peso. Duas plaquinhas numa haste que balança pegam os dentes uma de cada vez, e a roda anda um passo por vez. Uma barra com uma bola pesada em cada ponta está presa à haste e deixa o balanço mais lento.",
  alt: "Uma faixa larga vista de lado, com uma fileira de dentes de serra na borda de cima, apoiada num eixo em pé. Logo acima dos dentes, uma haste aponta direto para você e aparece de frente como um pequeno círculo. Duas plaquinhas planas abrem-se para baixo a partir da haste, como um V de cabeça para baixo, uma alcançando os dentes do lado de perto e outra os dentes do lado de longe. Atrás da faixa, uma barra comprida está presa atravessada na haste, com uma bola grande em cada ponta.",
  parts: {
    wheel: { name: "Coroa", note: "Os dentes dela ficam de pé em volta do aro, como as pontas de uma coroa. Um peso, que não aparece, tenta girá-la. Os dentes mais perto de você andam para a direita. Observe o dente vermelho dar uma volta, um passo de cada vez." },
    verge: { name: "Haste e palhetas", note: "A haste fica atravessada no alto da roda e balança de um lado para o outro. Uma plaquinha plana entra nos dentes do lado de perto e a outra nos dentes do lado de longe. As plaquinhas se chamam palhetas." },
    balance: { name: "Balanço", note: "Uma barra com uma bola em cada ponta, presa à haste. É pesada e demora a começar e a parar. É isso que faz cada batida levar tempo." }
  },
  controls: { rb: { label: "Bolas na barra", presets: { "60": "Perto da haste", "80": "No meio do caminho", "100": "Nas pontas" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "Você está olhando ao longo da haste que balança. O peso puxa a coroa, então os dentes mais perto de você andam para a direita e os dentes do lado de longe andam para a esquerda. Um dente de perto empurra a palheta de perto para o lado. Isso gira a haste, que faz a palheta de longe descer sobre os dentes do lado de longe.",
    "A palheta de perto sobe até o dente escapar por baixo da ponta. A roda dá um salto, mas logo um dente de longe cai na palheta de longe. Esse dente empurra a haste de volta para o outro lado. O balanço pesado não para de uma vez, então por um instante a palheta até empurra a roda para trás. Cada empurrão e escape é uma batida, e a roda anda um dente a cada duas batidas.",
    "Nada puxa o balanço de volta para o meio. Só o peso dele marca o ritmo. Com as bolas longe, o balanço é mais difícil de girar, então as batidas ficam mais espaçadas. Experimente Perto da haste, depois Nas pontas, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Brown mostra a faixa de dentes de lado, as duas palhetas e o balanço. Os suportes, a base e as medidas foram inventados, e o peso que gira a roda foi deixado de fora. As palhetas ficam mais afastadas do que no desenho de Brown, e os dentes são maiores, com pequenas pontas planas, para que cada dente seja pego na hora certa. Deslizar as bolas pela barra é invenção nossa, embora relógios antigos desse tipo fossem ajustados de um jeito parecido. O contato entre dentes e palhetas é calculado na vista plana de frente. As peças deslizam umas nas outras sem atrito, e o atrito que mantém a oscilação estável é um palpite simples.",
  values: { " a min": " por min" },
  text: "Escape de balanço. C é o balanço; A e B são as palhetas; e D é a roda de escape."
});
