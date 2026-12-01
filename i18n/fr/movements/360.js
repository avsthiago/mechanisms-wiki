M507.tr(360, {
  title: "Balancier, tambour et rochet",
  lede: "Un balancier oscille d’avant en arrière, mais la grande roue derrière lui ne tourne que dans un sens. Une corde du balancier fait tourner un tambour dans les deux sens, et un petit cliquet sur le tambour pousse une roue dentée, appelée roue à rochet, dans un seul sens. Cela transforme un mouvement d’oscillation en un mouvement de rotation régulier.",
  alt: "Un balancier avec une pièce courbe à chaque bout oscille au sommet d’un montant droit. Une corde du bout droit descend autour d’un tambour. Une roue dentée se trouve dans le tambour avec un cliquet qui appuie sur ses dents, et une grande roue à rayons tourne derrière. Un poids pend d’une corde au bout gauche.",
  parts: {
    beam: { name: "Balancier oscillant", note: "Oscille au sommet du montant. Une pièce courbe à chaque bout permet aux cordes de s’enrouler autour sans se plier." },
    rope: { name: "Cordes", note: "La corde de droite passe autour du tambour. La corde de gauche porte une boule qui pend droit vers le bas." },
    drum: { name: "Tambour", note: "Le tambour est libre sur l’arbre. La corde le fait tourner dans les deux sens, et il porte le cliquet." },
    pawl: { name: "Cliquet", note: "Un petit crochet fixé au tambour. Il pousse la roue à rochet dans un sens et glisse en arrière sur les dents dans l’autre sens." },
    ratchet: { name: "Roue à rochet", note: "Une roue à dents inclinées, fixée à l’arbre. Le cliquet la pousse dans un sens et cliquette sur ses dents dans l’autre sens. Regarde-la." },
    wheel: { name: "Grande roue et arbre", note: "Lourde, donc une fois qu’elle tourne, elle continue de tourner pendant que le cliquet glisse en arrière." }
  },
  controls: { sw: { label: "Amplitude du balancier", presets: { 8: "Petite", 14: "Moyenne", 20: "Grande" } } },
  speed: { label: "Oscillations du balancier", unit: " par min" },
  readouts: { b: "Balancier", d: "Tambour", f: "Grande roue" },
  how: [
    "Regarde la corde du bout droit du balancier. Quand ce bout monte, la corde fait tourner le tambour dans un sens. Quand il descend, le tambour revient en arrière. Le tambour ne fait jamais qu’osciller.",
    "Le cliquet est fixé au tambour et s’appuie contre les dents de la roue à rochet. Dans un sens, il pousse une dent et fait tourner la roue, et avec elle la grande roue. Au retour, il glisse sur les dents avec un clic et laisse la roue tranquille. La lourde grande roue continue de tourner entre-temps.",
    "Essaie une petite oscillation, puis une grande. Une plus grande oscillation fait tourner le tambour plus loin, donc le cliquet pousse plus de dents à chaque course."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le balancier est mis en oscillation par une main ou une manivelle qu’on ne voit pas. Le montant, la base et les deux paliers ont été ajoutés pour que l’ensemble tienne debout, et les dimensions, le nombre de dents et le frottement sur la grande roue ont été inventés. La corde est attachée aux deux bouts, donc la boule ne fait que pendre et suivre le bout gauche du balancier.",
  text: "Mouvement rotatif continu obtenu à partir d’un mouvement oscillant. Le balancier étant mis en vibration, le tambour auquel la corde est attachée, travaillant libre sur l’arbre du volant, donne du mouvement audit arbre par le cliquet et la roue à rochet, le cliquet étant attaché au tambour et la roue à rochet calée sur l’arbre."
});
