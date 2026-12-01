M507.tr(413, {
  title: "Einstellbares Reibradgetriebe",
  lede: "Zwei Räder ohne Zähne treiben sich durch Reibung an. Das obere Rad hat einen Gummirand, der zwischen zwei Metallplatten gepresst ist. Ziehst du die Mutter an, quillt der Gummi in die Rille darunter und greift fester zu.",
  alt: "Von der Seite gesehen: ein großes Rad mit einer tiefen V-förmigen Rille und einem Kurbelgriff, darüber ein kleineres Rad, dessen V-förmiger Gummirand in dieser Rille sitzt. Der Gummi wird von einer Mutter am Ende der oberen Welle zwischen zwei Metallplatten gehalten. Beide Wellen laufen zu einem Ständer rechts.",
  parts: {
    low: { name: "Rillenrad", note: "Wird von der Kurbel gedreht. Sein Rand hat eine tiefe V-förmige Rille. Achte auf seinen roten Streifen." },
    plates: { name: "Platten und obere Welle", note: "Zwei Metallplatten halten die Gummischeibe. Die rechte ist an der Welle befestigt, die linke gleitet. Achte auf den roten Streifen auf der linken Platte." },
    rubber: { name: "Gummischeibe", note: "Eine Scheibe aus Gummi mit V-förmigem Rand. Von den Seiten zusammengedrückt wird sie dünner und breiter, der Rand drückt sich also tiefer in die Rille." },
    nut: { name: "Mutter", note: "Auf das Ende der oberen Welle geschraubt. Dreht man sie, schiebt sie die linke Platte hinein und presst den Gummi zusammen." }
  },
  controls: { nut: { label: "Mutter angezogen", unit: " Umdrehungen", presets: { "0": "Lose", "1": "Halb", "2": "Fest" } } },
  readouts: { a: "Rillenrad", b: "Gummirad", s: "Schlupf" },
  how: [
    "Drehst du die Kurbel, dreht sich das Rillenrad. Der Gummirand des oberen Rads sitzt in seiner Rille. Die Reibung zwischen beiden trägt die Drehung nach oben, und das obere Rad dreht sich in die andere Richtung.",
    "Das obere Rad treibt irgendeine Maschine an, und diese Maschine drückt zurück. Presst der Gummi nur leicht an die Seiten der Rille, kann er diese Last nicht tragen. Er rutscht, und das obere Rad dreht sich langsamer, als es sollte. Schraubst du die Mutter fest, wird der Gummi zwischen den Platten gepresst. Er wird breiter, keilt sich fester ins V und greift zu.",
    "Probiere Lose aus, dann Halb, dann Fest, und beobachte die Anzeige des Schlupfs. Drehe dann die Geschwindigkeit hoch: Bei Halb hält der Griff, wenn es langsam geht, und rutscht, wenn es schnell geht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt das obere Rad halb aufgeschnitten, hier ist es ganz gezeigt, damit du es drehen siehst. Der Ständer, der Sockel, die Größen und der Winkel des V sind erfunden. Auch wie fest der Gummi greift und wie stark die Maschine zurückdrückt, ist erfunden und so gewählt, dass man den Schlupf gut sieht. Der Gummi ist rundum rund gezeichnet, in Wirklichkeit würde er sich dort ein wenig abflachen, wo er in die Rille drückt.",
  text: "J. W. Howletts patentiertes einstellbares Reibradgetriebe. Dies ist eine Verbesserung gegenüber dem in Nr. 45 dieser Tafel gezeigten. Das obere Rad A, im Schnitt gezeigt, besteht aus einer Gummischeibe mit V-Rand, die zwischen zwei Metallplatten eingespannt ist. Durch Anziehen der Mutter B, die die Teile zusammenhält, wird die Gummischeibe zu radialer Ausdehnung gebracht, und es kann eine größere Zugkraft zwischen den beiden Rädern erzeugt werden."
});
