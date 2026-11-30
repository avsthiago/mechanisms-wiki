M507.tr(318, {
  title: "Uhrenrücker",
  lede: "Mit einem kleinen Hebel an einer Uhr kannst du sie schneller oder langsamer laufen lassen. Zwei Stifte am Hebel halten die aufgerollte Unruhfeder. Bewegst du den Hebel, ändert sich, wie viel von der Feder sich biegen kann.",
  alt: "Ein Unruhrad mit drei Speichen, von vorn gesehen. In seiner Mitte sitzt eine feine aufgerollte Feder, deren äußeres Ende links in einem kleinen Klotz gehalten wird. Ein langer Hebel dreht sich um die Mitte und zeigt am Rad vorbei nach unten zu einer gebogenen Skala. Zwei kleine Stifte am Hebel halten die äußerste Windung der Feder. Die Skala ist links mit langsam und rechts mit schnell beschriftet.",
  parts: {
    balance: { name: "Unruhrad", note: "Es schwingt erst in die eine, dann in die andere Richtung und gibt das Tempo der Uhr an. Achte auf den roten Punkt an seinem Rand." },
    spring: { name: "Unruhfeder", note: "Ein feiner aufgerollter Streifen. Sein inneres Ende dreht sich mit dem Rad, sein äußeres Ende wird festgehalten. Nur der Teil innerhalb der Stifte biegt sich; der dunkle Teil dahinter bleibt still." },
    lever: { name: "Rückerhebel", note: "Er dreht sich auf einem festen Ring um die Mitte. Die zwei kleinen Stifte daran, Rückerstifte genannt, halten die Feder zwischen sich." },
    stud: { name: "Feder-Klötzchen", note: "Ein kleiner Klotz, der das äußere Ende der Feder festhält. Er bewegt sich nicht." }
  },
  controls: { lev: { label: "Hebel", presets: { "-5": "Langsam", "0": "Mitte", "5": "Schnell" } } },
  readouts: { len: "Genutzte Feder", beat: "Schläge", gain: "Gewinnt" },
  how: [
    "Das Unruhrad schwingt hin und her, und die aufgerollte Feder wickelt sich dabei auf und ab. Die Feder zieht das Rad immer zur Mitte zurück, darum schwingt es weiter. Jeder Schwung lässt die Uhr ein Ticken weiterrücken.",
    "Die zwei Stifte am Hebel klemmen die äußerste Windung der Feder ein. Die Feder kann sich nur zwischen dem Rad und den Stiften biegen; hinter den Stiften wird sie festgehalten. Bewegst du den Hebel nach rechts, gleiten die Stifte an der Feder entlang zu ihrer Mitte. Es kann sich weniger Feder biegen, sie ist also steifer, und eine steifere Feder lässt das Rad schneller schwingen.",
    "Eine kleine Bewegung macht bei einer Uhr einen großen Unterschied, denn sie tickt den ganzen Tag lang hunderte Male pro Minute. Probiere Langsam aus, dann Schnell, und achte darauf, wie viel die Uhr an einem Tag vor- oder nachgeht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Rückplatte, die Brücke, die das Klötzchen und den Ring hält, und die Maße sind erfunden. Das Rad schwingt viel langsamer als ein echtes, damit du ihm folgen kannst. Der Gang wird allein aus der freien Länge der Feder berechnet, und die Skala auf der Platte hat keine echten Einheiten.",
  values: { "Slow": "Langsam", "Fast": "Schnell", " a min": " pro Minute", " min a day": " min pro Tag" },
  text: "Uhrenrücker. Die Unruhfeder ist mit ihrem äußeren Ende an einem festen Klötzchen, R, und mit ihrem inneren Ende an der Welle der Unruh befestigt. Ein neutraler Punkt entsteht in der Feder bei P, indem man sie zwischen zwei Rückerstifte im Hebel einführt, der so angebracht ist, dass er sich auf einem festen Ring konzentrisch zur Welle der Unruh dreht; die Feder schwingt nur zwischen diesem neutralen Punkt und der Welle der Unruh. Bewegt man den Hebel nach rechts, verkürzen die Rückerstifte den wirksamen Teil der Feder, und die Schwingungen der Unruh werden schneller; bewegt man ihn nach links, entsteht die entgegengesetzte Wirkung."
});
