M507.tr(224, {
  title: "Polia expansível",
  lede: "Uma polia de correia que pode ficar maior ou menor sem sair do eixo. A borda dela é cortada em seis peças, em braços que deslizam. Girar uma engrenagem pequena empurra as seis peças para fora juntas, ou as puxa para dentro.",
  alt: "A borda de uma polia cortada em seis peças curvas, cada uma num braço reto que desliza numa guia. No meio, uma engrenagem com seis ranhuras curvas segura um pino de cada braço. Uma engrenagem pequena no alto se encaixa nessa engrenagem.",
  parts: {
    frame: { name: "Corpo da polia", note: "Preso ao eixo e gira com ele. Os seis raios levam as guias em que os braços deslizam e o pino da engrenagem pequena." },
    wheel: { name: "Engrenagem com ranhuras", note: "Uma engrenagem que gira solta no eixo. As seis ranhuras curvas seguram os pinos dos braços." },
    pinion: { name: "Engrenagem pequena", note: "Gire-a com uma chave na ponta quadrada. Observe ela girar a engrenagem com ranhuras." },
    rim: { name: "Peças da borda", note: "Seis peças curvas que juntas formam a borda por onde a correia passa. Elas vão para fora e para dentro com os braços." },
    arms: { name: "Braços", note: "Cada braço desliza reto para fora e para dentro na sua guia. Um pino escuro na ponta de dentro fica numa das ranhuras." }
  },
  controls: { turn: { label: "Giro da engrenagem pequena", presets: { 0: "Menor", 135: "Meio", 270: "Maior" } } },
  readouts: { pin: "Engrenagem pequena", size: "Tamanho" },
  how: [
    "Gire a engrenagem pequena e ela gira a engrenagem grande com ranhuras no sentido contrário. Os braços não podem girar com a engrenagem, porque cada um está preso numa guia reta. Eles só podem deslizar para fora e para dentro.",
    "Cada ranhura se curva para fora conforme dá a volta. Quando a engrenagem gira, a ranhura desliza pelo pino e o empurra mais para fora, ou o deixa voltar. As seis ranhuras são iguais, então os seis braços se movem juntos e a borda continua redonda.",
    "Uma polia maior move a correia mais depressa com o mesmo giro. Experimente Menor, depois Maior, e veja os vãos da borda se abrirem."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O eixo, o mancal, os raios atrás dos braços, os tamanhos e o número de dentes foram inventados. Brown não diz como a engrenagem pequena é girada; aqui ela tem uma ponta quadrada para uma chave. A polia é mostrada girando para você ver que o conjunto todo gira junto.",
  values: {},
  text: "Representa uma polia expansível. Ao girar o pinhão, d, para a direita ou para a esquerda, um movimento semelhante é dado à roda, c, que, por meio de ranhuras curvas nela cortadas, empurra para fora ou para dentro os pinos fixados aos braços da polia, aumentando ou diminuindo assim o tamanho da polia."
});
