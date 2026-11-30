M507.tr(177, {
  title: "Entkuppeln von Maschinen, zweite Form",
  lede: "Ein Stift an einem Kurbelarm schiebt einen zweiten Kurbelarm durch einen Schlitz in einem Ring herum. Dreh den Ring so, dass der Schlitz längs des Arms zeigt, und die beiden Arme drehen sich zusammen. Dreh ihn quer zum Arm, und der Stift gleitet durch den Schlitz, also bleibt der zweite Arm stehen.",
  alt: "Ein langer Kurbelarm mit einer runden Nabe am einen Ende und einer geschlitzten Scheibe am anderen. Der Schlitz liegt quer zum Arm, mit zwei gebogenen Führungslinien darüber und zwei darunter. Ein Stift von einem dünnen Antriebsarm sitzt im Schlitz.",
  parts: {
    drive: { name: "Antriebskurbel", note: "Der Arm, der immer von der Maschine gedreht wird. Er trägt den Kurbelzapfen und hat keinen eigenen Ring." },
    driven: { name: "Angetriebene Kurbel", note: "Der lange Arm mit dem Ring an seinem Ende. Er dreht sich nur, wenn der Kurbelzapfen auf den Schlitz drückt." },
    wrist: { name: "Kurbelzapfen", note: "Der Stift am Antriebsarm. Er sitzt im Schlitz des Rings. Achte auf ihn." },
    ring: { name: "Ring mit Schlitz", note: "Eine Scheibe mit einem geraden Schlitz quer darüber. Sie lässt sich am Ende des angetriebenen Arms drehen. Der Schlitz entscheidet, ob der Stift den Arm schiebt oder hindurchgleitet." }
  },
  controls: { ring: { label: "Ring", options: { coupled: "Gekuppelt", uncoupled: "Entkuppelt" } } },
  readouts: { d: "Antrieb", v: "Angetrieben", r: "Ring" },
  how: [
    "Der Antriebsarm dreht sich die ganze Zeit. Sein Stift sitzt im Schlitz des Rings am fernen Ende des angetriebenen Arms. Liegt der Schlitz längs des Arms, lehnt sich der Stift an die Seite des Schlitzes und schiebt den Arm herum. Beide Arme drehen sich zusammen.",
    "Dreh jetzt den Ring eine Vierteldrehung. Der Schlitz liegt quer zum Arm, in derselben Richtung, in die sich der Stift bewegt. Der Stift läuft am Schlitz entlang und am anderen Ende hinaus. Der angetriebene Arm bewegt sich nicht, also ist die Maschine entkuppelt.",
    "Probiere „Gekuppelt“ aus und achte darauf, wie der angetriebene Arm den Stift mitnimmt und sich dreht. Probiere dann „Entkuppelt“ aus und achte darauf, wie er anhält. Der Ring kann sich nur drehen, solange der Stift in ihm ist, also wartet er, bis der Stift herumkommt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Antriebsarm ist bei Brown nicht gezeigt; ein einfacher wurde ergänzt. Die Welle, das Lager, der Ständer, die Scheibe unter dem Ring und alle Maße sind erfunden. Brown sagt nicht, wie der Ring gehalten wird, also liegt er einfach auf der Scheibe. Die doppelten Führungslinien auf dem Ring sind aufgemalt. Der Ring darf sich nur drehen, solange der Stift in ihm ist.",
  values: { "Turning": "Dreht sich", "Waiting": "Wartet", "Coupled": "Gekuppelt", "Uncoupled": "Entkuppelt" },
  text: "Vorrichtung zum Entkuppeln von Maschinen. Der Zapfen, der an einem Arm der Kurbel (nicht gezeigt) befestigt ist, überträgt Bewegung auf den dargestellten Kurbelarm, wenn der Ring an diesem den Schlitz in der in 176 gezeigten Stellung hat. Wird aber der Ring so gedreht, dass der Schlitz in die in 177 gezeigte Stellung kommt, so geht der Zapfen durch den Schlitz hindurch, ohne die Kurbel zu drehen, an der dieser Ring befestigt ist."
});
