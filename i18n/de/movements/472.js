M507.tr(472, {
  title: "Grimshaws Lufthammer",
  lede: "Ein kleiner Hammer, der von Druckluft statt von Dampf bewegt wird. Eine Pumpe füllt das hohle Gestell mit Luft. Ein Schieber lenkt diese Luft abwechselnd über und unter den Kolben des Hammers, so steigt der Hammer und wird nach unten getrieben.",
  alt: "Ein gebogenes Eisengestell auf einem Sockel. Oben läuft eine Welle mit einem Rad entlang. Links bewegt eine Stange von der Welle eine Luftpumpe. Rechts trägt ein Zylinder mit einem Schieberkasten oben einen Hammer über einem Amboss.",
  parts: {
    shaft: { name: "Antriebswelle", note: "Von einem Riemen auf dem großen Rad gedreht. Eine Kurbel an ihrem Ende bewegt die Pumpe, und eine kleine außermittige Scheibe nahe dem anderen Ende bewegt den Schieber." },
    ham: { name: "Kolben und Hammer", note: "Der Kolben gleitet im Zylinder. Der Hammerkopf sitzt am Ende seiner Stange." },
    valve: { name: "Schieber", note: "Ein kleiner Block im Kasten oben auf dem Zylinder. Achte darauf, wie er nach links und rechts gleitet. Er bestimmt, welche Seite des Kolbens die Luft bekommt." },
    cyl: { name: "Zylinder und Schieberkasten", note: "Am Gestell befestigt. Er ist vorn aufgeschnitten, damit du den Kolben und die Luft siehst." },
    pump: { name: "Luftpumpe", note: "Drückt Luft in das hohle Gestell, das sie wie ein Tank speichert." },
    link: { name: "Schieberstangen", note: "Sie tragen das Auf und Ab der außermittigen Scheibe um eine Ecke, damit der Schieber seitwärts gleitet." }
  },
  speed: { label: "Wellengeschwindigkeit" },
  controls: { ps: { label: "Luft im Gestell", presets: { "2": "Niedrig", "3": "Mittel", "4": "Hoch" } } },
  readouts: { hi: "Luft oben", lo: "Luft unten", bl: "Letzter Schlag" },
  closed: "Zylinder und Pumpe",
  how: [
    "Die Pumpe links drückt Luft in das hohle Gestell. Das Gestell hält sie wie ein Tank unter gleichbleibendem Druck. Oben auf dem Zylinder des Hammers gleitet ein kleiner Schieber hin und her, während sich die Welle dreht.",
    "Gleitet der Schieber in eine Richtung, geht Luft aus dem Gestell unter den Kolben und hebt den Hammer. Die Luft darüber entweicht durch das kurze Rohr. Gleitet er zurück, geht Luft nach oben und treibt den Hammer nach unten, während die Luft darunter entweicht. Der Hammer fällt schneller, als es sein eigenes Gewicht allein bewirken würde.",
    "Probiere wenig Luft aus, dann viel Luft. Bei zu wenig Druck kann sich der Hammer kaum selbst heben. Bei mehr steigt er schnell und schlägt viel härter auf. Wähle Geschlossen, um Zylinder und Pumpe so zu sehen, wie sie von außen aussehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Zylinder und Pumpe sind vorn aufgeschnitten. Die Schieberstangen und die Halterung, die ihre Bewegung um eine Ecke führt, die Wellenlager, die Rohre und alle Größen sind erfunden. Das Gestell ist als flache Platte hinter den bewegten Teilen gezeichnet. Die Luft aus dem Gestell erreicht den Schieberkasten geradewegs durch die Rückwand des Kastens, und der Amboss sitzt etwas tiefer als gezeichnet, damit der Hammer Platz zum Schwingen hat. Die Bewegung wird aus der Luft, die auf jede Seite des Kolbens drückt, und dem Gewicht des Hammers berechnet, verlangsamt. Die blauen Punkte zeigen die Luft.",
  values: { " atm": " atm", " m/s": " m/s", "None yet": "Noch keiner" },
  keep: ["atm"],
  text: "Grimshaws Druckluft-Hammer. Der Kopf dieses Hammers ist an einem Kolben A befestigt, der in einem Zylinder B arbeitet, in den Luft wie Dampf in eine Dampfmaschine oberhalb und unterhalb des Kolbens durch einen Schieber oben eingelassen wird. Die Luft kommt aus einem Behälter C im Gestell, der von einer Luftpumpe D gespeist wird, die von einer Kurbel auf der umlaufenden Antriebswelle E angetrieben wird."
});
