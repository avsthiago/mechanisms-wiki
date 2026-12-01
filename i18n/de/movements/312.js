M507.tr(312, {
  title: "Bloxams Schwerkrafthemmung",
  lede: "Ein Gewicht will ein großes und ein kleines Rad auf einer Welle drehen. Zwei hängende Arme, Paletten genannt, halten abwechselnd einen Zahn des großen Rads an. Das kleine Rad hebt jede Palette ein Stück, und die Palette schiebt dann beim Zurückfallen mit ihrem eigenen Gewicht das Pendel. Die Räder berühren das Pendel nie, darum ist jeder Stoß gleich.",
  alt: "Ein großes Rad mit neun dünnen Speichen, einem Rand aus geraden Stäben und einem kleinen spitzen Zahn an jeder Ecke. In seiner Mitte sitzt ein kleines Sternrad. Zwei lange Arme hängen an Stiften hoch über dem Rad und spreizen sich zu beiden Seiten davon. Jeder endet in einem kleinen dunklen Klotz neben dem Rand und schickt einen Zweig zum kleinen Rad: der rechte geradewegs hinüber, der linke in einem Haken darunter herum. Eine Pendelstange hängt in der Mitte zwischen zwei Stiften an den Zweigen.",
  parts: {
    wheel: { name: "Großes Rad", note: "Ein Gewicht, das nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Die Anschläge an den beiden Paletten fangen abwechselnd einen seiner neun Zähne auf. Achte auf den roten Zahn." },
    lift: { name: "Kleines Rad", note: "Ein kleines Sternrad auf derselben Welle. Beim Drehen gleitet eine seiner Spitzen an der schrägen Nase einer Palette entlang und schiebt die Palette nach außen." },
    pallets: { name: "Paletten", note: "Zwei Arme, die oben an Stiften hängen. Jeder hat einen dunklen Anschlag für das große Rad, eine schräge Nase für das kleine Rad und einen Gabelstift, der das Pendel schiebt." },
    pend: { name: "Pendel", note: "Es schwingt zwischen den Gabelstiften der beiden Paletten. Es schiebt jede Palette von ihrem Zahn weg und wird vom Gewicht der Palette zurückgeschoben." }
  },
  controls: { drive: { label: "Zug des Gewichts an den Rädern", presets: { "0.5": "Schwach", "1": "Mittel", "2": "Stark" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag", jump: "Schrittzeit" },
  how: [
    "Beginne mit der Palette, auf deren Anschlag ein Zahn des großen Rads ruht. Die Räder können sich nicht drehen. Eine Spitze des kleinen Rads sitzt unter der Nase dieser Palette und hält sie ein Stück nach außen geschoben.",
    "Das Pendel schwingt hinaus und trifft den Gabelstift dieser Palette. Es trägt die Palette weiter nach außen, und der Anschlag gleitet vom Zahn ab. Die Räder springen weiter. Dabei gleitet eine Spitze des kleinen Rads an der Nase der anderen Palette entlang und schiebt sie nach außen, und der nächste Zahn landet auf dem Anschlag dieser Palette. Dann schwingt das Pendel zurück, und die erste Palette fällt mit ihm. Die Spitze, die sie gehalten hat, ist weggewandert, darum fällt sie weiter, als sie getragen wurde. Dieser zusätzliche Fall ist der Stoß, der das Pendel in Schwung hält.",
    "Der Stoß kommt vom Gewicht der Palette, nicht von den Rädern. Probiere Schwach aus, dann Stark. Die Räder springen schneller, aber das Pendel schwingt genauso weit wie vorher. Eine solche Uhr geht genau, auch wenn sich der Zug an ihren Rädern ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das kleine Rad ist größer, als Brown es zeigt, damit man sieht, wie es die Paletten hebt. Die beiden Paletten hängen an zwei nebeneinander sitzenden Stiften, wo Brown einen zeichnet. Die Form der Nasen und Anschläge, die Lage der Gabelstifte, das Pendel, die Rückplatte, die Ruhestifte, der Sockel und alle Maße sind erfunden. Das Gewicht, das die Räder dreht, fehlt. In diesem Modell reibt nichts. Nur die Luft bremst das Pendel und die Räder.",
  values: { " a min": " pro Minute" },
  text: "Bloxams Schwerkrafthemmung. Die Paletten werden abwechselnd vom kleinen Rad gehoben, und das Anhalten besorgen die Anschläge, A und B, am größeren Rad. E und F sind die Gabelstifte, die das Pendel umfassen."
});
