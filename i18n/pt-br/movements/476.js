M507.tr(476, {
  title: "Bomba de sifão a vapor",
  lede: "Dois canos mergulham na água e se juntam num cano só que sobe acima deles. Um jato de vapor sopra para cima no meio da junção e arrasta a água junto. Não tem peças móveis que se gastem ou emperrem.",
  alt: "Um Y de cano de cabeça para baixo, cortado ao meio. Duas pernas descem até a água e se encontram num cano que sobe. Um cano de vapor mais fino desce pela direita, cruza uma perna e vira para cima no meio da junção.",
  parts: {
    legs: { name: "Pernas de sucção", note: "Os dois canos que pendem dentro da água. A água sobe pelos dois e se encontra na bifurcação." },
    neck: { name: "Cano de descarga", note: "O cano único acima da bifurcação. Toda a água das duas pernas sai por este cano, para cima." },
    steam: { name: "Cano de vapor", note: "Traz o vapor da caldeira. Vira para cima no meio da bifurcação, com a ponta estreita apontando direto para dentro do cano de descarga." }
  },
  controls: { jet: { label: "Vapor", options: { gentle: "Suave", full: "Forte" } } },
  speed: false,
  readouts: { q: "Vazão", v: "Levantado" },
  closed: "Canos",
  how: [
    "O vapor desce pelo cano fino da direita, atravessa por dentro de uma perna e vira para cima na bifurcação. Ele sai pela ponta estreita direto para dentro do cano de descarga. A água sobe pelas duas pernas, se encontra na bifurcação e sobe também.",
    "Um jato rápido arrasta junto a água que está ao lado dele. O vapor encontra a água fria, vira água de novo e passa o seu empurrão para a corrente. A água que ele leva embora é reposta por baixo, então corre uma corrente constante. O cano de vapor fica bem no meio da bifurcação e aponta para o mesmo lado que a água, então não atrapalha.",
    "Experimente um jato suave, depois um forte. Observe a velocidade com que os pontos sobem pelas pernas. Escolha Fechados para ver os canos como eles são por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A metade da frente dos canos é cortada para mostrar o interior, como na gravura. A curva do cano de vapor é simplificada, e os tamanhos, as velocidades e os números de vazão foram inventados. Os pontos mostram a água e o vapor.",
  values: { " L/min": " L/min", " L": " L" },
  text: "Outro aparelho que opera pelo mesmo princípio do anterior. Chama-se bomba de sifão a vapor (patente de Lansdell). A é o cano do jato; B, B, são dois canos de sucção, com uma ligação em forquilha ao cano de descarga, C. O cano do jato de vapor, entrando na forquilha, não oferece obstáculo à passagem da água para cima, que se move para cima numa corrente ininterrupta."
});
