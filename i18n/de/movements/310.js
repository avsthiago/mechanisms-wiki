M507.tr(310, {
  title: "Dreibeinige Schwerkrafthemmung",
  lede: "Ein Gewicht will ein Rad mit drei dünnen Beinen drehen. Zwei hängende Rahmen, Paletten genannt, halten abwechselnd ein Bein an. Das Rad hebt jede Palette ein Stück, und die Palette schiebt dann beim Zurückfallen mit ihrem eigenen Gewicht das Pendel. Das Rad berührt das Pendel nie, darum ist jeder Stoß gleich.",
  alt: "Zwei lange Rahmen hängen nebeneinander an Stiften nahe dem oberen Ende, spreizen sich weiter unten auseinander und biegen sich dann wieder ein, bis sie sich zu beiden Seiten einer Pendelstange treffen. Dazwischen, etwa zwei Drittel weiter unten, sitzt ein kleines Rad mit drei dünnen Beinen und drei Stiften rund um die Mitte. Jeder Rahmen hat einen kleinen dunklen Klotz, auf dem ein Bein ruht, und einen kurzen Arm, der zu den Stiften reicht. Ein langes, flaches Blatt, der Flügel, dreht sich hinter dem Rad.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Drei dünne Beine auf einer Welle. Ein Gewicht, das nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Die beiden Paletten halten abwechselnd ein Bein an. Achte auf das rote Bein." },
    pins: { name: "Hubstifte", note: "Drei Stifte nahe der Mitte des Rads. Beim Drehen des Rads schiebt ein Stift eine Palette ein Stück nach außen und hält sie dort." },
    pallets: { name: "Paletten", note: "Zwei Rahmen, die an Stiften nahe dem oberen Ende hängen. Jeder hat einen dunklen Anschlag für die Beine, einen Arm für die Hubstifte und unten einen Stift, der das Pendel schiebt." },
    pend: { name: "Pendel", note: "Es schwingt zwischen den unteren Stiften der beiden Paletten. Es schiebt jede Palette von ihrem Bein weg und wird vom Gewicht der Palette zurückgeschoben." },
    fly: { name: "Flügel", note: "Ein flaches Blatt auf der Radwelle. Es muss sich durch die Luft schlagen, wenn es sich dreht, darum kann das Rad nicht zu schnell springen und gegen die Anschläge schlagen." }
  },
  controls: { drive: { label: "Zug des Gewichts am Rad", presets: { "0.5": "Schwach", "1": "Mittel", "2": "Stark" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag", jump: "Schrittzeit" },
  how: [
    "Beginne mit der Palette, auf deren Anschlag ein Bein ruht. Das Rad kann sich nicht drehen. Ein grüner Stift nahe der Mitte hält diese Palette ein Stück nach außen geschoben.",
    "Das Pendel schwingt hinaus und trifft den Stift unten an dieser Palette. Es trägt die Palette weiter nach außen, und der Anschlag gleitet vom Bein ab. Das Rad springt weiter. Dabei schiebt ein anderer grüner Stift die andere Palette nach außen, und das nächste Bein landet auf dem Anschlag dieser Palette. Dann schwingt das Pendel zurück, und die erste Palette fällt mit ihm. Ihr Hubstift ist weggewandert, darum fällt sie weiter, als sie getragen wurde. Dieser zusätzliche Fall ist der Stoß, der das Pendel in Schwung hält.",
    "Der Stoß kommt vom Gewicht der Palette, nicht vom Rad. Probiere Schwach aus, dann Stark. Das Rad springt schneller, aber das Pendel schwingt genauso weit wie vorher. Eine solche Uhr geht genau, auch wenn sich der Zug an ihrem Rad ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Hubstifte sind größer und weiter von der Mitte entfernt, als Brown sie zeigt, damit man sie arbeiten sieht. Das Rad sitzt auf der Mittellinie, wo Brown es ein wenig zur Seite zeichnet. Das Pendel hängt vorn, wo Brown es dahinter zeigt. Der Flügel ist kürzer als gezeichnet und am Rad befestigt. Die Sporne an den Enden der Beine, die Rückplatte, die Ruhestifte, das Pendelgewicht, der Sockel und alle Maße sind erfunden. Das Gewicht, das das Rad dreht, fehlt. In diesem Modell reibt nichts. Nur die Luft bremst das Pendel und den Flügel.",
  values: { " a min": " pro Minute" },
  text: "Dreibeinige Schwerkrafthemmung. Das Heben der Paletten, A und B, besorgen die drei Stifte nahe der Mitte des Hemmungsrads, wobei die Paletten um zwei Mittelpunkte nahe dem Aufhängepunkt des Pendels schwingen. Das Hemmungsrad wird durch Anschläge, D und E, an den Paletten gesperrt."
});
