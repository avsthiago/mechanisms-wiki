M507.tr(246, {
  title: "Pantograph",
  lede: "Vier gelenkig verbundene Stäbe lassen dich eine Zeichnung in anderer Größe abzeichnen. Du fährst die Umrisse mit einem Punkt nach, und ein Stift zeichnet dieselbe Form größer. Zeichner benutzen ihn, um Pläne zu vergrößern oder zu verkleinern.",
  alt: "Vier gelenkig verbundene Stäbe bilden eine Raute. Ein langer Stab ist unten links an einem festen Punkt gehalten, und der andere trägt an seinem oberen linken Ende einen Stift. An der linken Ecke der Raute sitzt eine Nachfahrspitze. Ein kleiner Stern wird mit der Spitze nachgefahren, und der Stift zeichnet einen größeren Stern.",
  parts: {
    bars: { name: "Vier Stäbe", note: "Vier Stäbe, durch Stifte verbunden, bilden eine Raute, die ihre Form ändern kann. Gegenüberliegende Seiten bleiben immer parallel." },
    fixed: { name: "Fester Punkt", note: "Ein Pfosten, der am Brett festgeschraubt ist. Der ganze Rahmen schwingt um ihn, und er bewegt sich nie." },
    slide: { name: "Schieber", note: "Ein Schieber hält den festen Punkt, einer den Stift. Jeder lässt sich an seinem Stab verschieben, um die Größe der Kopie zu ändern." },
    tracer: { name: "Nachfahrspitze", note: "Du führst diese Spitze an den Umrissen entlang, die du kopieren willst. Die dunkle Linie zeigt, wo sie schon war." },
    pencil: { name: "Stift", note: "Achte auf die rote Linie. Sie zeichnet dieselbe Form wie die Nachfahrspitze, nur größer." }
  },
  controls: { k: { label: "Größe der Kopie", options: { "1.5": "1,5-fach", "2": "2-fach", "3": "3-fach" } } },
  readouts: { k: "Größe der Kopie", t: "Weg der Spitze", p: "Weg des Stifts" },
  how: [
    "Fahr mit der Nachfahrspitze den kleinen Stern nach. Der Stift zeichnet an seinem eigenen Platz denselben Stern, nur größer. Die dunkle Linie zeigt, wo die Spitze war, und die rote Linie ist das Werk des Stifts.",
    "Die vier Stäbe bilden immer eine Raute mit parallelen Gegenseiten. Dadurch liegen der feste Punkt, die Nachfahrspitze und der Stift immer auf einer Geraden. Der Stift bleibt doppelt so weit vom festen Punkt entfernt wie die Nachfahrspitze, also ist jede Linie, die er zeichnet, doppelt so lang.",
    "Verschiebe den festen Punkt und den Stift an ihren Stäben, um das zu ändern. Probiere 1,5-fach, dann 3-fach, und vergleiche die Größe des roten Sterns mit dem dunklen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Brett, das Papier, der Stern und die Dicke der Stäbe sind erfunden. Die Stäbe sind für jede Einstellung nur gerade so lang gezeichnet, und sie liegen in zwei Lagen, damit sich die Gelenke drehen können. Die Schieber bewegen sich von selbst, wenn du eine neue Größe wählst.",
  values: { " times": "-fach" },
  text: "Stellt einen Pantographen zum Kopieren, Vergrößern und Verkleinern von Plänen usw. dar. Ein Arm ist am festen Punkt C befestigt und dreht sich um ihn. B ist eine Nachfahrspitze aus Elfenbein, und A der Bleistift. Ist er so angeordnet, wie gezeigt, und fährt man die Linien eines Plans mit der Spitze B nach, so gibt der Bleistift ihn in doppelter Größe wieder. Verschiebt man den Schieber am festen Punkt C und den Schieber mit dem Bleistift an ihren jeweiligen Armen, so ändert sich das Verhältnis, in dem der Plan nachgezeichnet wird."
});
