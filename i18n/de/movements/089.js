M507.tr(89, {
  title: "Exzenter",
  lede: "Eine runde Scheibe sitzt auf einer Welle, aber außerhalb ihrer Mitte. Das nennt man einen Exzenter. Wenn sich die Welle dreht, taumelt die Scheibe herum und schiebt eine Stange hin und her. Dampfmaschinen nutzten das, um ihre Ventile zu öffnen und zu schließen.",
  alt: "Eine runde Scheibe auf einer Welle, außermittig gesetzt, dreht sich in einem Ring, der in zwei verschraubten Hälften um sie geklemmt ist. Eine am Ring angeschraubte Stange läuft nach rechts zu einem kleinen Block, der zwischen zwei Schienen gleitet.",
  parts: {
    disc: { name: "Exzenterscheibe", note: "Eine runde Scheibe, abseits ihrer Mitte auf der Welle befestigt. Der rote Zapfen markiert die Mitte der Scheibe. Achte darauf, wie er um die Welle kreist." },
    strap: { name: "Exzenterring", note: "Ein Ring in zwei Hälften, um die Scheibe verschraubt. Die Scheibe dreht sich darin, der Ring verschiebt und neigt sich also nur." },
    rod: { name: "Exzenterstange", note: "An den Ring geschraubt, beide bewegen sich also als ein Stück. Sie neigt sich ein wenig, während die Scheibe herumgeht." },
    valve: { name: "Gleitstück und Schieberstange", note: "Ein Block, der zwischen zwei festen Schienen gleitet, mit einer geraden Stange auf der anderen Seite. In einer Maschine würde diese Stange den Schieber bewegen." }
  },
  controls: { e: { label: "Versatz der Scheibe", options: { "18": "Klein", "28": "Mittel", "37.5": "Wie gezeichnet" } } },
  readouts: { x: "Weg der Stange", a: "Neigung der Stange" },
  how: [
    "Die Welle dreht sich, und die Scheibe dreht sich mit. Die Scheibe sitzt nicht mittig auf der Welle, ihre Mitte schwingt also auf einem kleinen Kreis herum. Achte auf den roten Zapfen.",
    "Der Ring liegt wie ein lockerer Kragen um die Scheibe. Er kann sich nicht drehen, weil die Stange ihn hält, er folgt also nur der Mitte der Scheibe. Wenn der Zapfen rechts ist, wird die Stange hinausgeschoben. Wenn er links ist, wird sie zurückgezogen. Das funktioniert wie eine Kurbel, aber die Welle kann gerade hindurchgehen.",
    "Die Stange legt einen doppelt so weiten Weg zurück, wie die Mitte der Scheibe von der Welle entfernt ist. Probiere Klein aus, dann Wie gezeichnet, und sieh zu, wie der Weg und die Neigung wachsen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Schienen und der Gleitblock am Ende der Stange, das Lager hinter der Welle, der Sockel und die Größen sind erfunden. Browns Stange läuft über den Rand der Zeichnung hinaus. Die kleineren Versätze wurden zum Vergleichen hinzugefügt.",
  text: "Ein Exzenter, im Allgemeinen auf der Kurbelwelle verwendet, um den Schiebern von Dampfmaschinen die hin- und hergehende geradlinige Bewegung mitzuteilen, und manchmal zum Pumpen verwendet."
});
