M507.tr(352, {
  title: "Treuil chinois, seconde forme",
  lede: "Une corde s’enroule sur la partie épaisse d’un tambour et se déroule de la partie fine. Elle monte sur deux petites poulies et redescend jusqu’à un poids suspendu. Un petit tour de manivelle raccourcit un peu la corde, et le poids monte.",
  alt: "Un haut bâti en forme de A. À l’intérieur, un tambour avec une moitié épaisse et une moitié fine tourne sur un arbre horizontal. Une corde monte de chaque moitié vers une petite poulie suspendue à chaque pied, puis descend en pente vers une petite poulie qui porte un poids en forme de cloche.",
  parts: {
    handle: { name: "Manivelle", note: "Une barre qui traverse la moitié épaisse du tambour. Tourne-la et tout le tambour tourne." },
    barrel: { name: "Tambour", note: "Une moitié épaisse et une moitié fine sur le même arbre, donc les deux tournent ensemble. La corde est enroulée sur les deux." },
    rope: { name: "Corde", note: "Une seule corde. Elle s’enroule sur la moitié épaisse et se déroule de la moitié fine. Le reste forme une boucle qui porte le poids." },
    pulley: { name: "Poulies", note: "Deux petites roues suspendues au bâti et une qui pend dans la boucle. Elles tournent quand la corde passe dessus." },
    weight: { name: "Poids", note: "Un poids en forme de cloche suspendu à la petite poulie. Regarde-le monter." }
  },
  controls: { small: { label: "Moitié fine du tambour", options: { 22: "Presque aussi épaisse", 18: "Un peu plus fine", 14: "Plus fine", 8: "Beaucoup plus fine" } } },
  readouts: { t: "Manivelle", h: "Montée du poids" },
  values: { " turns": " tours" },
  how: [
    "Tourne la manivelle. Le tambour tourne. La corde s’enroule sur la moitié épaisse et se déroule de la moitié fine. La moitié épaisse prend plus de corde que la moitié fine n’en rend, donc la boucle qui porte le poids devient plus courte.",
    "Les deux parties en pente de la corde raccourcissent chacune de la moitié de cette différence. En raccourcissant, elles tirent le poids vers les deux poulies. Plus la corde devient plate, plus le poids monte vite à chaque tour, et plus la corde doit tirer fort.",
    "Une petite différence entre les moitiés donne un petit raccourcissement à chaque tour. Essaie la moitié fine Presque aussi épaisse, puis Beaucoup plus fine, et regarde le nombre de tours dont la manivelle a besoin pour la même montée."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les pieds du bâti, la base, les montants qui tiennent l’arbre, la manivelle et toutes les dimensions ont été inventés. La corde est un peu plus inclinée que sur le dessin, pour que le poids ait la place de monter. Brown montre deux courtes chaînes près du poids ; ici, c’est une simple corde avec une petite poulie.",
  text: "Une autre disposition du treuil chinois illustré par le 129 de ce tableau."
});
