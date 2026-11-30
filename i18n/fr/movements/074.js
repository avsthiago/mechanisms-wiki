M507.tr(74, {
  title: "Engrenage conique à denture partielle",
  lede: "Un engrenage avec des dents sur une partie seulement de son bord fait tourner deux autres engrenages, l’un après l’autre. Chacun tourne un moment, puis attend. Les deux tournent en sens contraires, donc le même entraînement régulier donne un mouvement par à-coups dans les deux sens.",
  alt: "Deux engrenages coniques se font face sur une ligne d’arbre horizontale, l’un à gauche et l’autre à droite. En dessous, sur un arbre vertical, se trouve un engrenage conique avec des dents sur la moitié seulement de son bord. Sa moitié dentée engrène avec l’engrenage de droite, et sa moitié lisse passe sous l’engrenage de gauche.",
  parts: {
    drive: { name: "Engrenage à denture partielle", note: "Il tourne tout le temps. Une partie seulement de son bord a des dents ; le reste est coupé et lisse. Regarde la dent rouge : c’est la première à mordre." },
    left: { name: "Engrenage de gauche", note: "Il ne tourne que pendant que la partie dentée passe sous lui. Le reste du temps, il reste immobile." },
    right: { name: "Engrenage de droite", note: "Il reçoit la partie dentée un demi-tour plus tard que l’engrenage de gauche. Il tourne dans l’autre sens." }
  },
  controls: { k: { label: "Dents sur l’engrenage du bas", options: { third: "Un tiers", half: "La moitié", two: "Deux tiers" } } },
  readouts: { in: "Engrenage menant", l: "Engrenage de gauche", r: "Engrenage de droite" },
  how: [
    "L’engrenage du bas tourne régulièrement. Une partie seulement de son bord a des dents. Pendant que la partie dentée passe sous l’engrenage de droite, celui-ci tourne. Quand elle passe à l’engrenage de gauche, celui de gauche tourne et celui de droite s’arrête.",
    "Les deux engrenages latéraux touchent l’engrenage du bas de côtés opposés. Là, le bord se déplace dans un sens sous l’engrenage de droite et dans l’autre sous l’engrenage de gauche. Les deux engrenages tournent donc en sens contraires. Un engrenage qui n’est pas entraîné est tenu immobile par un petit frottement sur son arbre.",
    "La première dent rencontre l’engrenage qui attend un peu avant le milieu de l’engrènement, et la dernière lâche un peu après. Chaque engrenage tourne donc un peu plus longtemps que la seule partie dentée ne le laisse penser. Essaie Un tiers, puis Deux tiers. Regarde quand les deux engrenages sont au repos, et quand les deux tournent en même temps."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le support, les tailles et le nombre de dents ont été inventés. Les autres quantités de dents sont ajoutées pour comparer. Les engrenages au repos sont tenus par frottement sur leurs arbres, et non par un verrou. Un vrai engrenage à denture partielle a souvent sa première dent raccourcie ou une jante de verrouillage pour démarrer plus doucement. Ici la première dent lance d’un coup l’engrenage qui attend à pleine vitesse.",
  text: "Un mouvement rotatif intermittent uniforme en sens contraires est donné aux engrenages coniques A et B au moyen de l’engrenage conique mutilé C."
});
