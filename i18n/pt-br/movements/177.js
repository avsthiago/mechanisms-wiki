M507.tr(177, {
  title: "Desacoplamento de máquinas, segunda forma",
  lede: "Um pino num braço de manivela empurra um segundo braço de manivela por uma ranhura num anel. Gire o anel para a ranhura apontar ao longo do braço e os dois braços giram juntos. Gire-o de través e o pino desliza pela ranhura, então o segundo braço fica parado.",
  alt: "Um braço de manivela comprido, com um cubo redondo numa ponta e um disco com ranhura na outra. A ranhura fica de través ao braço, com duas linhas-guia curvas acima e duas abaixo. Um pino de um braço motriz fino fica na ranhura.",
  parts: {
    drive: { name: "Manivela motriz", note: "O braço que a máquina sempre gira. Leva o pino da manivela e não tem anel próprio." },
    driven: { name: "Manivela movida", note: "O braço comprido com o anel na ponta. Ele só gira quando o pino da manivela empurra a ranhura." },
    wrist: { name: "Pino da manivela", note: "O pino no braço motriz. Ele fica na ranhura do anel. Observe." },
    ring: { name: "Anel com ranhura", note: "Um disco com uma ranhura reta atravessada. Ele pode ser girado na ponta do braço movido. A ranhura decide se o pino empurra o braço ou desliza por ele." }
  },
  controls: { ring: { label: "Anel", options: { coupled: "Acoplado", uncoupled: "Desacoplado" } } },
  readouts: { d: "Motriz", v: "Movida", r: "Anel" },
  how: [
    "O braço motriz gira o tempo todo. O pino dele fica na ranhura do anel, na ponta de longe do braço movido. Com a ranhura ao longo do braço, o pino se apoia no lado da ranhura e empurra o braço. Os dois braços giram juntos.",
    "Agora gire o anel um quarto de volta. A ranhura fica de través ao braço, na mesma direção em que o pino anda. O pino corre pela ranhura e sai pela outra ponta. O braço movido não se move, então a máquina está desacoplada.",
    "Experimente Acoplado e observe o braço movido pegar o pino e girar. Depois experimente Desacoplado e observe-o parar. O anel só pode girar enquanto o pino está dentro dele, então ele espera o pino dar a volta."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra o braço motriz; um simples foi acrescentado. O eixo, o mancal, o suporte, o disco sob o anel e todas as medidas foram inventados. Brown não diz como o anel é preso, então ele simplesmente fica sobre o disco. As linhas-guia duplas no anel são pintadas. O anel só pode girar enquanto o pino está dentro dele.",
  values: { "Turning": "Girando", "Waiting": "Esperando", "Coupled": "Acoplado", "Uncoupled": "Desacoplado" },
  text: "Dispositivo para desacoplar máquinas. O punho fixo num braço da manivela (não mostrada) comunicará movimento ao braço da manivela que está representado, quando o anel neste último tiver a ranhura na posição mostrada em 176. Mas, quando o anel é girado para levar a ranhura à posição mostrada em 177, o punho passa pela ranhura sem girar a manivela à qual o dito anel está preso."
});
