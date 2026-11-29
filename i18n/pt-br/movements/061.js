M507.tr(61, {
  title: "Duas velocidades por engrenagem diferencial",
  lede: "Uma correia vinda de um tambor pode girar um eixo em duas velocidades. Numa polia, o eixo gira tão rápido quanto o tambor. Na seguinte, engrenagens escondidas dentro da polia o fazem girar duas vezes mais rápido.",
  alt: "Um tambor largo no alto move uma correia que desce até três polias num eixo mais baixo. Parte da borda da polia da direita está cortada para mostrar três engrenagens cônicas lá dentro. Uma cinta com um peso pendurado aperta um tambor pequeno ao lado. Um garfo segura a correia.",
  parts: {
    drive: { name: "Tambor", note: "Um tambor largo no eixo de cima, girado por uma máquina. É largo o bastante para a correia ficar em qualquer posição." },
    shaft: { name: "Eixo e polia do meio", note: "A polia do meio é fixa no eixo. Uma engrenagem de dentes inclinados, chamada engrenagem cônica, também é fixa na ponta do cubo dela." },
    carrier: { name: "Polia da direita", note: "Ela gira solta no eixo. Lá dentro, uma engrenagem cônica pequena gira num pino que sai para o lado. Observe a engrenagem pequena rolar entre as duas grandes." },
    held: { name: "Engrenagem presa", note: "Uma segunda engrenagem cônica grande, que gira solta no eixo, de frente para a primeira. O tambor pequeno ao lado faz parte dela. O freio a mantém parada." },
    brake: { name: "Cinta do freio e peso", note: "Uma cinta passa por cima do tambor pequeno e é amarrada atrás. O peso a mantém esticada. Ela segura a engrenagem só pelo atrito, então a engrenagem pode escorregar." },
    belt: { name: "Correia, garfo e polia louca", note: "O garfo desliza a correia de uma polia para outra. A polia louca não é fixa no eixo. Com a correia nela, ela gira sozinha." }
  },
  controls: { band: { label: "Correia em", options: { loose: "Louca", mid: "Meio", right: "Direita" } } },
  closed: "Polia",
  readouts: { d: "Tambor", s: "Eixo" },
  how: [
    "A correia vai do tambor até uma de três polias. O garfo a desliza de uma para outra enquanto o tambor continua girando. Na polia do meio, o eixo gira na mesma velocidade do tambor, porque essa polia é fixa nele.",
    "A polia da direita leva uma engrenagem cônica pequena num pino. Ela fica entre duas engrenagens cônicas grandes. Uma é fixa no eixo. A outra é mantida parada por um freio. Quando a polia gira, a engrenagem pequena é levada em volta e rola sobre a engrenagem presa, então ela gira. Ser levada em volta faz a engrenagem do eixo dar uma volta. O giro acrescenta uma segunda volta. Assim, o eixo dá duas voltas para cada volta da polia.",
    "O freio só segura pelo atrito. Quando o eixo precisa acelerar de repente, a engrenagem presa é empurrada com força e escorrega um pouco para a frente, depois para de novo. Isso poupa as engrenagens de um tranco. Experimente Meio, depois Direita, e veja a velocidade do eixo dobrar enquanto a engrenagem presa dá um pequeno salto. Escolha Fechada para ver a polia como ela é vista por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. As linhas pontilhadas dele mostram as engrenagens escondidas dentro das polias. Aqui, parte da borda da polia da direita está cortada, abaixo da correia, para você ver as engrenagens. Os tamanhos, o número de dentes, a armação e o garfo foram inventados. Brown desenha a correia na polia louca. A força com que o freio aperta e o peso do eixo também foram inventados.",
  text: "Para transmitir duas velocidades, uma delas de movimento diferencial. A correia aparece numa polia louca do eixo de baixo. A polia do meio é fixa no dito eixo e tem uma pequena engrenagem cônica presa ao seu cubo. A polia da direita, que, como a da esquerda, é louca no eixo, leva, transversalmente, outra engrenagem cônica. Uma terceira engrenagem cônica, solta no eixo, é mantida por uma cinta de atrito que tem um peso na ponta. Ao mover a correia para a polia do meio, o resultado é um movimento simples, mas quando ela é movida para a polia da direita, é dada ao eixo uma velocidade dupla. A cinta de atrito, ou freio, na terceira engrenagem cônica serve para deixá-la escorregar um pouco numa mudança brusca de velocidade."
});
