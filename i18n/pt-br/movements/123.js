M507.tr(123, {
  title: "Cremalheira dupla e meias-rodas dentadas",
  lede: "Uma armação com uma barra dentada em cada lado sobe e desce. Duas meias-rodas se revezam sendo empurradas pelas barras e giram uma engrenagem central. A engrenagem central sempre gira para o mesmo lado, então o empurrar e puxar em linha reta vira um giro contínuo.",
  alt: "Uma armação alta, com uma barra dentada em cada lado, fica no meio. À esquerda e à direita dela há uma meia-roda com dentes na borda curva. Atrás de cada meia-roda há uma engrenagem pequena, e as duas tocam uma engrenagem central maior, que se vê pelo vão entre as barras.",
  parts: {
    frame: { name: "Cremalheira dupla", note: "Uma armação com uma barra dentada de cada lado, chamada cremalheira. Ela sobe e desce. Observe o bloco vermelho nela." },
    sector: { name: "Setores dentados", note: "Duas fatias de roda com dentes na borda curva, chamadas setores. Cada uma tem uma engrenagem pequena presa atrás. As duas giram sempre para o mesmo lado." },
    centre: { name: "Engrenagem central", note: "A saída. Fica atrás da armação e é girada pelas duas engrenagens pequenas. A listra vermelha mostra que ela sempre gira para o mesmo lado." }
  },
  readouts: { y: "Armação", who: "Empurrando", out: "Engrenagem central" },
  speed: { label: "Sobe e desce", unit: " por min" },
  viewLabels: { "3d": "3D", front: "Frente", side: "Lado" },
  how: [
    "A armação sobe e desce. As duas barras dentadas ficam de frente para duas meias-rodas, uma de cada lado. Uma meia-roda tem dentes só numa parte da borda curva, então agarra uma barra durante parte de cada volta e depois solta.",
    "Quando a armação sobe, a meia-roda da esquerda é empurrada. Os dentes dela acabam e a armação para por um instante. Aí o primeiro dente da meia-roda da direita encontra a outra barra, e a armação começa a descer. Agora a meia-roda da direita é empurrada para o mesmo lado. Uma engrenagem pequena presa atrás de cada meia-roda gira a engrenagem central, que nunca para e nunca volta.",
    "Diminua bem a velocidade. Siga o bloco vermelho enquanto a armação sobe e desce, e observe a listra vermelha na engrenagem central. A armação muda de direção a cada vez, mas a listra nunca muda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os dois batentes da cremalheira e a peça curva da engrenagem central foram deixados de fora. Aqui a engrenagem central mantém as duas meias-rodas em compasso, e os dentes foram alinhados por cálculo, de modo que cada meia-roda encontre a sua barra depois que a outra largou. O suporte, os blocos-guia, as barras das pontas, as medidas e o número de dentes foram inventados. A armação para e inverte o movimento num instante em cada ponta, o que uma máquina de verdade só conseguiria com um volante pesado para levá-la adiante. Os dentes foram deixados de fora das pontas de cada meia-roda para que nunca batam nas barras.",
  values: { "Left": "Esquerda", "Right": "Direita" },
  text: "Destinado a substituir a manivela. O movimento retilíneo alternado da cremalheira dupla dá um movimento rotativo contínuo à engrenagem central. Os dentes da cremalheira atuam sobre os dos dois setores dentados semicirculares, e as engrenagens de dentes retos presas aos setores atuam sobre a engrenagem central. Os dois batentes da cremalheira, mostrados por linhas pontilhadas, são apanhados pela peça curva da engrenagem central e levam os setores dentados, alternadamente, a engrenar com a cremalheira dupla."
});
