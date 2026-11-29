M507.tr(485, {
  title: "Moinho de vento comum",
  lede: "O vento sopra direto contra o moinho, mas as pás giram. Elas conseguem porque cada pá fica inclinada.",
  alt: "Moinho de vento de torre com quatro pás de treliça num eixo horizontal. Riscos mostram o vento soprando na face das pás.",
  parts: {
    sails: { name: "Pás", note: "Quatro armações de madeira cobertas de pano. Cada uma é torcida um pouco, como a pá de um ventilador." },
    shaft: { name: "Eixo do moinho", note: "Gira junto com as pás. Dentro do moinho, ele acionaria as máquinas." },
    tower: { name: "Torre e capa", note: "Seguram as pás no alto, de frente para o vento." }
  },
  controls: { angle: { label: "Ângulo das pás", presets: { "0": "Plana para o vento", "20": "Comum", "45": "Empurrão máximo", "90": "De lado" } } },
  readouts: { w: "Vento", a: "Ângulo das pás", r: "Pás" },
  speed: { label: "Vento", unit: " de 30" },
  how: [
    "O vento sopra direto na frente do moinho. Se as pás fossem tábuas planas de frente para o vento, ele só empurraria o moinho para trás. Nada giraria.",
    "Então cada pá é torcida um pouco. Agora o vento bate nela em ângulo e escorrega para um lado. Quando o vento escorrega para um lado, ele empurra a pá para o outro. As quatro pás são torcidas do mesmo jeito, então todas são empurradas no mesmo sentido.",
    "Experimente o controle deslizante. Com 0 grau, as pás ficam planas para o vento e nada gira. Com 90 graus, elas ficam de lado e o vento passa direto. No meio do caminho, elas giram."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A velocidade usa uma regra simples, que dá o máximo em 45 graus. Pás de verdade ficam num ângulo menor, porque uma pá que já está se movendo encontra o vento de outro jeito.",
  values: {},
  text: "Moinho de vento comum, ilustrando a produção de movimento circular pela ação direta do vento sobre as pás oblíquas."
});
