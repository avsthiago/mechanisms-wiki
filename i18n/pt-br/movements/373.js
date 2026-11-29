M507.tr(373, {
  title: "Teste de atrito de Roberts",
  lede: "Uma carroça carregada fica em cima de uma roda grande que gira, presa a uma balança de mola com um mostrador. O mostrador indica quanto a roda arrasta a carroça. Isso prova que o arrasto depende da carga, não da velocidade.",
  alt: "Uma roda grande de raios, num suporte de madeira, girada por uma correia numa polia menor à frente dela. Uma pequena carroça de quatro rodas, cheia de toras, apoia-se em cima da roda grande. Uma haste da carroça vai até um mostrador redondo com ponteiro, em cima de uma prateleira presa a um poste vertical.",
  parts: {
    wheel: { name: "Roda grande", note: "Gira sob a carroça como uma estrada em movimento. O alto dela anda para a esquerda." },
    drive: { name: "Correia e polias", note: "A polia pequena gira a polia grande pela correia. A polia grande é presa à roda grande." },
    wagon: { name: "Carroça", note: "Fica no lugar enquanto as rodas dela giram sobre a roda grande. Quanto mais rápida a roda grande, mais rápido elas giram." },
    load: { name: "Carga", note: "Toras empilhadas na carroça. Uma carga pesada aperta mais as rodas da carroça contra os eixos e contra a roda grande." },
    rod: { name: "Haste", note: "Segura a carroça. Ela puxa um cordão dentro do mostrador." },
    dial: { name: "Mostrador de mola", note: "Uma mola enrolada lá dentro se retorce quando a haste puxa. Observe o ponteiro vermelho para ler a força." }
  },
  controls: { load: { label: "Carga da carroça", options: { light: "Leve", heavy: "Pesada" } } },
  speed: { label: "Roda grande" },
  readouts: { v: "Velocidade da borda", f: "Força da mola" },
  how: [
    "A correia gira a roda grande, e o alto dela passa sob as rodas da carroça. As rodas da carroça giram, mas a carroça não vai a lugar nenhum. A haste a segura.",
    "Rodas nunca rolam de graça. Os eixos delas roçam e as bordas se amassam um pouco. Então a roda grande arrasta a carroça para a esquerda. A haste puxa uma mola dentro do mostrador, e o ponteiro mostra com que força.",
    "Acelere a roda grande ou deixe-a mais lenta, e observe o ponteiro. Ele fica onde está. Agora passe para a carga pesada. O ponteiro gira de uma vez, porque o arrasto cresce com o peso, não com a velocidade."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. A polia pequena de acionamento e a manivela dela, o cordão dentro do mostrador, os tamanhos e a força com que a roda arrasta a carroça foram inventados. Brown desenha um parafuso atravessando o poste atrás do mostrador; ele foi deixado de fora. As pernas inclinadas do suporte foram desenhadas em pé.",
  values: {},
  text: "Invenção de Roberts para provar que o atrito de uma carroça não aumenta com a velocidade, mas apenas com a carga. A carroça carregada é apoiada na superfície de uma roda grande e ligada a um indicador feito com uma mola em espiral, para mostrar a força necessária para manter a carroça parada quando a roda grande é posta em movimento. Verificou-se que a diferença de velocidade não produzia variação no indicador, mas a diferença de peso a produzia imediatamente."
});
