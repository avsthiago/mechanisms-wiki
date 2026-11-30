M507.tr(265, {
  title: "Kegeltrommel und gleitende Rolle",
  lede: "Eine Trommel mit gekrümmten, schrägen Seiten dreht sich mit gleichmäßiger Drehzahl. Eine Rolle liegt darauf und wird von ihr gedreht. Schiebst du die Rolle zum großen Ende, dreht sie sich schneller; zum kleinen Ende, langsamer.",
  alt: "Eine Trommel in Form einer Trompetenöffnung liegt auf der Seite, das große Ende links, auf einer Welle zwischen zwei Lagern. Ein langer schräger Arm, rechts angelenkt, trägt ein Rad, das oben auf der Trommel ruht.",
  parts: {
    drum: { name: "Trommel", note: "Dreht sich mit gleichmäßiger Drehzahl. Ihre Seiten sind nach innen gekrümmt, sodass sie an einem Ende breit und am anderen dünn ist. Der rote Streifen zeigt ihre Drehung." },
    roller: { name: "Rolle", note: "Ruht auf der Trommel und wird von ihr gedreht. Sie kann an ihrem Arm entlanggleiten. Achte auf den roten Streifen auf ihrer Fläche." },
    arm: { name: "Arm", note: "Eine Stange, rechts angelenkt. Die Rolle gleitet an ihr entlang und dreht sie. Der Arm steigt und fällt, um die Rolle auf der Trommel zu halten." }
  },
  controls: { pos: { label: "Rolle entlang der Trommel", presets: { 0: "Großes Ende", 50: "Mitte", 100: "Kleines Ende" } } },
  readouts: { roll: "Rolle", rad: "Trommelradius" },
  viewLabels: { "3d": "Vorn", side: "Stirn", top: "Oben" },
  how: [
    "Die Trommel dreht sich mit gleichmäßiger Drehzahl. Die Rolle ruht oben auf ihr und wird von ihr gedreht, so wie ein Rad ein anderes durch Reiben dreht. Der Arm, auf dem sie gleitet, ist rechts angelenkt, sodass er mit dem Umriss der Trommel steigen und fallen kann.",
    "Bei jeder Umdrehung der Trommel läuft die Fläche unter der Rolle einmal um die Trommel. Nahe dem großen Ende ist das ein weiter Weg, nahe dem kleinen Ende ein kurzer. Der Rand der Rolle muss denselben Weg zurücklegen, also folgt ihre Drehzahl der Größe der Trommel an der Berührungsstelle.",
    "Schiebe die Rolle vom großen Ende zum kleinen Ende und achte darauf, wie die Anzeige Rolle sinkt. Probiere die Mitte, dann das kleine Ende, und vergleiche. Beachte, wie sich der Arm neigt, während die Rolle wandert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nicht, wie die Rolle gehalten oder entlanggeschoben wird; hier gleitet sie auf einer Stange, die an ihrem rechten Ende angelenkt ist, und der Regler bewegt sie. Die Rolle ist an ihrem Rand leicht gerundet, damit sie die gekrümmte Trommel in einem Punkt berührt. Die Lager, das Gelenk und der Sockel sind erfunden.",
  values: {},
  text: "Veränderliche Bewegung. Hat die kegelige Trommel eine regelmäßige Kreisbewegung und wird die Reibrolle der Länge nach verschoben, so erhält man eine veränderliche Drehbewegung der Reibrolle."
});
