M507.tr(186, {
  title: "Décrocher la barre d’excentrique",
  lede: "Une barre que la machine pousse d’avant en arrière se termine par un crochet ouvert, qui repose sur une cheville. La cheville est sur un bras qui fait osciller un arbre. Une poignée à ressort soulève le crochet hors de la cheville, et la barre ne fait plus bouger l’arbre.",
  alt: "Une barre horizontale se termine par un crochet qui repose sur une cheville au bas d’un bras. Le bras est suspendu à un arbre rond au-dessus. Une poignée à ressort en boucle pend en dessous et à droite du crochet.",
  parts: {
    rod: { name: "Barre d’excentrique", note: "La longue barre que la machine pousse d’avant en arrière. Son bout à crochet est monté sur une charnière, et peut donc être soulevé hors de la cheville." },
    arm: { name: "Arbre oscillant et bras", note: "Le bras est suspendu à l’arbre oscillant. Quand le bras se balance, l’arbre tourne avec lui. La marque au bout de l’arbre montre la rotation." },
    pin: { name: "Cheville", note: "La cheville au bout du bras. Regarde-la. Le crochet se pose autour d’elle, et la barre la mène d’avant en arrière." },
    handle: { name: "Poignée à ressort", note: "Une boucle de métal élastique fixée au bout à crochet. Tirée vers le haut, elle soulève le crochet hors de la cheville." }
  },
  controls: { h: { label: "Barre d’excentrique", options: { on: "Accrochée", off: "Soulevée" } } },
  readouts: { a: "Arbre oscillant", r: "Barre", u: "Course de la barre" },
  how: [
    "La barre glisse d’avant en arrière. Son bout à crochet est posé autour de la cheville rouge, donc le bras se balance avec elle et fait osciller l’arbre au-dessus.",
    "Tire la poignée vers le haut : le bout à crochet se lève sur sa charnière. Le crochet quitte la cheville. La barre continue de glisser, mais le bras et l’arbre restent immobiles.",
    "Appuie sur Soulevée et regarde le crochet monter. Puis appuie sur Accrochée. Le crochet attend d’être au-dessus de la cheville, puis tombe dessus."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le support, le palier, la charnière de la barre et les tailles sont inventés. L’encoche qui retient la poignée en haut est omise. L’excentrique de la machine est hors du dessin, donc la barre glisse simplement d’avant en arrière.",
  values: { "Lifted off": "Soulevée", "Lifting": "Se soulève", "Hooked on": "Accrochée", "Dropping": "Tombe", "Lowering": "Descend", "Waiting": "Attend" },
  text: "Appareil pour débrayer la barre d’excentrique de la distribution. En tirant vers le haut la poignée à ressort, en bas, jusqu’à ce qu’elle s’accroche dans l’encoche, a, la cheville est dégagée du crochet de la barre d’excentrique."
});
