M507.tr(499, {
  title: "Bourdonrohr-Manometer",
  lede: "Ein gebogenes Metallrohr versucht sich zu strecken, wenn der Druck in ihm steigt. Seine beiden freien Enden spreizen sich ein wenig. Laschen, ein Zahnhebel und ein kleines Zahnrad machen aus dieser kleinen Bewegung einen großen Ausschlag des Zeigers.",
  alt: "Ein rundes Manometer von vorn gesehen. Ein flaches, fast zu einem Ring gebogenes Metallrohr ist oben gehalten. Seine beiden freien Enden unten ziehen an zwei Laschen, die mit einem Zahnhebel verbunden sind, der ein kleines Zahnrad mit einem langen Zeiger über einer gebogenen Skala dreht.",
  parts: {
    tube: { name: "Gebogenes Rohr", note: "Ein flaches Rohr, an beiden Enden verschlossen und oben gehalten. Druck im Inneren lässt es sich strecken, also spreizen sich seine Enden." },
    sector: { name: "Laschen und Zahnhebel", note: "Jedes Ende des Rohrs zieht an einer Lasche. Die Laschen drehen einen Hebel mit Zähnen an seinem oberen Ende, ein Segment genannt." },
    pinion: { name: "Kleines Zahnrad und Zeiger", note: "Das Segment dreht dieses kleine Zahnrad, Ritzel genannt, und der Zeiger sitzt fest auf seiner Spindel. Achte auf den roten Zeiger." },
    dial: { name: "Skala", note: "Von 0 bis 10 bar beschriftet. Ein bar ist etwa der Druck der Luft um uns herum." },
    case: { name: "Gehäuse", note: "Hält alles. Der Druck kommt durch den Stutzen unten herein, und ein dünnes Rohr dahinter führt ihn hinauf zum Rohr." }
  },
  controls: { p: { label: "Druck", unit: " bar", presets: { "0": "Keiner", "5": "Halb", "10": "Voll" } } },
  readouts: { p: "Druck", a: "Zeiger" },
  how: [
    "Das Rohr ist flach, nicht rund, und fast zu einem Ring gebogen. Oben ist es fest gehalten, und beide Enden sind frei. Wird Dampf oder Wasser eingelassen, versucht der Druck, das flache Rohr rund zu machen. Ein flaches Rohr, das runder wird, wird auch gerader, also öffnet sich der Ring, und seine Enden spreizen sich.",
    "Die Enden bewegen sich nur wenig. Jedes zieht an einer Lasche. Eine Lasche zieht am oberen Ende des Zahnhebels und die andere an seinem unteren, also drehen beide ihn in dieselbe Richtung. Die Zähne sind weit vom Drehstift des Hebels entfernt und drehen ein viel kleineres Zahnrad. Also schwingt der Zeiger viel weiter, als sich die Enden des Rohrs bewegen.",
    "Fällt der Druck, rollt sich das federnde Metall zurück, und der Zeiger kehrt zurück. Bewege den Druck von Keiner auf Voll und achte auf den Abstand zwischen den Enden des Rohrs."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Enden eines echten Rohrs bewegen sich etwa einen Millimeter; hier bewegen sie sich viele Male mehr, damit du es sehen kannst. Das Rohr hinter dem gebogenen Rohr, die Größen, die Zähnezahl und die Skala von 0 bis 10 bar sind erfunden.",
  values: {},
  keep: ["bar"],
  text: "Aneroid-Manometer, bekannt als „Bourdon-Manometer“, nach dem Namen seines Erfinders, eines Franzosen. B ist ein gebogenes, an seinen Enden verschlossenes Rohr, das bei C, der Mitte seiner Länge, befestigt ist und freie Enden hat. Der Druck von Dampf oder einer anderen Flüssigkeit, die in das Rohr eingelassen wird, strebt je nach seiner Stärke mehr oder weniger danach, es zu strecken. Die Enden des Rohrs sind mit einem gezahnten Segmentstück verbunden, das mit einem Ritzel auf der Spindel eines Zeigers kämmt, der den Druck auf einem Zifferblatt anzeigt."
});
