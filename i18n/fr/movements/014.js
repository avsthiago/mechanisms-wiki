M507.tr(14, {
  title: "Palan à moufles",
  lede: "Une corde va et vient entre deux groupes de poulies. Elle te permet de soulever une lourde charge avec une petite traction. En échange, tu dois tirer beaucoup plus de corde.",
  alt: "Deux moufles, l’une suspendue à une poutre et l’autre portant une charge, reliées par une corde qui va et vient entre elles et descend jusqu’à un petit treuil au sol.",
  parts: {
    upper: { name: "Moufle du haut", note: "Elle pend à la poutre et ne bouge pas." },
    lower: { name: "Moufle du bas", note: "Elle porte la charge et monte avec elle." },
    sheaves: { name: "Poulies", note: "Des roues sur lesquelles passe la corde. Celles qui sont les plus près du treuil tournent le plus vite." },
    rope: { name: "Corde", note: "Une seule longue corde. Un bout est attaché à la moufle du haut et le treuil tire l’autre. Regarde la marque rouge pour voir de combien elle avance." },
    weight: { name: "Charge", note: "100 kg, partagés entre toutes les cordes qui tiennent la moufle du bas." },
    winch: { name: "Treuil", note: "Il enroule la corde. Il fait le travail d’une personne qui tire." }
  },
  controls: { n: { label: "Poulies dans chaque moufle" } },
  readouts: { f: "Force nécessaire", r: "Corde tirée", l: "Charge montée" },
  how: [
    "Compte les cordes entre les deux moufles. Chaque poulie de la moufle du bas a une corde qui monte de chaque côté. Donc 4 poulies donnent 8 cordes, et les 8 tiennent la charge ensemble.",
    "C’est en fait une seule longue corde, donc chaque partie tire aussi fort que les autres. Avec 8 parties qui se partagent 100 kg, chaque partie porte 12,5 kg. Le treuil n’a qu’une partie à retenir. C’est la règle de Brown : divise la charge par deux fois le nombre de poulies du bas.",
    "Il y a un revers. Pour soulever la charge de 1 cm, les 8 parties doivent raccourcir de 1 cm, donc il faut tirer 8 cm de corde. Moins de force, plus de corde. Essaie 1 poulie, puis 4, et compare."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre le bout de la corde qui pend librement ; le treuil a été ajouté pour qu’elle ait un endroit où aller. De vraies poulies frottent et une vraie corde est lourde, donc un vrai palan demande un peu plus de force que ce qui est montré ici.",
  values: { " kg of 100": " kg sur 100" },
  text: "Moufles et palan. La puissance obtenue par ce dispositif se calcule ainsi : divisez la charge par le double du nombre de poulies de la moufle du bas ; le quotient est la puissance nécessaire pour équilibrer la charge."
});
