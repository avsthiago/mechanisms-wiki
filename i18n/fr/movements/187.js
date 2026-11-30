M507.tr(187, {
  title: "Décrocher la barre d’excentrique, seconde forme",
  lede: "Une barre que la machine pousse d’avant en arrière se termine par un crochet ouvert, qui repose sur une cheville. La cheville est sur un bras qui fait osciller un arbre. Une paire de tenailles sur la barre soulève le crochet hors de la cheville quand le mécanicien veut que l’arbre s’arrête de bouger.",
  alt: "Une barre horizontale se termine par un crochet qui repose sur une cheville au bas d’un bras. Le bras est suspendu à un arbre rond au-dessus. Deux longues poignées, comme des tenailles, partent vers la droite depuis le bout à crochet.",
  parts: {
    rod: { name: "Barre d’excentrique", note: "La longue barre que la machine pousse d’avant en arrière. Son bout à crochet est monté sur une charnière, et peut donc être soulevé hors de la cheville." },
    arm: { name: "Arbre oscillant et bras", note: "Le bras est suspendu à l’arbre oscillant. Quand le bras se balance, l’arbre tourne avec lui. La marque au bout de l’arbre montre la rotation." },
    pin: { name: "Cheville", note: "La cheville au bout du bras. Regarde-la. Le crochet se pose autour d’elle, et la barre la mène d’avant en arrière." },
    handle: { name: "Tenailles", note: "Deux poignées comme une paire de tenailles, fixées au bout à crochet. Les lever soulève le crochet hors de la cheville." }
  },
  controls: { h: { label: "Barre d’excentrique", options: { on: "Accrochée", off: "Soulevée" } } },
  readouts: { a: "Arbre oscillant", r: "Barre", u: "Course de la barre" },
  how: [
    "La barre glisse d’avant en arrière. Son bout à crochet est posé autour de la cheville rouge, donc le bras se balance avec elle et fait osciller l’arbre au-dessus.",
    "Lève les tenailles : le bout à crochet se lève sur sa charnière. Le crochet quitte la cheville. La barre continue de glisser, mais le bras et l’arbre restent immobiles.",
    "Appuie sur Soulevée et regarde les tenailles monter. Puis appuie sur Accrochée. Le crochet attend d’être au-dessus de la cheville, puis tombe dessus."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le support, le palier, la charnière de la barre et les tailles sont inventés. L’articulation entre les deux poignées des tenailles est montrée en une seule pièce. L’excentrique de la machine est hors du dessin, donc la barre glisse simplement d’avant en arrière.",
  values: { "Lifted off": "Soulevée", "Lifting": "Se soulève", "Hooked on": "Accrochée", "Dropping": "Tombe", "Lowering": "Descend", "Waiting": "Attend" },
  text: "Modifications de la figure 186."
});
