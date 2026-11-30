M507.tr(488, {
  title: "Schiffsschraube",
  lede: "Zwei verdrehte Blätter auf einer Welle am Heck eines Boots. Jedes Blatt ist ein kurzes Stück eines Schraubengewindes. Beim Drehen schraubt es sich durchs Wasser nach vorn, wie eine Schraube in einer Mutter, und schiebt das Boot voran.",
  alt: "Ein Propeller mit zwei breiten Blättern auf einer waagerechten Welle, von der Seite gesehen. Blaue Punkte strömen von links nach rechts an ihm vorbei und werden dahinter schneller.",
  parts: {
    blades: { name: "Blätter", note: "Zwei breite Blätter, jedes eine Scheibe aus einem Schraubengewinde. Ihre Schräge drückt das Wasser beim Drehen nach hinten." },
    hub: { name: "Nabe", note: "Der dicke Wulst, der die Blätter auf der Welle hält. Achte auf den roten Streifen, um ihm im Kreis zu folgen." },
    shaft: { name: "Welle", note: "Tritt am Heck aus dem Boot aus. Die Maschine dreht sie." }
  },
  controls: { pitch: { label: "Steigung", options: { "200": "Fein", "330": "Wie gezeichnet", "520": "Grob" } } },
  readouts: { p: "Vorschub pro Umdrehung", v: "Boot" },
  viewLabels: { side: "Von vorn" },
  how: [
    "Schau dir ein Blatt an. Es ist nicht flach, sondern verdreht, wie eine abgeschnittene Windung einer Schraube. Während sich die Welle dreht, streichen die schrägen Flächen durchs Wasser und schieben es nach hinten, nach rechts. Achte darauf, wie die Punkte hinter den Blättern schneller werden.",
    "Eine Schraube in einer Mutter rückt bei jeder Umdrehung um einen Gewindegang vor. Der Propeller versucht dasselbe im Wasser, also sollte jede Umdrehung das Boot um eine Windung des Blatts voranbringen. Diese Strecke heißt Steigung. Das Wasser gibt ein wenig nach, also kommt das Boot etwas weniger weit. Diesen Verlust nennt man Schlupf.",
    "Probiere eine grobe Steigung aus. Die Blätter stehen steiler, also bringt jede Umdrehung das Boot weiter, aber jede Umdrehung ist für die Maschine mehr Arbeit. Eine feine Steigung lässt sich leicht drehen, bringt das Boot aber weniger voran. Vergleiche, wie schnell die Punkte davonziehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Größen und die genaue Krümmung der Blätter sind erfunden. Die Strömung folgt einer einfachen Regel: Das Wasser erreicht die Blätter mit der Geschwindigkeit der Schraube und verlässt sie schneller, als es kam. Der Schlupf ist auf ein Viertel gesetzt.",
  values: {},
  text: "Schiffsschraube. Die Blätter sind Abschnitte eines Schraubengewindes, und ihre Umdrehung im Wasser hat dieselbe Wirkung wie das Arbeiten einer Schraube in einer Mutter, wobei eine Bewegung in Richtung der Achse entsteht und so das Schiff angetrieben wird."
});
