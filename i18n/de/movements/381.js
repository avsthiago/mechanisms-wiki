M507.tr(381, {
  title: "Keilzwinge des Tischlers",
  lede: "Zwei Keile werden neben ein Brett getrieben. Sie pressen es fest ans Bett, sodass es nicht rutschen kann, während der Tischler es hobelt. Weder Schraube noch Hebel sind nötig.",
  alt: "Draufsicht auf ein langes Bett mit zwei schrägen Backen am linken Ende. Ein Brett liegt dazwischen, und auf jeder Seite sitzt ein dünner Keil.",
  parts: {
    bed: { name: "Bett und Backen", note: "Das lange Bett und die zwei schrägen Blöcke an seinem Ende. Die Blöcke bewegen sich nicht." },
    wedge: { name: "Keile", note: "Zwei dünne Stücke, die an den schrägen Flächen der Backen entlanggleiten. Achte auf die rote Markierung an jedem, während er hineingeschoben wird." },
    board: { name: "Brett", note: "Das Stück Holz, das gehobelt wird. Es liegt zwischen den Keilen." }
  },
  controls: { w: { label: "Breite des Bretts", options: { "34": "Schmal", "50": "Mittel", "68": "Breit" } } },
  readouts: { st: "Stufe", push: "Keile geschoben" },
  how: [
    "Das Brett gleitet zwischen die zwei Backen. Dann wird auf jeder Seite ein Keil hineingeschoben. Jeder Keil gleitet an der schrägen Fläche einer Backe entlang und rückt dem Brett ein Stück näher.",
    "Ein Keil macht aus einem langen Schub eine kleine, starke Pressung. Der Keil legt einen langen Weg an der Schräge zurück, bewegt sich aber nur ein kurzes Stück auf das Brett zu. Die seitliche Pressung ist viel größer als der Schub. Der Halt bleibt auch bestehen, weil der Keil fest an die Schräge geklemmt ist.",
    "Schau, wie die Keile anhalten, wenn sie das Brett berühren. Probiere schmale, mittlere und breite Bretter aus und sieh, wie weit die Keile jedes Mal gehen müssen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt den Grundriss. Die Höhe der Backen und die Dicke des Bretts sind erfunden. Die Schwalbenschwanzverbindung, die die Backen am Bett hält, und der kleine Schnitt über dem Grundriss sind weggelassen. Die Keile werden von Hand ohne Hammer gezeigt.",
  values: { "Board in": "Brett hinein", "Wedges in": "Keile hinein", "Gripped": "Eingespannt", "Wedges out": "Keile heraus", "Board out": "Brett heraus" },
  text: "Bowerys Tischlerzwinge, Grundriss und Querschnitt. Das längliche Bett hat an einem Ende zwei keilförmige Backen, deren benachbarte Seiten zueinander einen Winkel bilden und von der Oberkante nach innen schwalbenschwanzförmig geschnitten sind, um zwei Keile aufzunehmen, mit denen das zu hobelnde Holzstück oder die Holzstücke festgeklemmt werden."
});
