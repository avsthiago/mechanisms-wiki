M507.tr(477, {
  title: "Membran-Kondenstopf",
  lede: "Dampf in einer Heizleitung wird langsam zu Wasser, und das Wasser muss abgelassen werden. Dieser Kasten lässt das Wasser hinaus, hält aber den Dampf zurück. Ein geschlossenes, mit Flüssigkeit gefülltes Ventil dehnt sich aus, wenn Dampf es erreicht, und zieht sich zusammen, wenn Wasser es erreicht.",
  alt: "Ein runder Kasten, in der Mitte aufgeschnitten, mit einem Rohr, das oben hereinkommt, und einem, das unten hinausgeht. Innen hängt ein hohles Ventil mit einem langen Schaft im oberen Rohr. Sein weiter Boden ist eine dünne gewölbte Haut, die auf einem Steg über dem Auslass ruht.",
  parts: {
    box: { name: "Kasten", note: "Wasser und Dampf kommen durch das obere Rohr herein und verlassen ihn durch das Rohr unten. Der Ring unter dem oberen Rohr ist der Sitz, an dem sich das Ventil schließt." },
    valve: { name: "Hohles Ventil", note: "Fest verschlossen und mit Flüssigkeit gefüllt. Sein langer Schaft reicht in das obere Rohr hinauf, wo er spürt, ob Dampf oder Wasser da ist." },
    skin: { name: "Biegsamer Boden", note: "Eine dünne Haut, die den Boden des Ventils verschließt und auf dem Steg über dem Auslass ruht. Achte darauf, wie sie sich nach unten wölbt, wenn sich die Flüssigkeit erwärmt, und das Ventil hebt." },
    bar: { name: "Steg", note: "Eine Brücke über der Mündung des Auslassrohrs. Das Ventil steht darauf, und das Wasser läuft daran vorbei hinaus." }
  },
  controls: { cond: { label: "Wasser, das in den Leitungen entsteht", options: { little: "Wenig", lots: "Viel" } } },
  readouts: { g: "Ventil", t: "Flüssigkeit" },
  closed: "Kasten",
  how: [
    "Oben kommt Dampf herein. Solange Dampf den Kasten füllt, wird das Ventil gegen den Ring gedrückt, und nichts kann hinaus. Wasser, das hereinkommt, sammelt sich im oberen Rohr um den Schaft des Ventils. Sieh zu, wie es steigt.",
    "Die im Ventil eingeschlossene Flüssigkeit dehnt sich aus, wenn sie heiß ist, und zieht sich zusammen, wenn sie abkühlt. Heiß wölbt sie den dünnen Boden nach unten auf den Steg und hebt das Ventil in den Verschluss. Wasser ist kühler als Dampf, so zieht sich die Flüssigkeit zusammen, wenn sich Wasser um den Schaft sammelt. Das Ventil sinkt, und das Wasser läuft daran vorbei und unten hinaus. Folgt wieder Dampf, erwärmt sich das Ventil und schließt erneut.",
    "Probiere wenig Wasser aus, dann viel. Sieh, wie oft das Ventil öffnet. Wähle Geschlossen, um den Kondenstopf so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die vordere Hälfte ist weggeschnitten, damit man hineinsieht, wie im Stich. Die Wölbung der unteren Haut und die Bewegung des Ventils sind viel größer als bei einem echten Topf, damit man sie sieht. Die Temperaturen, Zeiten und Größen sind erfunden. Die Punkte zeigen den Dampf und das Wasser.",
  values: { " mm": " mm", " °C": " °C" },
  text: "Kondenstopf zum Einschließen von Dampf, der aber das Entweichen von Wasser aus Dampfschlangen und Heizkörpern ermöglicht (Patent von Hoard & Wiggin). Er besteht aus einem Kasten, der bei A mit dem Ende der Schlange oder dem Abflussrohr verbunden ist, einen Auslass bei B hat und mit einem hohlen Ventil D versehen ist, dessen Boden aus einer biegsamen Membran besteht. Das Ventil ist mit Flüssigkeit gefüllt und luftdicht verschlossen, und seine Membran ruht auf einer Brücke über dem Auslassrohr. Die Anwesenheit von Dampf im äußeren Kasten erhitzt das Wasser im Ventil so, dass sich die Membran ausdehnt und das Ventil an den Sitz a, a hebt. Sich ansammelndes Kondenswasser senkt die Temperatur des Ventils; und da sich die Flüssigkeit im Ventil zusammenzieht, lässt die Membran das Ventil sinken und das Wasser ab."
});
