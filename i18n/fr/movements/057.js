M507.tr(57, {
  title: "Courroies entraînant deux engrenages et un pignon baladeur",
  lede: "Une petite poulie entraîne deux courroies. Elles font tourner une grande couronne et un engrenage à l’intérieur dans des sens contraires. Un petit engrenage placé entre eux tourne sur lui-même et fait aussi le tour du centre, donc une poulie qui tourne donne trois mouvements différents.",
  alt: "Une petite poulie en haut. Une courroie part d’elle autour de l’extérieur d’une grande couronne à dents intérieures. Une seconde courroie se croise et descend jusqu’à une poulie sur un engrenage au milieu de la couronne. Un petit engrenage rouge en bas engrène avec les deux et est tenu par un bras qui oscille autour du centre.",
  parts: {
    drive: { name: "Poulie motrice", note: "La petite poulie en haut. Les deux courroies passent sur elle, donc elle entraîne tout le reste." },
    ring: { name: "Couronne", note: "Une grande couronne avec des dents à l’intérieur. La courroie simple entoure son bord extérieur, donc elle tourne dans le même sens que la poulie motrice. Regarde sa bande sombre." },
    pinion: { name: "Pignon", note: "Un petit engrenage, appelé pignon, pris entre la couronne et l’engrenage intérieur. Regarde-le tourner sur sa cheville et faire en même temps le tour du centre." },
    inner: { name: "Engrenage intérieur", note: "Un engrenage au milieu de la couronne, avec une poulie fixée sur sa face avant. La courroie croisée le fait tourner à l’opposé de la couronne." },
    arm: { name: "Bras oscillant", note: "Il tient la cheville du pignon. Il oscille librement autour du même centre que la couronne, donc le pignon peut en faire le tour." },
    belt: { name: "Courroies", note: "Deux courroies plates en cuir. Celle autour de la couronne est ouverte. Celle qui va à l’engrenage intérieur est croisée, donc elle fait tourner sa poulie dans l’autre sens. Regarde les marques rouges." }
  },
  controls: { sun: { label: "Poulie de l’engrenage intérieur", presets: { 40: "Petite", 91: "Le bras reste immobile", 130: "Grande" } } },
  readouts: { ring: "Couronne", sun: "Engrenage intérieur", arm: "Bras du pignon" },
  how: [
    "La poulie du haut tourne et les deux courroies avancent. La courroie simple fait tourner la couronne dans le même sens que la poulie du haut. La courroie croisée fait tourner l’engrenage intérieur dans l’autre sens. Le pignon rouge est placé entre eux, ses dents dans les deux.",
    "La couronne pousse le pignon dans un sens et l’engrenage intérieur le pousse dans l’autre. Si une poussée est plus forte, le bras du pignon est emporté avec lui. Donc le pignon tourne sur sa cheville et se promène aussi autour du centre.",
    "Essaie la petite poulie, puis Le bras reste immobile, puis la grande poulie. Une plus grande poulie fait tourner l’engrenage intérieur plus lentement. Regarde le bras s’arrêter, puis avancer doucement dans le même sens que la couronne."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas comment les pièces sont tenues. La plaque, les montants, les rayons derrière la couronne et le bras qui porte le pignon ont été inventés, ainsi que les tailles et le nombre de dents. Le choix de la taille de la poulie de l’engrenage intérieur a été ajouté pour montrer comment il dirige le bras.",
  values: {},
  text: "La petite poulie du haut étant la motrice, la grande roue à denture intérieure et l’engrenage concentrique qu’elle contient seront entraînés en sens contraires par les courroies, et en même temps communiqueront le mouvement au pignon intermédiaire du bas, à la fois autour de son propre centre et aussi autour du centre commun des deux engrenages concentriques."
});
