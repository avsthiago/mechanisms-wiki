M507.tr(69, {
  title: "Acionador de um dente",
  lede: "Uma roda pequena com um dente só gira uma roda grande dentada um dente de cada vez. Entre os empurrões, a borda redonda da roda pequena fica entre dois dentes e mantém a roda grande parada. É um jeito simples de fazer uma roda girar bem devagar, aos poucos.",
  alt: "Uma roda grande com muitos dentes pontudos em volta e uma roda redonda pequena no canto superior direito dela, ambas em eixos curtos numa placa em pé. A roda pequena tem um curto dente vermelho entre dois recortes, e uma manivela.",
  parts: {
    drive: { name: "Engrenagem motora", note: "Uma roda redonda pequena com um único dente entre dois recortes, girada pela manivela. Observe o dente vermelho empurrar a roda grande." },
    driven: { name: "Engrenagem movida", note: "Uma roda grande com dentes pontudos em volta. A faixa escura mostra quanto ela girou." },
    crank: { name: "Manivela", note: "O cabo que gira a roda pequena. Numa máquina de verdade, uma máquina a vapor faria isso." }
  },
  readouts: { in: "Engrenagem motora", out: "Engrenagem movida" },
  how: [
    "Gire a manivela e a roda pequena gira sem parar. Uma vez a cada volta, o dente dela pega um dente da roda grande. Ele empurra a roda grande por um dente e depois a solta.",
    "No resto do tempo, a borda redonda da roda pequena fica entre dois dentes, tocando as duas pontas. Assim, a roda grande não consegue girar para nenhum dos lados. Os recortes ao lado do dente deixam as pontas passarem enquanto a roda grande se move.",
    "A roda grande anda um dente a cada volta da manivela, então gira bem devagar. Conte as voltas e os dentes andados. Depois diminua bem a velocidade para ver o dente assumir o lugar da borda redonda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A manivela, a placa e os tamanhos foram inventados, e os recortes foram calculados para nada roçar. Brown desenha o dente saindo bem além da borda redonda. Um dente tão comprido empurraria a roda grande mais de um dente, e a borda redonda bateria numa ponta. Por isso, aqui o dente só passa um pouco da borda. Ele dá uma pequena batida na roda grande quando começa a empurrar.",
  values: { " turns": " voltas", " tooth": " dente", " teeth": " dentes" },
  text: "B, uma roda pequena com um dente, é a motora, e a circunferência, entrando entre os dentes da roda A, serve de trava ou parada enquanto o dente da roda pequena está fora de ação."
});
