M507.tr(129, {
  title: "Treuil chinois",
  lede: "Une corde s’enroule sur la partie épaisse d’un tambour pendant qu’elle se déroule de la partie mince. Une poulie avec un crochet pend dans la boucle de corde entre les deux. Le crochet ne monte que très peu à chaque tour de manivelle, donc il peut soulever une charge très lourde.",
  alt: "Un tambour dont une moitié est épaisse et l’autre mince tourne entre deux montants. Une corde va de la moitié épaisse, descend sous une poulie munie d’un crochet, et remonte vers la moitié mince.",
  parts: {
    handle: { name: "Manivelle", note: "Une manivelle fixée au bout du tambour. Tourne-la et tout le tambour tourne." },
    barrel: { name: "Tambour", note: "Une moitié épaisse et une moitié mince sur le même axe, donc les deux tournent ensemble. La corde est enroulée sur les deux." },
    rope: { name: "Corde", note: "Une seule corde. Elle s’enroule sur la moitié épaisse et se déroule de la moitié mince, et la boucle entre les deux tient la poulie." },
    pulley: { name: "Poulie", note: "Une roue suspendue dans la boucle. Elle tourne lentement car les deux côtés de la corde bougent en sens opposés." },
    block: { name: "Crochet", note: "La chape sous la poulie, avec un crochet pour la charge. Regarde comme elle monte lentement." }
  },
  controls: { small: { label: "Moitié mince du tambour", options: { "27": "Presque aussi épaisse", "22": "Un peu plus mince", "18": "Plus mince", "12": "Beaucoup plus mince" } } },
  readouts: { t: "Manivelle", h: "Montée du crochet" },
  how: [
    "Tourne la manivelle. Le tambour tourne et la corde s’enroule sur la moitié épaisse. Au même moment, elle se déroule de la moitié mince. La poulie pend dans la boucle entre les deux, donc elle est tirée vers le haut.",
    "La moitié épaisse prend plus de corde que la moitié mince n’en laisse sortir. La boucle raccourcit de la différence, et ce raccourcissement est partagé entre ses deux côtés. Donc le crochet monte, à chaque tour, de la moitié de la différence entre les deux longueurs de corde.",
    "Une petite montée à chaque tour signifie qu’une petite force de la main peut soulever une grosse charge. Essaie la moitié mince Presque aussi épaisse, puis Beaucoup plus mince, et regarde la montée du crochet et le nombre de tours."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les deux montants, le socle, la manivelle et les dimensions ont été inventés. Brown ne montre pas de manivelle. Les spires de corde sur le tambour restent les mêmes pendant qu’il tourne ; seules les longueurs de corde qui pendent sont calculées. La corde est légèrement inclinée entre le tambour et le milieu de la poulie. Les tours montrés sont choisis pour que le crochet reste loin du tambour.",
  values: { " turns": " tours" },
  text: "Treuil chinois. Il repose sur les mêmes principes que la vis micrométrique n° 111. Le mouvement de la poulie à chaque révolution du treuil est égal à la moitié de la différence entre les plus grande et plus petite circonférences du tambour du treuil."
});
