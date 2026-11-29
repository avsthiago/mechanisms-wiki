M507.tr(312, {
  title: "Escape de gravidade de Bloxam",
  lede: "Um peso tenta girar uma roda grande e uma roda pequena no mesmo eixo. Dois braços pendurados, chamados palhetas, se revezam para parar um dente da roda grande. A roda pequena levanta cada palheta um pouco, e a palheta empurra o pêndulo com o próprio peso quando cai de volta. As rodas nunca tocam o pêndulo, então todo empurrão é igual.",
  alt: "Uma roda grande com nove raios finos, um aro de barras retas e um dentinho pontudo em cada canto. Uma pequena roda-estrela fica no centro dela. Dois braços compridos pendem de pinos bem acima da roda e se abrem para os dois lados dela. Cada um termina num pequeno bloco escuro ao lado do aro e manda um ramo até a roda pequena: o da direita atravessa reto, o da esquerda dá a volta por baixo, em gancho. Uma haste de pêndulo pende pelo meio, entre dois pinos nos ramos.",
  parts: {
    wheel: { name: "Roda grande", note: "Um peso, que não aparece, tenta girá-la no sentido horário. As travas das duas palhetas se revezam para pegar um dos nove dentes dela. Observe o dente vermelho." },
    lift: { name: "Roda pequena", note: "Uma pequena roda-estrela presa ao mesmo eixo. Quando ela gira, uma das pontas desliza pelo bico inclinado de uma palheta e a empurra para fora." },
    pallets: { name: "Palhetas", note: "Dois braços que pendem de pinos no alto. Cada um tem uma trava escura para a roda grande, um bico inclinado para a roda pequena e um pino de garfo que empurra o pêndulo." },
    pend: { name: "Pêndulo", note: "Balança entre os pinos de garfo das duas palhetas. Ele empurra cada palheta para fora do dente e é empurrado de volta pelo peso da palheta." }
  },
  controls: { drive: { label: "Força do peso nas rodas", presets: { "0.5": "Fraca", "1": "Média", "2": "Forte" } } },
  readouts: { beat: "Batidas", swing: "Balanço", jump: "Tempo do passo" },
  how: [
    "Comece pela palheta cuja trava tem um dente da roda grande apoiado. As rodas não conseguem girar. Uma ponta da roda pequena fica sob o bico dessa palheta e a mantém empurrada um pouco para fora.",
    "O pêndulo balança para fora e encontra o pino de garfo dessa palheta. Ele leva a palheta mais para fora, e a trava escorrega para fora do dente. As rodas dão um salto. Enquanto giram, uma ponta da roda pequena desliza pelo bico da outra palheta e a empurra para fora, e o dente seguinte cai na trava dessa palheta. Então o pêndulo balança de volta e a primeira palheta cai com ele. A ponta que a segurava já saiu de perto, então ela cai mais do que foi levantada. Essa queda extra é o empurrão que mantém o pêndulo balançando.",
    "O empurrão vem do peso da palheta, não das rodas. Experimente Fraca, depois Forte. As rodas saltam mais rápido, mas o pêndulo balança tão longe quanto antes. Um relógio assim marca bem o tempo mesmo quando a força nas rodas muda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A roda pequena é maior do que Brown mostra, para você ver como ela levanta as palhetas. As duas palhetas pendem de dois pinos lado a lado, onde Brown desenha um só. O formato dos bicos e das travas, a posição dos pinos de garfo, o pêndulo, a placa de trás, os pinos de apoio, a base e todas as medidas foram inventados. O peso que gira as rodas foi deixado de fora. Nada sofre atrito neste modelo. Só o ar freia o pêndulo e as rodas.",
  values: { " a min": " por min" },
  text: "Escape de gravidade de Bloxam. As palhetas são levantadas alternadamente pela roda pequena, e a parada é feita pela ação das travas, A e B, na roda maior. E e F são os pinos de garfo que abraçam o pêndulo."
});
