M507.tr(439, {
  title: "Balde que se esvazia sozinho",
  lede: "Um balde e um peso pesado ficam pendurados nas duas pontas de uma corda sobre uma polia. A água que cai no balde o deixa mais pesado, e ele desce. Embaixo, uma válvula se abre e a água sai, e o peso puxa o balde para cima de novo. Um fio constante de água dá um movimento de sobe e desce.",
  alt: "Uma polia num poste com uma corda por cima. Um balde de madeira pende à direita, sob uma calha que despeja água nele. Um peso pesado pende à esquerda. Uma haste curta da válvula sai por baixo do balde, acima do chão.",
  parts: {
    pulley: { name: "Polia", note: "Uma roda num poste por onde a corda passa. Gira para um lado quando o balde desce e volta quando ele sobe." },
    cord: { name: "Corda", note: "Liga o balde ao peso. Quando um lado desce, o outro sobe." },
    bucket: { name: "Balde", note: "Enche pela calha. O peso dele muda quando a água entra e sai, e é isso que o faz se mover." },
    weight: { name: "Contrapeso", note: "Mais pesado que o balde vazio, mais leve que o cheio. Ganha quando o balde está vazio e perde quando está cheio." },
    valve: { name: "Haste da válvula", note: "Uma haste curta sob o balde. Quando bate no chão, é empurrada para cima e abre o buraco, e a água sai. Observe-a." }
  },
  controls: { flow: { label: "Água despejada", presets: { 1: "Um fio", 2: "Constante", 5: "Uma enchente" } } },
  readouts: { w: "Água", v: "Válvula", n: "Viagens" },
  how: [
    "A água cai da calha no balde. Quando o balde fica mais pesado, ele começa a descer, e o peso do outro lado da polia é puxado para cima.",
    "Quando a haste sob o balde bate no chão, ela é empurrada para cima e abre um buraco no fundo. A água sai. Agora o balde está mais leve que o peso, então o peso desce e o balde é erguido de volta até a calha. A válvula fecha quando ele sai do chão.",
    "Experimente um fio: o balde demora para encher, então espera no alto. Experimente uma enchente: ele enche tão rápido na subida que dá meia-volta antes de chegar ao alto."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O poste atrás da polia, o chão e a calha foram inventados para a máquina ficar de pé. Os pesos, o tamanho do buraco e as velocidades foram escolhidos para o ciclo funcionar. Um anel de pé sob o balde deixa a água sair por baixo dele. O movimento é calculado a partir dos pesos, com um pouco de arrasto do ar e da polia.",
  values: { "open": "aberta", "shut": "fechada" },
  text: "Um método de obter um movimento de vaivém de uma queda contínua de água, por meio de uma válvula no fundo do balde que se abre ao bater no chão e assim esvazia o balde, que é feito subir de novo pela ação de um contrapeso do outro lado da polia na qual está suspenso."
});
