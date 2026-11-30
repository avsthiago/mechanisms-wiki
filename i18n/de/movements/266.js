M507.tr(266, {
  title: "Differentialschraube",
  lede: "Eine Welle trägt zwei Schrauben mit verschieden großem Gewindeabstand. Dreht man die Welle, bewegt sich ein gleitendes Lager nur um den kleinen Unterschied zwischen ihnen. So gibt eine gewöhnliche Kurbel einen sehr feinen, langsamen und kräftigen Schub.",
  alt: "Eine waagerechte Welle mit einer Kurbel am linken Ende. Eine Schraube links läuft durch ein hohes Lager, das an einem Sockel befestigt ist. Eine zweite Schraube rechts läuft durch ein kleineres Lager, das lose auf dem Sockel sitzt und gleiten kann.",
  parts: {
    shaft: { name: "Welle und Schrauben", note: "Eine Welle mit zwei Schrauben darauf. Das linke Gewinde ist etwas weiter als das rechte. Der dunkle Streifen zeigt, wie sie sich dreht." },
    fixed: { name: "Festes Lager", note: "Eine am Sockel befestigte Mutter. Dreht sich die Welle darin, schraubt sich die ganze Welle weiter." },
    slide: { name: "Gleitendes Lager", note: "Eine Mutter, die auf dem Sockel gleiten, sich aber nicht drehen kann. Achte darauf, wie die rote Linie an seinem Fuß entlangkriecht." },
    crank: { name: "Kurbel", note: "Der Griff, der die Welle dreht." }
  },
  controls: { p2: { label: "Rechte Schraube", options: { "14": "Gleiches Gewinde", "12": "Etwas feiner", "8": "Viel feiner" } } },
  readouts: { s: "Welle bewegt", b: "Lager bewegt", t: "Pro Umdrehung" },
  how: [
    "Dreh die Kurbel, und die Welle schraubt sich durch das feste Lager, sodass die ganze Welle entlanggleitet. Die rechte Schraube dreht sich zugleich im gleitenden Lager. Das gleitende Lager bewegt sich auch, aber viel weniger als die Welle.",
    "Bei jeder Umdrehung trägt die linke Schraube die Welle um einen weiten Gewindeabstand vor. In derselben Umdrehung zieht die rechte Schraube das gleitende Lager um einen engen Gewindeabstand zurück. Was übrig bleibt, ist der kleine Unterschied der beiden, also kriecht das Lager.",
    "Probiere Gleiches Gewinde, dann bleibt das gleitende Lager stehen, während sich die Welle bewegt. Probiere dann Etwas feiner und Viel feiner und beobachte die rote Linie."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Gewindeabstände und Größen sind erfunden. Brown zeigt nicht, wie das gleitende Lager am Drehen gehindert wird; hier ruht es einfach auf dem Sockel. Eine echte Welle kann sich nur eine begrenzte Strecke weiterschrauben, also dreht das Modell die Kurbel an jedem Ende des Wegs andersherum.",
  values: {},
  text: "Auf der Welle sind zwei Schrauben von verschiedener Steigung geschnitten, die eine schraubt sich in ein festes Lager, die andere in ein Lager, das sich hin und her bewegen kann. Die Drehung der Welle gibt dem beweglichen Lager bei jeder Umdrehung eine geradlinige Bewegung um eine Strecke, die gleich dem Unterschied der Steigungen ist."
});
