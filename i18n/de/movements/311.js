M507.tr(311, {
  title: "Doppelte dreibeinige Schwerkrafthemmung",
  lede: "Ein Gewicht will zwei dreibeinige Räder auf einer Welle drehen. Zwei hängende Rahmen, Paletten genannt, halten abwechselnd ein Bein an. Die Räder heben jede Palette ein Stück, und die Palette schiebt dann beim Zurückfallen mit ihrem eigenen Gewicht das Pendel. Die Räder berühren das Pendel nie, darum ist jeder Stoß gleich.",
  alt: "Zwei lange Rahmen hängen nebeneinander an Stiften oben und wölben sich nach außen wie eine hohe Raute, bis sie sich unten zu beiden Seiten einer Pendelstange wieder treffen. In der Mitte der Raute sitzen zwei Räder mit je drei dünnen Beinen, eines vor den Rahmen und eines dahinter, und drei kleine Stifte rund um ihre Mitte. Jeder Rahmen hat an seiner breitesten Stelle einen kleinen dunklen Klotz, auf dem ein Bein ruht, und einen Arm, der zu den Stiften reicht.",
  parts: {
    front: { name: "Vorderes Rad", note: "Drei dünne Beine auf der Radwelle. Ein Gewicht, das nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Seine Beine werden von der rechten Palette angehalten. Achte auf das rote Bein." },
    back: { name: "Hinteres Rad", note: "Drei weitere Beine auf derselben Welle, genau zwischen die vorderen versetzt. Seine Beine werden von der linken Palette angehalten. Es trägt auch die Hubstifte." },
    pins: { name: "Hubstifte", note: "Drei Stifte zwischen den beiden Rädern. Beim Drehen der Räder schiebt ein Stift eine Palette ein Stück nach außen und hält sie dort." },
    pallets: { name: "Paletten", note: "Zwei Rahmen, die oben an Stiften zwischen den beiden Rädern hängen. Jeder hat einen dunklen Anschlag für die Beine, einen Arm für die Hubstifte und unten einen Stift, der das Pendel schiebt." },
    pend: { name: "Pendel", note: "Es schwingt zwischen den unteren Stiften der beiden Paletten. Es schiebt jede Palette von ihrem Bein weg und wird vom Gewicht der Palette zurückgeschoben." },
    fly: { name: "Flügel", note: "Ein flaches Blatt auf der Radwelle. Es muss sich durch die Luft schlagen, wenn es sich dreht, darum können die Räder nicht zu schnell springen und gegen die Anschläge schlagen." }
  },
  controls: { drive: { label: "Zug des Gewichts an den Rädern", presets: { "0.5": "Schwach", "1": "Mittel", "2": "Stark" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag", jump: "Schrittzeit" },
  how: [
    "Beginne mit der Palette, auf deren Anschlag ein Bein ruht. Die Räder können sich nicht drehen. Ein grüner Stift nahe der Mitte hält diese Palette ein Stück nach außen geschoben.",
    "Das Pendel schwingt hinaus und trifft den Stift unten an dieser Palette. Es trägt die Palette weiter nach außen, und der Anschlag gleitet vom Bein ab. Die Räder springen weiter. Dabei schiebt ein anderer grüner Stift die andere Palette nach außen, und ein Bein des anderen Rads landet auf ihrem Anschlag. Dann schwingt das Pendel zurück, und die erste Palette fällt mit ihm. Ihr Hubstift ist weggewandert, darum fällt sie weiter, als sie getragen wurde. Dieser zusätzliche Fall ist der Stoß, der das Pendel in Schwung hält.",
    "Der Stoß kommt vom Gewicht der Palette, nicht von den Rädern. Probiere Schwach aus, dann Stark. Die Räder springen schneller, aber das Pendel schwingt genauso weit wie vorher. Eine solche Uhr geht genau, auch wenn sich der Zug an ihren Rädern ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Hubstifte sind größer und weiter von der Mitte entfernt, als Brown sie zeigt, damit man sie arbeiten sieht. Das Pendel hängt vorn, wo Brown es dahinter zeigt. Der Flügel ist kürzer als gezeichnet und an den Rädern befestigt. Die Sporne an den Enden der Beine, die Form der Arme, die Rückplatte, die Ruhestifte, das Pendelgewicht, der Sockel und alle Maße sind erfunden. Das Gewicht, das die Räder dreht, fehlt. In diesem Modell reibt nichts. Nur die Luft bremst das Pendel und den Flügel.",
  values: { " a min": " pro Minute" },
  text: "Doppelte dreibeinige Schwerkrafthemmung. Zwei Sperrräder, A, B, C und a, b, c, werden hier mit einem Satz Hubstifte zwischen ihnen verwendet. Die beiden Räder sitzen weit genug auseinander, damit die Paletten dazwischen liegen können. Die Zähne des zuerst genannten Sperrrads werden von einem Haltezahn, D, an der einen Palette angehalten, die des anderen von einem Haltezahn, E, an der anderen Palette."
});
