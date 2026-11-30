M507.tr(73, {
  title: "Federantrieb für ein Sperrrad",
  lede: "Ein Rad dreht sich ständig, aber das gezahnte Rad davor rückt bei jeder Umdrehung nur um einen Zahn weiter. Ein federnder Finger am sich drehenden Rad wird von einer starken, festen Feder in die Zähne gedrückt. So entsteht einmal pro Umdrehung ein kleiner, sicherer Schritt.",
  alt: "Eine große runde Scheibe mit einem kleineren gezahnten Rad davor auf derselben Welle. Eine dünne gebogene Feder ist nahe am Rand an der Scheibe befestigt und hat eine hakenförmige Spitze. Eine stärkere gebogene Feder steigt von einem festen Block unten links auf, und ihr Ende liegt in den Zähnen.",
  parts: {
    drive: { name: "Antriebsrad", note: "Die große Scheibe. Sie dreht sich lose auf der Welle und nimmt den federnden Finger mit." },
    wheel: { name: "Sperrrad", note: "Ein Rad mit schrägen Zähnen, ein Sperrrad. Es sitzt fest auf der Welle. Achte darauf, wie der rote Zahn Schritt für Schritt weiterwandert." },
    finger: { name: "Federfinger", note: "Eine dünne gebogene Feder, am Antriebsrad befestigt. Für sich allein bleibt sie frei von den Zähnen. Achte auf ihre hakenförmige Spitze." },
    spring: { name: "Starke Feder", note: "Am Block befestigt. Sie drückt den Finger in die Zähne, wenn er vorbeikommt. Ihr Ende liegt auch in den Zähnen, damit das Rad nicht zurückrutschen kann." }
  },
  controls: { dir: { label: "Antriebsrad drehen", options: { fwd: "Vorwärts", back: "Rückwärts" } } },
  readouts: { turns: "Antriebsrad", teeth: "Sperrrad" },
  how: [
    "Die große Scheibe dreht sich ständig und nimmt den dünnen Federfinger mit. Fast den ganzen Weg herum bleibt die hakenförmige Spitze des Fingers frei von den Zähnen. Das Sperrrad steht still.",
    "Links gleitet der Finger unter die starke Feder. Die starke Feder ist viel steifer, also drückt sie die Spitze des Fingers nach unten in eine Lücke zwischen den Zähnen. Die Spitze schiebt nun einen Zahn weiter, und das Sperrrad dreht sich mit der Scheibe. Sobald die Spitze am Ende der starken Feder vorbei ist, federt der Finger heraus, und das Sperrrad bleibt stehen. Das Ende der starken Feder fällt in die Zähne und hält es dort fest.",
    "Das Sperrrad bewegt sich also bei jeder Umdrehung der Scheibe um einen Zahn. Probiere Rückwärts aus. Die Spitze wird noch immer in die Zähne gedrückt, aber jetzt gleitet sie über die Schrägen, und das Sperrrad bewegt sich gar nicht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte, der Sockel, die Größen und die Zähnezahl sind erfunden. Das Ende der starken Feder ist etwas stärker nach innen gebogen als in der Zeichnung, damit es in den Zähnen ruhen kann. Die Spitze des Fingers ist breit, damit die starke Feder auf sie drücken kann, während der Rest des Fingers dahinter vorbeigeht.",
  values: { " turn": " Umdrehung", " turns": " Umdrehungen", " tooth": " Zahn", " teeth": " Zähne" },
  text: "Am Antriebsrad D ist eine gebogene Feder B befestigt; eine andere Feder C ist an einer festen Stütze angebracht. Wenn sich das Rad D dreht, geht die Feder B unter der starken Feder C hindurch, die sie in einen Zahn des Sperrrades A drückt, das dadurch in Drehung versetzt wird. Wird die Klinkenfeder B beim Austritt aus der starken Feder C freigegeben, so bleibt das Rad A in Ruhe, bis D eine weitere Umdrehung gemacht hat. Die Feder C dient als Anschlag."
});
