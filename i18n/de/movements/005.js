M507.tr(5, {
  title: "Riemen mit Spannrolle",
  lede: "Zwei Scheiben sind durch einen Riemen verbunden, der ein wenig zu locker ist. Eine kleine Rolle an einem Hebel lässt sich dagegen drücken. Eingedrückt spannt sie den Riemen, und die obere Scheibe dreht sich. Lässt du los, hängt der Riemen durch, und die obere Scheibe bleibt stehen.",
  alt: "Zwei Riemenscheiben mit Speichen, eine über der anderen, verbunden durch einen offenen flachen Riemen. Links drückt eine kleine Rolle an einem Hebel mit Griff den Riemen nach innen.",
  parts: {
    drive: { name: "Antriebsscheibe", note: "Die untere Scheibe. Ein Motor hält sie ständig in Drehung." },
    driven: { name: "Abtriebsscheibe", note: "Die obere Scheibe. Sie dreht sich nur, wenn der Riemen gespannt ist. Achte auf ihre dunkle Speiche." },
    jockey: { name: "Spannrolle", note: "Eine kleine Rolle an einem Hebel. Drück den Griff, dann presst sie den Riemen nach innen. Achte darauf, wie sie den losen Riemen aufnimmt." },
    belt: { name: "Riemen", note: "Ein flacher Ring aus Leder. Er ist ein wenig zu lang, um von allein straff zu sein. Achte auf die rote Markierung, wie sie herumläuft." }
  },
  controls: { press: { label: "Auf den Griff drücken", presets: { "0": "Loslassen", "0.5": "Halb", "1": "Ganz eingedrückt" } } },
  readouts: { in: "Untere Scheibe", out: "Obere Scheibe", belt: "Riemen" },
  how: [
    "Die untere Scheibe zieht den Riemen herum, und der Riemen zieht die obere Scheibe. Das klappt nur, wenn der Riemen auf beiden Scheiben haftet. Ein loser Riemen gleitet über sie hinweg.",
    "Der Riemen ist ein wenig zu lang gemacht. Wird die kleine Rolle eingedrückt, biegt sie den Riemen nach innen und nimmt die überschüssige Länge auf. Jetzt ist der Riemen gespannt und haftet. Lässt man los, hängt die überschüssige Länge auf der anderen Seite lose herab.",
    "Probiere Loslassen aus, dann Halb, dann Ganz eingedrückt. Bei Halb ist der Riemen noch etwas locker und rutscht, deshalb dreht sich die obere Scheibe langsam. Achte darauf, wie die Ausbuchtung auf der rechten Seite kleiner wird, wenn die Drehzahl steigt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größen, der Rahmen und der Hebel, der die kleine Rolle hält, sind erfunden. Brown zeigt nicht, wo der Hebel gelagert ist. Ein echter loser Riemen hängt auf beiden Seiten durch; hier ist der ganze Durchhang auf der rechten Seite dargestellt.",
  values: { "Tight": "Gespannt", "Slipping": "Rutscht", "Slack": "Locker" },
  text: "Ähnelt 1, mit dem Zusatz einer beweglichen Spannrolle, B. Wird diese Rolle gegen das Band gedrückt, um den Durchhang aufzunehmen, überträgt der Riemen die Bewegung von einer der größeren Scheiben auf die andere; wird sie nicht angedrückt, ist der Riemen so locker, dass er keine Bewegung überträgt."
});
