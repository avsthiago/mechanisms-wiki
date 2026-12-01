M507.tr(501, {
  title: "Quecksilberbarometer",
  lede: "Ein gebogenes Glasrohr hält eine Säule aus Quecksilber, einem schweren, flüssigen Metall. Die Luft, die auf das offene Ende drückt, hält die Säule oben. Drückt die Luft stärker, steigt die Säule, also zeigt das Rohr Wetteränderungen an.",
  alt: "Ein hohes, zu einem J gebogenes Glasrohr. Der lange Schenkel ist oben geschlossen und hat nahe seinem oberen Ende eine Skala. Der kurze Schenkel ist oben offen. Quecksilber füllt den Bogen und steht im langen Schenkel viel höher als im kurzen.",
  parts: {
    tube: { name: "Glasrohr", note: "Ein zu einem J gebogenes Rohr. Die lange Seite ist oben geschlossen, und die kurze Seite ist zur Luft hin offen." },
    mercury: { name: "Quecksilber", note: "Ein flüssiges Metall, mehr als dreizehnmal so schwer wie Wasser. Darüber, oben auf der langen Seite, ist überhaupt keine Luft." },
    scale: { name: "Skala", note: "Striche zum Ablesen der Höhe der Säule, in Zentimetern Quecksilber." }
  },
  controls: { air: { label: "Luftdruck", unit: " hPa", presets: { "700": "Berggipfel", "965": "Sturm", "1013": "Normal", "1040": "Schönwetter" } } },
  readouts: { p: "Luft", h: "Säule" },
  how: [
    "Schau dir die beiden Quecksilberoberflächen an. Die auf der kurzen Seite ist zur Luft hin offen, und die Luft drückt auf sie. Die auf der langen Seite hat nichts über sich, nicht einmal Luft. Also drückt die Luft das Quecksilber um den Bogen herum und die lange Seite hinauf.",
    "Das Quecksilber steigt, bis sein Gewicht dem Druck der Luft die Waage hält. An einem normalen Tag sind das etwa 760 mm Quecksilber, gemessen von der unteren zur oberen Oberfläche. Drückt die Luft stärker, wird die Säule länger, und drückt sie weniger, sinkt die Säule. Fallender Druck bringt oft Regen.",
    "Beide Oberflächen bewegen sich, um gleich viel in entgegengesetzte Richtungen. Also liegen die Striche auf der Skala nur halb so weit auseinander wie echte Zentimeter. Probiere Sturm aus, dann Schönwetter. Dann probiere Berggipfel aus, wo viel weniger Luft über dir ist."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Es ist maßstäblich gezeichnet, also bewegen Wetteränderungen das Quecksilber nur wenig. Das Brett, die Klemmen und die Weite des Rohrs sind erfunden, und das offene Ende ist mit einer Stoffabdeckung gezeigt. Browns Skala ist in Zoll; diese hier ist in Zentimetern.",
  values: {},
  keep: ["hPa"],
  text: "Quecksilberbarometer. Der längere Schenkel des gebogenen Rohrs, an dem die Skala in Zoll angebracht ist, ist oben geschlossen, und der kürzere ist zur Atmosphäre hin offen oder nur mit einem porösen Stoff bedeckt. Die Quecksilbersäule im längeren Schenkel, aus dem die Luft entfernt wurde, wird durch den Druck der Luft auf die Oberfläche im kürzeren Schenkel gehalten und steigt oder fällt, wenn der Druck der Atmosphäre schwankt. Das altmodische Wetterglas besteht aus einem ähnlichen Rohr, das an der Rückseite eines Zifferblatts befestigt ist, und einem Schwimmer, der in den kürzeren Schenkel des Rohrs eingesetzt und durch Zahnstange und Ritzel oder durch Schnur und Rolle mit der Spindel des Zeigers verbunden ist."
});
