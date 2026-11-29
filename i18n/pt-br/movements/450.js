M507.tr(450, {
  title: "Bomba de pressão",
  lede: "Uma bomba que empurra a água para fora em vez de erguê-la. O pistão é maciço, então puxa a água na subida e a espreme na descida. Ela pode mandar água por um cano tão alto quanto você consiga empurrar.",
  alt: "Uma bomba cortada ao meio. Um pistão maciço desliza num tubo de topo aberto, movido por uma alavanca num elo curto que balança. Uma aba articulada cobre o buraco no piso. Uma passagem lateral sai do fundo do tubo, vai para a esquerda e para cima até uma válvula de tampa, e segue por um cano alto. Pontos azuis mostram a água.",
  parts: {
    handle: { name: "Alavanca e haste", note: "A alavanca fica pendurada num elo curto que balança, à esquerda, para a haste poder subir e descer em linha reta." },
    piston: { name: "Pistão", note: "Maciço, com uma tira de couro em volta. Nenhuma água passa por ele." },
    valves: { name: "Válvulas", note: "Uma aba articulada no piso deixa a água entrar. Uma tampa sob a cúpula a deixa sair. Observe as marcas vermelhas: elas nunca abrem juntas." },
    body: { name: "Corpo da bomba", note: "O tubo em que o pistão desliza, o cano do poço embaixo e a passagem até o cano alto de saída." }
  },
  speed: { label: "Golpes", unit: " por min" },
  closed: "Bomba",
  readouts: { q: "Bombeado", s: "Golpe" },
  how: [
    "Observe o pistão subir. Ele deixa um espaço vazio embaixo, e a água do poço sobe empurrada pela aba do piso para enchê-lo. A tampa sob a cúpula fica fechada, então nada volta pelo cano de saída.",
    "Agora o pistão desce. A aba do piso cai e fecha, então a água não pode voltar ao poço. Ela só tem uma saída: pela passagem, para cima, passando pela tampa e entrando no cano alto. A água só sai neste golpe, aos jatos.",
    "Quanto mais forte você empurra, mais alto a água pode ir. Experimente uma velocidade baixa, depois uma alta, e observe os jatos no alto do cano. Escolha Fechado para ver a bomba como ela é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que é um corte. A metade da frente da bomba foi deixada de fora para você ver dentro. A passagem do tubo até a cúpula é desenhada como um cano simples. As medidas, o formato das válvulas e o tamanho inventado usado para os litros não são do livro. O cano de saída foi cortado curto, e o modelo começa com a bomba cheia de água.",
  values: { "Up": "Subindo", "Down": "Descendo", "Stopped": "Parada" },
  text: "Bomba de pressão comum, com duas válvulas. O cilindro fica acima da água e é provido de um pistão maciço; uma válvula fecha o cano de saída e a outra fecha o cano de sucção. Quando o pistão sobe, a válvula de sucção está aberta e a água corre para dentro do cilindro, estando fechada a válvula de saída. Na descida do pistão, a válvula de sucção fecha, e a água é forçada para cima pela válvula de saída até qualquer distância ou elevação."
});
