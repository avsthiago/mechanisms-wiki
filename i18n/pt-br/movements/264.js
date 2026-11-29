M507.tr(264, {
  title: "Duas rodas de rosca sem-fim numa só rosca",
  lede: "Uma rosca sem-fim gira duas rodas do mesmo tamanho, lado a lado. Uma roda tem um dente a mais que a outra, então gira um tiquinho mais devagar. As duas vão se separando aos poucos, e assim dá para contar um número enorme de voltas.",
  alt: "Duas rodas grandes dentadas ficam lado a lado num mesmo eixo horizontal, vistas de lado. Uma rosca sem-fim grossa fica deitada por cima das duas. Dois ponteiros finos sobem do eixo ao lado das rodas, um em cada roda.",
  parts: {
    worm: { name: "Rosca sem-fim", note: "Um parafuso grosso deitado sobre o alto das duas rodas. Uma engrenagem girada por um parafuso assim se chama roda da rosca sem-fim. Cada volta move cada roda um dente." },
    w1: { name: "Roda fixa", note: "Presa ao eixo. O ponteiro dela fica na ponta de longe do eixo." },
    w2: { name: "Roda solta", note: "Gira livre no eixo. Tem um dente a mais, então é um pouco mais lenta. O ponteiro dela fica num tubo que sai da roda." }
  },
  controls: { n2: { label: "Roda solta", options: { "20": "Mesmos dentes", "21": "Um dente a mais" } } },
  speed: { label: "Velocidade da rosca" },
  readouts: { t: "Rosca", g: "Distância" },
  how: [
    "Gire a rosca e as duas rodas andam devagar no mesmo sentido. Cada volta da rosca move cada roda um dente. No começo, os dois ponteiros ficam juntos.",
    "Um dente é um passo menor na roda com mais dentes, porque os dentes dela são mais juntos. Então essa roda fica um pouco para trás a cada volta. A distância entre os ponteiros cresce o mesmo tantinho a cada vez. São precisas tantas voltas da rosca quanto os dois números de dentes multiplicados para uma roda ganhar uma volta inteira.",
    "Experimente Mesmos dentes e os ponteiros nunca se separam. Depois experimente Um dente a mais e veja a distância crescer. Olhe de lado para ver os ponteiros."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown usa rodas de 100 e 101 dentes; este modelo usa bem menos para que a diferença possa ser vista em minutos. Os suportes, a base e os tamanhos foram inventados. Como Brown diz, as rodas têm o mesmo tamanho, então os dentes da roda solta são um pouco mais juntos que a rosca da sem-fim. Um par de verdade teria os dentes cortados sob medida.",
  values: { " turns": " voltas", " turn": " volta" },
  text: "Duas rodas de rosca sem-fim de diâmetros iguais, mas uma com um dente a mais que a outra, ambas engrenadas na mesma rosca sem-fim. Suponha que a primeira roda tenha 100 dentes e a segunda 101: uma roda ganhará uma revolução sobre a outra durante a passagem de 100 x 101 dentes de qualquer das rodas pelo plano dos centros, ou durante 10.100 revoluções da rosca sem-fim."
});
