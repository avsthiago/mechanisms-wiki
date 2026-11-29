M507.tr(375, {
  title: "Mós de moinho",
  lede: "Duas rodas pesadas de pedra rolam sem parar numa bandeja rasa. Elas esmagam ou moem o que estiver na bandeja. Um eixo deitado gira um eixo vertical por engrenagens cônicas, e o eixo vertical leva as rodas.",
  alt: "Uma armação quadrada fica sobre uma bandeja redonda. Um eixo vertical na armação leva um eixo deitado com uma roda pesada em cada ponta. As rodas ficam dentro da bandeja. Em cima, uma engrenagem cônica grande e plana no eixo vertical engrena numa menor, num eixo deitado.",
  parts: {
    drive: { name: "Engrenagens cônicas e eixos", note: "O eixo deitado gira o vertical por duas engrenagens cônicas. O eixo vertical gira mais devagar que o deitado. Observe o ponteiro vermelho na ponta do eixo deitado." },
    runner: { name: "Mós", note: "As duas rodas pesadas. Cada uma rola na bandeja e também gira em volta do eixo vertical. A listra vermelha em cada uma mostra a rapidez com que ela gira." },
    axle: { name: "Eixo e cubo", note: "Uma barra deitada que passa por um bloco no eixo vertical. Cada roda gira solta numa ponta dela." },
    pan: { name: "Bandeja", note: "A calha redonda em que as rodas rolam. Ela fica parada. O grão a ser esmagado fica no fundo dela." }
  },
  controls: { slide: { label: "Deslizar o eixo para o lado", presets: { "-14": "Roda da direita para dentro", "-3.75": "Caminhos iguais", "0": "Como no desenho", "14": "Roda da esquerda para dentro" } } },
  speed: { label: "Velocidade do eixo deitado" },
  readouts: { l: "Roda da esquerda", r: "Roda da direita", s: "Eixo motor" },
  how: [
    "O eixo deitado, em cima, gira a engrenagem grande e plana. A engrenagem grande está no eixo vertical, então leva o eixo deitado em círculos. As rodas nas pontas do eixo rolam em círculo em volta da bandeja.",
    "A engrenagem grande tem o dobro de dentes da pequena, então o eixo vertical dá uma volta a cada duas voltas do eixo deitado. Cada roda rola sem escorregar, então uma roda mais longe do eixo tem mais caminho a percorrer e gira mais rápido. Olhe as listras vermelhas.",
    "Experimente deslizar o eixo. Escolha Roda da direita para dentro, depois Roda da esquerda para dentro, e veja qual roda gira mais rápido. As duas rodas ficam a distâncias diferentes do eixo, então giram em velocidades diferentes."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As rodas são desenhadas a distâncias um pouco diferentes do eixo, e isso foi mantido. A armação, o formato da bandeja, os mancais e os tamanhos foram inventados. O eixo deitado ganhou um ponteiro para você ver que ele gira. A bandeja está vazia. Num moinho de verdade, as rodas também esfregam de lado no grão, porque a borda de fora de cada roda tem mais caminho a percorrer que a de dentro.",
  values: {},
  text: "Par de mós para esmagar ou moer. Os eixos são ligados ao eixo vertical, e as rodas, ou mós, correm numa bandeja ou calha em forma de anel."
});
