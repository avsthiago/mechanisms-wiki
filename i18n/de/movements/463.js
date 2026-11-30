M507.tr(463, {
  title: "Selbsttätiges Wehr",
  lede: "Ein Damm quer durch einen Bach, aus zwei angelenkten Brettern, die sich bei Hochwasser von selbst öffnen. Steigt das Wasser zu hoch, kippen sie um und lassen es am Boden hinausschießen, wobei es den Schlamm wegspült. Sinkt es wieder, schließen sie sich.",
  alt: "Seitlicher Schnitt durch einen Bach, der von links nach rechts fließt. Ein hohes Brett steht auf einem Stift quer im Bach, mit einer kleinen Kerbe oben, und ein niedrigeres Brett steht davor, flussaufwärts, auf einem eigenen Stift, ihre Kanten überlappen sich. Links steht tiefes Wasser, rechts flaches.",
  parts: {
    upper: { name: "Oberes Brett", note: "Das große Brett. Sein Stift liegt unter seiner Mitte, so dreht das Wasser weiter oben es mit der Oberkante flussabwärts. Achte auf den roten Stift." },
    lower: { name: "Unteres Brett", note: "Das kurze Brett unten. Seine Oberkante drückt auf das obere Brett und hilft, es geschlossen zu halten. Kippt das obere Brett, schiebt es dieses in die andere Richtung." },
    mud: { name: "Schlamm", note: "Schlamm, den der Bach am Boden ablagert, solange das Wehr zu ist. Das Wasser, das am Boden entlangschießt, trägt ihn fort." }
  },
  controls: { q: { label: "Wasser im Fluss", presets: { "100": "Normal", "450": "Hochwasser" } } },
  speed: { label: "Zeitgeschwindigkeit" },
  readouts: { h: "Wasser", g: "Neigung", m: "Schlamm" },
  how: [
    "In einem normalen Bach stehen die beiden Bretter aufrecht und halten das Wasser zurück. Das Wasser fließt durch die Kerbe oben im oberen Brett ab. Der Schlamm setzt sich langsam am Boden vor dem Wehr ab.",
    "Jedes Brett dreht sich auf einem Stift etwas unterhalb seiner Mitte. Wasser drückt umso stärker, je tiefer es ist, der meiste Druck liegt also weit unten, und das obere Brett bleibt zu. Steigt das Wasser über die Oberkante, wirkt über dem Stift mehr Druck als darunter. Das obere Brett kippt um und schiebt das untere in die andere Richtung. Am Boden öffnet sich ein Spalt, das Wasser schießt hinaus und spült den Schlamm weg. Sinkt das Wasser, gewinnt der Druck weit unten, und beide schließen sich.",
    "Stelle das Wasser auf Hochwasser und sieh zu, wie der Pegel steigt, bis die Bretter kippen. Gehe dann zurück auf Normal und sieh, wie sie sich schließen."
  ],
  note: "Dieses Modell ist nach Browns Beschreibung und seinen beiden Zeichnungen nachgebaut, die das Wehr geschlossen und offen zeigen. Die Stifte, die Wand, die sie hält, die Anschlagstifte, die Wassertiefe unterhalb des Wehrs und der Schlamm sind erfunden. Die Bretter gelten als gerade so schwimmfähig, dass ihr eigenes Gewicht nicht zählt. Jede Drehung wird aus dem Wasserdruck auf beide Seiten beider Bretter berechnet. Wie schnell sich der Teich füllt, ist so gewählt, dass man die Veränderung beobachten kann.",
  values: { " m": " m", " cm": " cm" },
  text: "Selbsttätiges Wehr und Spülschütz. Zwei Flügel drehen sich auf Zapfen unterhalb der Mitten; der obere Flügel ist viel größer als der untere und dreht sich in Richtung der Strömung, während sich der untere gegen sie dreht. Die Oberkante des unteren Flügels überlappt die Unterkante des oberen und wird durch den Wasserdruck gegen sie gedrückt. Bei gewöhnlichem Zustand des Bachs halten die entgegengesetzten Drücke das Wehr senkrecht und geschlossen, wie in der linken Abbildung, und das Wasser fließt durch die Kerbe im oberen Flügel; steigt das Wasser aber über den gewöhnlichen Stand, überwindet der Druck oben, wegen der größeren Fläche und des Hebelarms, den Widerstand unten, der obere Flügel dreht sich um und schiebt den unteren zurück, verringert die Hindernisse und öffnet am Grund einen Durchlass, damit sich Ablagerungen absetzen können."
});
