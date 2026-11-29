M507.tr(216, {
  title: "Rodas dentadas pela metade, interna e externa",
  lede: "Um anel grande com dentes por dentro e uma engrenagem interna com dentes por fora ficam presos um ao outro e giram sem parar. Eles se revezam para mover uma engrenagem pequena. A pequena anda devagar para um lado e depois volta depressa.",
  alt: "Um anel grande em pé, com dentes por dentro só na metade de cima. No meio dele fica uma engrenagem interna com dentes só na metade de baixo. Uma engrenagem pequena abaixo do centro encaixa na engrenagem interna e, em outra hora, no anel. Uma manivela gira o anel e a engrenagem interna juntos.",
  parts: {
    ring: { name: "Anel dentado", note: "Um anel grande com dentes por dentro em só metade da borda. Está preso à engrenagem interna, e a manivela gira os dois juntos." },
    wheel: { name: "Engrenagem interna", note: "Uma engrenagem com dentes em só metade da borda. Fica no meio do anel e gira junto com ele." },
    pinion: { name: "Pinhão", note: "A engrenagem pequena que é movida, primeiro pela engrenagem interna e depois pelo anel. Observe a listra vermelha mudar de sentido." },
    crank: { name: "Manivela", note: "O cabo que gira o anel e a engrenagem interna. Numa máquina de verdade, um motor faria isso." }
  },
  controls: { teeth: { label: "Dentes", options: { half: "Metade e metade", equal: "Mesmo número" } } },
  readouts: { out: "Pinhão", turns: "Deslocamento" },
  how: [
    "Gire a manivela e o anel e a engrenagem interna giram juntos. O pinhão fica entre os dois. Só um deles tem dentes junto ao pinhão em cada momento. Quando os dentes da engrenagem interna chegam a ele, o pinhão gira devagar, no sentido contrário ao da engrenagem interna.",
    "Quando os dentes do anel chegam, o pinhão gira no mesmo sentido do anel, e bem mais rápido. Os dentes do anel ficam longe do centro, então andam depressa e empurram o pinhão rápido. O pinhão vai devagar para um lado e depressa para o outro.",
    "Com Metade e metade, como Brown desenhou, o anel passa mais dentes do que a engrenagem interna. Então o pinhão volta mais do que andou para a frente, e vai se arrastando para um lado. Experimente Mesmo número e veja o deslocamento voltar a zero a cada vez."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A manivela, o disco atrás do anel, a placa, o suporte que segura o pinhão, os tamanhos e o número de dentes foram inventados. Os dentes nas pontas das duas peças dentadas foram reduzidos a tocos. Sem isso, o pinhão bateria neles ao mudar de sentido. A opção Mesmo número foi acrescentada: ela dá menos dentes ao anel e mais à engrenagem interna, e assim o pinhão vai e volta em vez de se arrastar para um lado.",
  values: { " turns": " voltas" },
  text: "As rodas dentadas pela metade, a externa e a interna, trabalham alternadamente no pinhão e dão um movimento lento para a frente e um movimento rápido de volta."
});
