M507.tr(178, {
  title: "Veränderliche Geschwindigkeit für einen Stoßmeißel",
  lede: "Eine Kurbel dreht sich mit gleichmäßiger Geschwindigkeit, aber ihr Gleitstein wird von einem runden Schlitz gehalten, der seitlich neben der Welle liegt. Während sich die Kurbel dreht, wird sie länger und kürzer. Der Werkzeugschlitten bewegt sich langsam, während er schneidet, und schnell auf dem Rückweg, also geht wenig Zeit verloren.",
  alt: "Eine große runde Platte mit einer kreisrunden Nut. Eine lange Schlitzkurbel steht aufrecht auf einer Welle nahe dem Boden der Nut. Ein roter Block gleitet im Kurbelschlitz und in der Nut. Ein Pleuel läuft vom Ende der Kurbel zu einem Werkzeugschlitten ganz links, der zwischen zwei Schienen läuft.",
  parts: {
    crank: { name: "Schlitzkurbel", note: "Eine lange Stange mit einem Schlitz der Länge nach. Sie ist an der Welle befestigt und dreht sich mit gleichmäßiger Geschwindigkeit. Sie ist das einzige angetriebene Teil." },
    block: { name: "Gleitstein", note: "Der rote Block sitzt zugleich im Kurbelschlitz und in der runden Nut. Achte darauf, wie weit er von der Welle entfernt ist, während er herumläuft." },
    slot: { name: "Kreisschlitz", note: "Eine runde Nut in der festen Platte. Ihre Mitte liegt seitlich neben der Welle, also ist der Block auf der einen Seite nah an der Welle und auf der anderen weit von ihr." },
    rod: { name: "Pleuel", note: "Eine lange Stange. Ein Ende ist am Ende der gleitenden Stange auf der Kurbel angestiftet. Das andere Ende zieht den Werkzeugschlitten." },
    slide: { name: "Werkzeugschlitten", note: "Ein Schlitten, der sich zwischen zwei Schienen geradlinig bewegt. Er trägt das Schneidwerkzeug." }
  },
  controls: { e: { label: "Versatz des Schlitzes", presets: { 0: "Keiner", 21: "Klein", 42: "Groß" } } },
  readouts: { x: "Schlitten", s: "Hub" },
  how: [
    "Die Kurbel dreht sich mit gleichmäßiger Geschwindigkeit. Ein roter Block läuft im Kurbelschlitz. Der Block wird auch in einer runden Nut in der festen Platte gehalten. Die Nut liegt nicht in der Mitte der Welle.",
    "Nahe dem Boden der Nut ist der Block dicht an der Welle, also ist die Kurbel dort kurz, und die Stange bewegt sich langsam. Das ist der Schnitthub. Auf der fernen Seite ist der Block weit von der Welle, also ist die Kurbel lang, und die Stange bewegt sich schnell. Das ist der Rücklauf. Die Kurbel selbst ändert nie ihre Drehzahl.",
    "Stell den Versatz auf „Keiner“, und der Block bleibt im gleichen Abstand von der Welle. Probiere dann „Klein“ und „Groß“ aus. Achte auf die Anzeige des Hubs und darauf, wie der Werkzeugschlitten schneller und langsamer wird."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Schlitzkurbel, die runde Nut und den Anfang einer Stange. Die Rückplatte, die Schienen, der Werkzeugschlitten, der Schneidstahl, die Länge der Stange und der Sockel sind erfunden. Die gleitende Stange, die den Stangenstift trägt, ist längs des Kurbelschlitzes gezeichnet. Der Regler für den Versatz wurde zum Vergleich ergänzt.",
  values: { "Cutting": "Schneidet", "Returning": "Rücklauf" },
  text: "Vorrichtung zur Veränderung der Geschwindigkeit des Schlittens, der das Schneidwerkzeug trägt, bei Stoß- und Hobelmaschinen usw. Die Antriebswelle arbeitet durch eine Öffnung in einer festen Scheibe, in der sich ein kreisförmiger Schlitz befindet. Am Ende der Welle sitzt eine Schlitzkurbel. Ein Gleitstück passt in den Schlitz der Kurbel und in den kreisförmigen Schlitz; und am äußeren Ende dieses Gleitstücks ist die Pleuelstange befestigt, die den Schlitten mit dem Schneidwerkzeug bewegt. Dreht sich die Antriebswelle, so wird die Kurbel mitgenommen, und das Gleitstück, das das Ende der Pleuelstange trägt, wird vom kreisförmigen Schlitz geführt, der außermittig zur Welle liegt; wenn sich daher das Gleitstück dem unteren Ende nähert, wird die Länge der Kurbel verkürzt und die Geschwindigkeit der Pleuelstange verringert."
});
