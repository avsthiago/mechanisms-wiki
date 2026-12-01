M507.tr(464, {
  title: "Heronsbrunnen",
  lede: "Wasser, das man in das obere Gefäß gießt, läuft durch ein Rohr in das untere Gefäß. Es drückt dort die Luft zusammen, und die zusammengedrückte Luft presst Wasser aus dem mittleren Gefäß. Das Wasser schießt als Strahl durch ein Rohr nach oben.",
  alt: "Ein aufgeschnittener Brunnen. Ein weites oberes Gefäß sitzt auf einer runden mittleren Schale und einem langen Sockel. Ein hohes Rohr rechts verbindet das obere Gefäß mit dem Sockel. Ein dünnes Rohr links verbindet den Sockel mit der Schale. Ein Strahlrohr aus der Schale steigt durch das obere Gefäß auf und spritzt Wasser.",
  parts: {
    upper: { name: "Oberes Gefäß", note: "Der offene Behälter, in den du Wasser gießt. Der Strahl fällt wieder hinein." },
    middle: { name: "Mittlere Schale", note: "Sie ist geschlossen und am Anfang voll Wasser. Die zusammengedrückte Luft drückt ihr Wasser durch das Strahlrohr hinauf." },
    lower: { name: "Unteres Gefäß", note: "Es ist geschlossen. Wasser von oben füllt es von unten und drückt die Luft darüber zusammen." },
    pipes: { name: "Rohre", note: "Das weite Rohr rechts führt Wasser nach unten. Das dünne Rohr links führt nur Luft. Das hohe Rohr in der Mitte ist das Strahlrohr." }
  },
  controls: { jet: { label: "Strahlrohr", options: { short: "Kurz", tall: "Hoch" } } },
  speed: { label: "Eingießen", unit: " Becher/min" },
  closed: "Gefäße",
  readouts: { p: "Luftdruck", j: "Strahlhöhe", m: "Mittlere Schale" },
  how: [
    "Wasser, das du in das obere Gefäß gießt, läuft durch das weite Rohr in das untere Gefäß. Dort steigt es und drückt die Luft darüber zusammen. Diese Luft kann nicht entweichen. Sie geht durch das dünne Rohr in die mittlere Schale.",
    "Die gepresste Luft drückt auf das Wasser in der mittleren Schale. Der einzige Ausweg ist das Strahlrohr hinauf, das Wasser schießt also oberhalb des oberen Gefäßes hinaus. Es fällt zurück hinein und läuft wieder hinab. Der Strahl kann nur etwa so hoch steigen wie der Wasserspiegel über dem unteren Gefäß.",
    "Probiere das kurze Strahlrohr aus, dann das hohe. Ein hohes Rohr braucht mehr Druck, der Strahl beginnt also später und ist kürzer. Wähle Geschlossen, um den Brunnen so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die ein Schnittbild ist. Die Größen, das Eingießen und die Art, wie die Luft zusammengedrückt wird, sind vereinfacht und erfunden, der Druck wird aus dem Platz berechnet, den die Luft hat. Ist die mittlere Schale leer, füllt das Modell sie wieder auf und beginnt von vorn.",
  values: { " bar": " bar", " cm": " cm", " %": " %" },
  keep: ["bar"],
  text: "Herons Brunnen. Das Wasser, das in das obere Gefäß gegossen wird, fließt durch das Rohr rechts in das untere; wird auch das mittlere Gefäß gefüllt und mehr Wasser in das obere gegossen, so treibt die eingeschlossene Luft in den Hohlräumen über dem Wasser im unteren und im mittleren Gefäß und im Verbindungsrohr links, die zusammengedrückt wird, durch ihre Federkraft einen Strahl durch das mittlere Rohr nach oben."
});
