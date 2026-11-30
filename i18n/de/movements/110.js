M507.tr(110, {
  title: "Doppelschraube zum Spulen",
  lede: "Eine Walze dreht sich gleichmäßig, und eine Fadenführung gleitet an ihr entlang, erst in eine Richtung und dann zurück. Die Walze hat zwei feine Schraubengewinde, eines in jede Richtung gewickelt. Zwei Halbmuttern greifen abwechselnd hinein, sodass die Führung den Faden gleichmäßig über eine Spule legen kann.",
  alt: "Eine waagerechte Walze zwischen zwei senkrechten Platten. Die linke Hälfte hat ein feines Schraubengewinde, die rechte Hälfte ein anderes, mit einem glatten Stück dazwischen. Unter der Walze trägt eine kippende Spindel zwei Arme mit Halbmuttern, eine oben auf dem linken Gewinde und eine unter dem rechten Gewinde. Am rechten Ende ragt ein Hebel nach oben.",
  parts: {
    roller: { name: "Walze", note: "Eine Stange mit einem feinen Schraubengewinde auf jeder Hälfte. Die linke Hälfte ist in die eine Richtung gewickelt, die rechte in die andere. Der rote Streifen zeigt, wann sie sich dreht." },
    nuts: { name: "Halbmuttern", note: "Zwei Blöcke, die ein Gewinde greifen. Einer sitzt oben auf dem linken Gewinde. Der andere sitzt unter dem rechten Gewinde. Es greift immer nur einer." },
    spindle: { name: "Kippende Spindel", note: "Eine Stange neben der Walze mit zwei Armen und einem Hebel. Kippt man den Hebel, hebt sich eine Halbmutter ab und die andere fällt auf. Die ganze Spindel gleitet weiter, wenn der Griff sie zieht." },
    guide: { name: "Fadenführung", note: "Ein Ring auf einem Pfosten, der mit der Spindel mitfährt. Ein Faden würde durch ihn laufen. Achte darauf, wie er an ein Ende gleitet, wartet und zurückkommt." }
  },
  controls: { stroke: { label: "Länge des Hubs", presets: { "20": "Kurz", "50": "Mittel", "80": "Voll" } } },
  readouts: { turns: "Walze", pos: "Führung" },
  how: [
    "Die Walze dreht sich die ganze Zeit in dieselbe Richtung. Jedes Gewinde funktioniert wie ein festgehaltener Bolzen: Greift eine Mutter hinein, wird die Mutter an der Walze entlanggeschoben. Ein Gewinde in der einen Richtung schiebt die Mutter nach links. Ein Gewinde in der anderen Richtung schiebt sie nach rechts.",
    "Die Spindel hält für jedes Gewinde eine Halbmutter. Kippt der Hebel, fällt eine Halbmutter auf ihr Gewinde und die andere hebt sich ab. Wenn die Führung das Ende ihres Hubs erreicht, kippt der Hebel um. Achte darauf, wie die beiden Halbmuttern tauschen, mit einer kurzen Pause, in der keine greift.",
    "Ein feines Gewinde bewegt die Führung bei jeder Umdrehung nur ein wenig, deshalb wird der Faden gleichmäßig gelegt. Probiere einen kurzen Hub aus, dann den vollen Hub, und achte darauf, wie viele Umdrehungen der Walze jeder braucht."
  ],
  values: { " turns": " Umdrehungen" },
  text: "Gleichförmige Kreisbewegung wird in gleichförmige geradlinige Bewegung verwandelt; verwendet in Spulmaschinen, um den Faden auf die Spulen zu führen. Die Walze ist in zwei Teile geteilt, auf jedem ist ein feines Schraubengewinde geschnitten, das eine als Rechts-, das andere als Linksgewinde. Die Spindel parallel zur Walze hat Arme, die zwei Halbmuttern tragen, die auf die Schrauben passen, eine über und die andere unter der Walze. Wenn eine Halbmutter eingreift, ist die andere außer Eingriff. Drückt man den Hebel nach rechts oder links, wird die Stange dazu gebracht, in beide Richtungen zu wandern."
});
