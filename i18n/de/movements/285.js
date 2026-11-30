M507.tr(285, {
  title: "Reitstock einer Drehbank",
  lede: "Das ist der verschiebbare Kopf einer Drehbank. Dreh das Handrad, und eine Schraube dreht sich darin. Die Schraube schiebt die Pinole mit ihrer Spitze hinein oder hinaus. Die Spitze hält das Ende des Werkstücks, das gedreht wird.",
  alt: "Der Reitstock einer Drehbank, aufgeschnitten. Ein Handrad rechts dreht eine lange Schraube. Die Schraube läuft in einer hohlen Pinole mit einer Spitze am linken Ende.",
  parts: {
    wheel: { name: "Handrad", note: "Du drehst es an seinem Griff. Es sitzt fest auf der Schraube, deshalb dreht sich die Schraube mit." },
    screw: { name: "Schraube", note: "Eine lange Schraube, die sich auf der Stelle dreht und nicht gleiten kann. Ihr Gewinde zieht an der Mutter in der Pinole." },
    spindle: { name: "Pinole", note: "Ein hohles Rohr mit einer Mutter im inneren Ende. Sie kann sich nicht drehen, deshalb lässt die Mutter sie an der Schraube entlanggleiten." },
    centre: { name: "Körnerspitze", note: "Der Kegel am Ende der Pinole. Er hält das Werkstück. Sieh zu, wie er hinaus- und hineinwandert." }
  },
  controls: { dir: { label: "Dreh das Rad zum", options: { out: "Ausdrehen", in: "Eindrehen" } } },
  speed: { label: "Geschwindigkeit des Handrads", unit: " U/min" },
  closed: "Gussgehäuse",
  readouts: { t: "Gemachte Umdrehungen", s: "Spitze draußen" },
  how: [
    "Das Handrad sitzt fest auf einer Schraube. Die Schraube kann sich drehen, aber nicht gleiten. Die Pinole ist ein hohles Rohr mit einer Mutter im inneren Ende, und die Mutter greift in das Gewinde der Schraube.",
    "Die Pinole ist so gehalten, dass sie sich nicht drehen kann. Dreht sich die Schraube, muss die Mutter an ihr entlanggleiten, und die ganze Pinole gleitet mit. Eine Umdrehung des Rades bewegt die Pinole nur einen kleinen, festen Weg. Deshalb kannst du die Spitze sehr genau einstellen.",
    "Wähle Ausdrehen und sieh zu, wie die rote Spitze hinauswandert. Wähle dann Eindrehen. Die Pinole hält an jedem Ende ihres Wegs an, deshalb hält auch das Rad an. Wähle Geschlossen, um den Reitstock so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die vordere Hälfte des Gussteils ist aufgeschnitten, damit du hineinsehen kannst, wie im Bild. Die Klemme oben und der Klemmbolzen unten sind gezeichnet, bewegen sich aber nicht. Das Bett, die Art, wie die Pinole am Drehen gehindert wird, die Speichen des Handrads und alle Größen sind erfunden.",
  values: { " turns": " Umdrehungen" },
  text: "Der bewegliche Kopf einer Drehbank. Durch Drehen des Rades nach rechts wird die Bewegung auf die Schraube übertragen, die eine geradlinige Bewegung der Pinole erzeugt, in deren Ende die Spitze befestigt ist."
});
