M507.tr(64, {
  title: "Came de salto",
  lede: "Uma roda de rosca sem-fim gira devagar e sem parar, mas a came na frente dela fica parada e depois salta para a frente. Um pino e um eixo oco com metade da ponta cortada deixam a came correr à frente da roda. Assim, um movimento lento e constante vira um movimento rápido e repentino.",
  alt: "Uma roda dentada fica em pé, com um parafuso num eixo deitado embaixo dela. Na frente da roda há uma came vermelha em forma de letra D. Uma alavanca amarela comprida está deitada sobre a came, e uma mola plana enrolada em cima a pressiona contra ela.",
  parts: {
    worm: { name: "Rosca sem-fim", note: "Um parafuso no eixo motor, também chamado parafuso sem-fim. A cada volta, a roda avança um dente." },
    wheel: { name: "Roda da rosca sem-fim", note: "Gira devagar e nunca para. O eixo dela leva um pino curto na ponta da frente. O pino é o que empurra a came." },
    sleeve: { name: "Eixo oco", note: "Um tubo que gira solto no eixo da roda. Metade da ponta da frente está cortada, então o pino tem meia volta de folga." },
    cam: { name: "Came", note: "Fixa no eixo oco. A borda dela sobe devagar de um lado e cai reto do outro. Observe-a saltar." },
    lever: { name: "Alavanca", note: "Gira num pino na ponta esquerda. A rodinha dela, chamada rolete, anda na borda da came." },
    spring: { name: "Mola", note: "Uma tira plana de aço elástico, fixa na ponta esquerda. Ela pressiona a alavanca contra a came." }
  },
  speed: { label: "Rosca sem-fim", unit: " rpm" },
  readouts: { wheel: "Roda", cam: "Came", jumps: "Saltos" },
  how: [
    "A rosca sem-fim gira a roda devagar, e o eixo da roda gira junto. Um pino nesse eixo empurra a borda do eixo oco, então a came avança devagar também. Enquanto avança, a came levanta o rolete e dobra a mola.",
    "Logo depois do ponto mais alto, o rolete chega ao lado reto da came. Agora a mola empurra a came para a frente, em vez de segurá-la. A came salta quase meia volta sozinha, bem mais rápido que o pino. Depois espera, parada, até o pino alcançá-la e empurrá-la de novo.",
    "O corte no eixo oco dá à came espaço para correr à frente. Diminua bem a velocidade e veja o vão entre o pino e a borda do corte se abrir a cada salto."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa, os mancais, o bloco que segura a mola, os tamanhos e o número de dentes foram inventados. O contorno da came segue o desenho. A alavanca e o rolete são tratados como se não tivessem peso, e a came se acomoda depois do salto por causa de um pouco de atrito inventado.",
  text: "Outro arranjo de movimento em saltos. O movimento é comunicado à roda de rosca sem-fim, B, por uma rosca ou parafuso sem-fim embaixo, que é fixa no eixo motor. No eixo que leva a roda de rosca sem-fim trabalha outro eixo oco, no qual está fixa a came, A. Um pedaço curto desse eixo oco é cortado pela metade. Um pino fixo no eixo da roda de rosca sem-fim gira o eixo oco e a came, e a mola que pressiona a came segura o eixo oco contra o pino até ele chegar um pouco mais adiante do que mostra a figura; então, mudando a direção da pressão pela forma peculiar da came, esta cai de repente, independentemente da roda de rosca sem-fim, e fica em repouso até o pino alcançá-la, quando a mesma ação se repete."
});
