M507.tr(100, {
  title: "Kurbelschleife mit Schnellrücklauf",
  lede: "Eine runde Kurbel dreht sich mit gleichbleibender Geschwindigkeit, und ihr Zapfen gleitet in einem langen Schlitz in einem schwingenden Arm. Der Arm schiebt einen Stößel langsam nach unten und zieht ihn schnell wieder hoch. Eine Shapingmaschine schneidet beim langsamen Hub und verliert auf dem Rückweg möglichst wenig Zeit.",
  alt: "Eine Kurbelscheibe links unten mit einem roten Zapfen, der im langen Schlitz eines Arms gleitet. Der Arm schwingt auf einem Drehpunkt rechts. Eine Lasche hängt am kurzen Ende des Arms und trägt einen senkrechten Stößel. Der Stößel gleitet zwischen zwei Schienen über einem Metallblock.",
  parts: {
    crank: { name: "Kurbel", note: "Eine Scheibe mit einem kurzen Arm. Sie dreht sich mit gleichbleibender Geschwindigkeit und ist das einzige angetriebene Teil." },
    pin: { name: "Kurbelzapfen", note: "Der rote Zapfen am Ende des Kurbelarms. Er gleitet im Schlitz entlang. Achte darauf, wie er im Kreis läuft, und sieh, wie schnell der Stößel auf jeder Seite ist." },
    arm: { name: "Arm mit Schlitz", note: "Ein langer Arm mit einem Schlitz. Er schwingt auf seinem Drehpunkt und zeigt immer auf den Zapfen. Der Zapfen gleitet dabei im Schlitz auf und ab." },
    link: { name: "Lasche", note: "Eine Stange, die das kurze Ende des Arms mit dem Stößel verbindet." },
    ram: { name: "Stößel", note: "Er gleitet zwischen zwei Schienen auf und ab. Das Werkzeug an seinem Ende schneidet beim langsamen Hub den Block darunter." }
  },
  controls: { r: { label: "Länge der Kurbel", presets: { "30": "Kurz", "55": "Mittel", "72": "Lang" } } },
  readouts: { x: "Stößel", s: "Hub", v: "Geschwindigkeit" },
  how: [
    "Die Kurbel dreht sich mit gleichbleibender Geschwindigkeit. Ihr roter Zapfen gleitet im Schlitz entlang und zieht den Arm von Seite zu Seite. Das kurze Ende des Arms bewegt den Stößel über die Lasche auf und ab.",
    "Der Zapfen verbringt den größten Teil jeder Umdrehung auf der fernen Seite der Kurbel, weg vom Drehpunkt. Dort braucht er lange, um den Arm zu schwenken. Das ist der langsame Schneidehub. Nur ein kurzer Teil jeder Umdrehung liegt auf der nahen Seite. Dort schwingt der Arm schnell, und der Stößel schnellt zurück. Die Kurbel ändert nie ihre Geschwindigkeit, nur der Arm.",
    "Eine längere Kurbel lässt den Arm weiter schwingen und macht die beiden Hübe ungleicher. Probiere Kurz aus, dann Lang, und achte darauf, wie sich die Anzeige der Geschwindigkeit zwischen den beiden Hüben ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die Kurbel, den Arm mit Schlitz und den Anfang einer Stange. Die Maße, die Rückplatte, die Lasche, der Stößel, seine Schienen und der Metallblock sind erfunden. Der Stößel ist senkrecht gezeichnet, damit die Lasche ihn gerade schiebt. Eine echte Shapingmaschine legt ihn auf die Seite. Die kürzere und die längere Kurbel wurden zum Vergleich hinzugefügt.",
  values: { "Returning": "Rücklauf", "Cutting": "Schneiden" },
  text: "Kurbelbewegung mit Schnellrücklauf, anwendbar bei Shapingmaschinen."
});
