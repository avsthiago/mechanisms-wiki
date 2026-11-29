M507.tr(484, {
  title: "Espiral em um cilindro",
  lede: "Uma lâmina larga é enrolada num tambor, como o filete de um parafuso. Quando o vento ou a água corre ao longo do tambor, empurra a lâmina inclinada e o tambor gira. O eixo pode então acionar uma máquina.",
  alt: "Um tambor num eixo entre dois suportes, com uma lâmina larga em espiral enrolada nele. Pontos azuis correm ao longo do tambor, da esquerda para a direita.",
  parts: {
    blade: { name: "Lâmina em espiral", note: "Uma lâmina fina enrolada no tambor, como o filete de um parafuso. A corrente empurra a face inclinada dela." },
    drum: { name: "Tambor", note: "Carrega a lâmina e gira com ela. Observe a listra vermelha para vê-lo dar voltas." },
    shaft: { name: "Eixo", note: "Passa pelo tambor e gira nos dois suportes. Leva o giro para fora, até uma máquina." }
  },
  controls: { turns: { label: "Lâmina", options: { "0.5": "Meia volta", "1": "Uma volta", "2": "Duas voltas" } } },
  readouts: { v: "Fluxo", r: "Tambor" },
  speed: { label: "Fluxo", unit: " de 30" },
  how: [
    "A água corre ao longo do tambor, de uma ponta à outra. Cada pedaço de água encontra a lâmina inclinada e a empurra. Um empurrão numa inclinação é em parte um empurrão para o lado, então a lâmina gira e o tambor gira junto.",
    "Observe os pontos. Eles andam em linhas retas e nunca atravessam a lâmina. Quando o tambor gira, a lâmina parece deslizar junto com a água, como um parafuso girando numa porca. Em uma volta do tambor, a água avança uma volta da lâmina.",
    "Experimente a lâmina. Com meia volta de lâmina, o tambor gira devagar. Com duas voltas, as voltas ficam mais juntas, então o tambor precisa girar mais rápido para acompanhar o mesmo fluxo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A base, o fluxo e a velocidade dele foram inventados. Aqui o tambor gira exatamente no mesmo ritmo do fluxo. Um de verdade escorrega um pouco e gira um pouco mais devagar, e precisa de uma corrente mais forte para mover uma carga.",
  values: {},
  text: "Uma espiral enrolada em volta de um cilindro para converter o movimento do vento ou de uma corrente de água em movimento rotativo."
});
