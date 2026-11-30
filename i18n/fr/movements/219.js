M507.tr(219, {
  title: "Roue de champ excentrée et pignon",
  lede: "Un long pignon fait tourner une roue de champ, une roue dont les dents se dressent autour du bord. La roue est fixée à son arbre hors du centre. Le pignon rencontre donc son bord tantôt près de l’arbre, tantôt loin, et la roue accélère et ralentit à chaque tour.",
  alt: "Un anneau plat avec des dents dressées autour de son bord, tenu par trois bras sur un arbre droit très éloigné du milieu de l’anneau. Un long pignon cannelé sur un arbre horizontal repose en travers du bord. Son arbre extérieur tourne dans deux paliers sur des montants. Une dent de l’anneau est rouge.",
  parts: {
    drive: { name: "Long pignon", note: "Une petite roue avec de très longues dents. Elle tourne à vitesse régulière. Le bord de la roue peut la rencontrer n’importe où sur sa longueur. La bande rouge sur son bout montre qu’elle tourne." },
    driven: { name: "Roue de champ", note: "Un anneau dont les dents se dressent sur le dessus. Regarde la dent rouge : elle va vite près de l’arbre et lentement loin de lui." },
    arms: { name: "Bras et arbre", note: "Trois bras tiennent l’anneau sur l’arbre droit. L’arbre n’est pas au milieu de l’anneau, donc l’anneau tourne en balançant autour de lui." }
  },
  controls: { off: { label: "Centre de la roue", options: { far: "Très loin de l’arbre", near: "Un peu décalé", on: "Sur l’arbre" } } },
  speed: { label: "Vitesse du pignon" },
  readouts: { out: "Roue de champ", reach: "De l’arbre" },
  how: [
    "Le pignon tourne à vitesse régulière. Chacune de ses dents pousse une dent de l’anneau devant elle. L’anneau est tenu sur son arbre très loin du centre, donc tout l’anneau balance autour de l’arbre.",
    "Regarde où le bord croise le pignon. Tantôt il est près de l’arbre, tantôt loin. Près de l’arbre, la poussée du pignon agit sur un bras court, donc la roue tourne vite. Loin, la même poussée doit faire parcourir au bord un cercle bien plus grand, donc la roue tourne lentement. Le pignon est long pour que ses dents atteignent le bord où qu’il soit.",
    "Regarde ensemble les indications De l’arbre et Roue de champ. Puis choisis Sur l’arbre. Maintenant le bord croise toujours le pignon au même endroit, et la vitesse reste la même sur tout le tour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le pignon de Brown est long et cannelé ; ici, c’est donc un pignon avec des dents sur toute sa longueur, et le bord glisse le long de lui pendant que la roue balance. Ses dents rencontrent celles de l’anneau en biais quand le bord est loin du milieu du pignon ; une vraie roue demanderait des dents de forme adaptée. Les paliers, les montants, le socle, le palier sous l’arbre, la forme des bras, les dimensions et le nombre de dents ont été inventés. Les deux autres positions de la roue ont été ajoutées pour comparer.",
  values: {},
  text: "Mouvement circulaire variable par roue de champ et pignon. La roue de champ est placée de façon excentrique par rapport à l’arbre, donc le rayon relatif change."
});
