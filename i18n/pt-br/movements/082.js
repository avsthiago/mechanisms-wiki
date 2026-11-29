M507.tr(82, {
  title: "Pedais e catraca",
  lede: "Duas tábuas para os pés, chamadas pedais, são pisadas uma depois da outra. Cada uma puxa um braço que arrasta uma roda dentada. Um pedal trabalha enquanto o outro sobe, então a roda gira para um lado só, quase sem parar.",
  alt: "Uma roda grande com dentes inclinados fica à esquerda. Dois braços balançam no eixo dela e vão para a direita, cada um com um dedo em gancho descansando nos dentes. Uma haste pende de cada braço até um de dois pedais compridos, articulados à esquerda. Uma correia liga os pedais por cima de uma polia pequena num suporte à direita.",
  parts: {
    treadles: { name: "Pedais", note: "Duas tábuas compridas articuladas na ponta esquerda, uma atrás da outra. Um pé pisa cada uma por vez." },
    wheel: { name: "Roda de catraca", note: "Uma roda com dentes inclinados, chamada catraca. Observe o raio vermelho: ele só gira para um lado." },
    arms: { name: "Braços oscilantes", note: "Dois braços que balançam soltos no eixo da roda, um na frente dela e outro atrás. Cada um leva uma lingueta." },
    pawls: { name: "Linguetas", note: "Uma lingueta é um dedo em gancho que pega um dente. Ela arrasta a roda quando o braço desce e desliza de volta sobre os dentes quando ele sobe. Fica vermelha enquanto puxa." },
    rods: { name: "Bielas", note: "Cada biela liga um pedal à ponta de um braço. Pisar o pedal puxa o braço para baixo." },
    strap: { name: "Correia e polia", note: "Uma correia vai de um pedal, passa por cima da polia e desce até o outro. Quando um pedal desce, a correia levanta o outro. Observe a marca vermelha da polia balançar para lá e para cá." }
  },
  controls: { tread: { label: "Curso dos pedais", presets: { "2": "Mínimo", "5": "Curto", "8.5": "Longo" } } },
  speed: { label: "Velocidade das pisadas", unit: " por min" },
  readouts: { in: "Inclinação do pedal", out: "Roda" },
  how: [
    "Pise o pedal da frente. A biela dele puxa o braço da frente para baixo, e a lingueta do braço arrasta um dente, então a roda gira. Ao mesmo tempo, a correia sobre a polia levanta o pedal de trás. Isso empurra o braço de trás para cima, e a lingueta dele desliza de volta pelos dentes inclinados.",
    "Agora pise o pedal de trás. Os dois trocam de tarefa. A lingueta de trás arrasta a roda e a da frente desliza de volta para pegar de novo. Os dois cursos giram a roda para o mesmo lado, com só uma pequena pausa quando os pedais trocam.",
    "Observe qual lingueta fica vermelha. Experimente Mínimo. Os braços balançam menos que um dente, então as linguetas nunca chegam a um vão novo e a roda logo para. Depois experimente Curto e Longo, e conte os dentes que passam em cada curso."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa atrás da roda, o bloco da articulação, o suporte em volta da polia, o formato das linguetas, o número de dentes e todos os tamanhos foram inventados. Uma roda de verdade ainda giraria um pouco entre as puxadas. Aqui ela para na hora.",
  values: { " turns": " voltas" },
  text: "Quando se dá movimento aos dois pedais, D, é transmitido um movimento quase contínuo, pelos braços oscilantes B e pelas linguetas presas a eles, à roda de catraca A. Uma corrente ou correia presa a cada pedal passa pela polia C e, quando um pedal é pressionado, o outro sobe."
});
