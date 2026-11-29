M507.tr(311, {
  title: "Escape de gravidade de três pernas duplo",
  lede: "Um peso tenta girar duas rodas de três pernas no mesmo eixo. Duas armações penduradas, chamadas palhetas, se revezam para parar uma perna. As rodas levantam cada palheta um pouco, e a palheta empurra o pêndulo com o próprio peso quando cai de volta. As rodas nunca tocam o pêndulo, então todo empurrão é igual.",
  alt: "Duas armações compridas pendem lado a lado de pinos no alto e se abrem para fora como um losango alto, voltando a se encontrar embaixo, dos dois lados de uma haste de pêndulo. No meio do losango há duas rodas com três pernas finas cada uma, uma na frente das armações e outra atrás, e três pinos pequenos em volta do centro delas. Cada armação tem um pequeno bloco escuro no ponto mais largo, onde uma perna descansa, e um braço que alcança os pinos.",
  parts: {
    front: { name: "Roda da frente", note: "Três pernas finas no eixo da roda. Um peso, que não aparece, tenta girá-la no sentido horário. As pernas dela são paradas pela palheta da direita. Observe a perna vermelha." },
    back: { name: "Roda de trás", note: "Mais três pernas no mesmo eixo, a meio caminho entre as da frente. As pernas dela são paradas pela palheta da esquerda. Ela também carrega os pinos de levantar." },
    pins: { name: "Pinos de levantar", note: "Três pinos entre as duas rodas. Quando as rodas giram, um pino empurra uma palheta um pouco para fora e depois a mantém ali." },
    pallets: { name: "Palhetas", note: "Duas armações que pendem de pinos no alto, entre as duas rodas. Cada uma tem uma trava escura para as pernas, um braço para os pinos de levantar e um pino embaixo que empurra o pêndulo." },
    pend: { name: "Pêndulo", note: "Balança entre os pinos de baixo das duas palhetas. Ele empurra cada palheta para fora da perna e é empurrado de volta pelo peso da palheta." },
    fly: { name: "Ventilador", note: "Uma lâmina chata no eixo da roda. Ela precisa vencer o ar ao girar, então as rodas não conseguem saltar rápido demais e bater nas travas." }
  },
  controls: { drive: { label: "Força do peso nas rodas", presets: { "0.5": "Fraca", "1": "Média", "2": "Forte" } } },
  readouts: { beat: "Batidas", swing: "Balanço", jump: "Tempo do passo" },
  how: [
    "Comece pela palheta cuja trava tem uma perna apoiada. As rodas não conseguem girar. Um pino verde perto do meio mantém essa palheta empurrada um pouco para fora.",
    "O pêndulo balança para fora e encontra o pino de baixo dessa palheta. Ele leva a palheta mais para fora, e a trava escorrega para fora da perna. As rodas dão um salto. Enquanto giram, outro pino verde empurra a outra palheta para fora, e uma perna da outra roda cai na trava dela. Então o pêndulo balança de volta e a primeira palheta cai com ele. O pino que a levantava já saiu de perto, então ela cai mais do que foi levantada. Essa queda extra é o empurrão que mantém o pêndulo balançando.",
    "O empurrão vem do peso da palheta, não das rodas. Experimente Fraca, depois Forte. As rodas saltam mais rápido, mas o pêndulo balança tão longe quanto antes. Um relógio assim marca bem o tempo mesmo quando a força nas rodas muda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os pinos de levantar são maiores e ficam mais longe do meio do que Brown mostra, para você ver como funcionam. O pêndulo pende na frente, onde Brown o mostra atrás. O ventilador é mais curto do que no desenho e está preso às rodas. As pontas das pernas, o formato dos braços, a placa de trás, os pinos de apoio, o peso, a base e todas as medidas foram inventados. O peso que gira as rodas foi deixado de fora. Nada sofre atrito neste modelo. Só o ar freia o pêndulo e o ventilador.",
  values: { " a min": " por min" },
  text: "Escape de gravidade de três pernas duplo. Duas rodas de trava, A, B, C, e a, b, c, são usadas aqui com um só conjunto de pinos de levantar entre elas. As duas rodas ficam afastadas o bastante para que as palhetas caibam entre elas. Os dentes da primeira roda de trava são parados por um dente de parada, D, numa palheta, e os da outra por um dente de parada, E, na outra palheta."
});
