M507.tr(316, {
  title: "Quecksilberpendel",
  lede: "Ein Uhrpendel, dessen Gewicht ein Glasgefäß mit Quecksilber ist. Wärme macht die Stange länger, und das würde die Uhr verlangsamen. Das Quecksilber dehnt sich genau so weit nach oben aus, dass es das ausgleicht.",
  alt: "Das untere Ende eines Pendels. Die Stange endet in einer Mutter, und darunter führt ein Gewindestück durch eine flache Kappe in ein hohes Glasgefäß. Zwei Bänder hängen von der Kappe und halten den Hals des Gefäßes mit Schrauben fest. Das Gefäß ist etwa zu einem Drittel mit Quecksilber gefüllt. Eine rote Linie läuft in der Mitte des Quecksilbers um das Gefäß.",
  parts: {
    rod: { name: "Pendelstange", note: "Eine lange Stahlstange, an einer kurzen Feder aufgehängt. Bei Wärme wird sie etwas länger, und das senkt alles, was an ihr hängt." },
    stirrup: { name: "Mutter und Kappe", note: "Die Mutter wird nach oben oder unten geschraubt, um die Uhr einzustellen. Die Kappe und ihre zwei Bänder halten das Gefäß am Hals." },
    jar: { name: "Glasgefäß", note: "Ein schlichtes Glasgefäß. Es geht mit der Stange nach unten, wenn es warm ist." },
    mercury: { name: "Quecksilber", note: "Ein schweres, flüssiges Metall. Bei Wärme dehnt es sich viel stärker aus als Stahl, darum steigt sein Spiegel im Gefäß." },
    mark: { name: "Mittelmarke", note: "Kein echtes Teil. Die rote Linie zeigt die Mitte des Schwingens an. Achte darauf, wie sie auf gleicher Höhe mit der dunklen Linie auf dem Brett bleibt, während das Gefäß auf und ab geht." }
  },
  controls: { temp: { label: "Temperatur" } },
  readouts: { rod: "Stange länger", hg: "Quecksilber höher", plain: "Einfaches Gewicht" },
  how: [
    "Ändere die Temperatur und achte auf das Gefäß. Bei Wärme wird die Stange länger, und das Gefäß sinkt. Gleichzeitig steigt das Quecksilber im Gefäß. Die rote Linie bleibt auf gleicher Höhe mit der dunklen Linie auf dem Brett.",
    "Ein Pendel hält die Zeit durch seine Länge, gemessen bis zur Mitte seines Gewichts. Ein längeres Pendel schwingt langsamer. Mit einem massiven Gewicht ginge die Uhr an einem warmen Tag etwa 7 Sekunden nach. Hier steigt das Quecksilber doppelt so weit, wie die Stange sinkt, und deshalb bleibt die Mitte des Quecksilbers auf derselben Höhe.",
    "Die wirklichen Änderungen sind viel zu klein, um sie zu sehen, weniger als ein halber Millimeter. Das Modell macht sie viel größer. Probiere 5 °C aus, dann 35 °C, und behalte die rote Linie im Auge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die nur das Gefäßende des Pendels zeigt. Die Stange darüber, ihre Feder, die Halterung und das Rückbrett sind erfunden, und die Stange ist viel kürzer gezeichnet als eine echte. Die Längenänderungen sind weit größer gemacht als die echten, damit man sie sieht. Die Anzeigen sind für eine Stahlstange von etwa einem Meter Länge berechnet, und das Glas gilt als unveränderlich.",
  values: { " s a day": " s pro Tag" },
  text: "Quecksilber-Kompensationspendel. Als Pendelgewicht dient ein Glasgefäß mit Quecksilber. Wenn sich die Pendelstange bei steigender Temperatur der Länge nach ausdehnt, trägt die Ausdehnung des Quecksilbers im Gefäß es darin höher hinauf und hebt so seinen Schwerpunkt im Verhältnis zur Stange gerade genug, um die Ausdehnung der Stange nach unten auszugleichen. Zieht sich die Stange bei sinkender Temperatur zusammen, senkt die Zusammenziehung des Quecksilbers es im Verhältnis zur Stange. So bleibt der Schwingungsmittelpunkt immer an derselben Stelle und die wirksame Länge des Pendels immer gleich."
});
