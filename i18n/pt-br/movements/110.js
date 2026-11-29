M507.tr(110, {
  title: "Parafuso duplo para enrolar fio",
  lede: "Um rolo gira de forma constante e um guia de fio desliza ao longo dele, primeiro para um lado e depois de volta. O rolo tem duas roscas finas, uma enrolada em cada sentido. Duas meias-porcas se revezam para agarrá-las, então o guia consegue colocar o fio de forma uniforme num carretel.",
  alt: "Um rolo horizontal entre duas placas verticais. A metade da esquerda tem uma rosca fina e a da direita tem outra, com um trecho liso no meio. Embaixo do rolo, um fuso oscilante leva dois braços com meias-porcas, uma em cima da rosca da esquerda e outra embaixo da rosca da direita. Uma alavanca sobe na ponta direita.",
  parts: {
    roller: { name: "Rolo", note: "Uma haste com uma rosca fina em cada metade. A metade esquerda é enrolada num sentido e a direita no sentido oposto. A faixa vermelha mostra quando ele gira." },
    nuts: { name: "Meias-porcas", note: "Dois blocos que agarram uma rosca. Um fica em cima da rosca da esquerda. O outro fica embaixo da rosca da direita. Só um agarra de cada vez." },
    spindle: { name: "Fuso oscilante", note: "Uma haste ao lado do rolo com dois braços e uma alavanca. Balançar a alavanca levanta uma meia-porca e baixa a outra. O fuso inteiro desliza conforme a rosca o puxa." },
    guide: { name: "Guia de fio", note: "Um anel num suporte que anda junto com o fuso. Um fio passaria por ele. Observe-o deslizar até uma ponta, esperar e voltar." }
  },
  controls: { stroke: { label: "Comprimento do percurso", presets: { "20": "Curto", "50": "Médio", "80": "Completo" } } },
  readouts: { turns: "Rolo", pos: "Guia" },
  values: { " turns": " voltas" },
  how: [
    "O rolo gira sempre para o mesmo lado. Cada rosca funciona como um parafuso preso: se uma porca o agarra, a porca é empurrada ao longo do rolo. Uma rosca enrolada num sentido empurra a porca para a esquerda. Uma rosca enrolada no outro sentido a empurra para a direita.",
    "O fuso segura uma meia-porca para cada rosca. Balançar a alavanca baixa uma meia-porca sobre a sua rosca e levanta a outra. Quando o guia chega ao fim do percurso, a alavanca balança para o outro lado. Observe as duas meias-porcas trocarem, com uma pequena pausa em que nenhuma agarra.",
    "Uma rosca fina move o guia só um pouco a cada volta, então o fio é colocado de forma uniforme. Experimente um percurso curto, depois o completo, e observe quantas voltas do rolo cada um leva."
  ],
  text: "Movimento circular uniforme transformado em movimento retilíneo uniforme; usado em máquinas de enrolar para conduzir ou guiar o fio sobre os carretéis. O rolo é dividido em duas partes, cada uma com uma rosca fina cortada, uma de rosca direita e a outra de rosca esquerda. O fuso paralelo ao rolo tem braços que levam duas meias-porcas, ajustadas às roscas, uma por cima e a outra por baixo do rolo. Quando uma meia-porca está engrenada, a outra está desengrenada. Pressionando a alavanca para a direita ou para a esquerda, a haste é obrigada a percorrer o caminho em qualquer um dos sentidos."
});
