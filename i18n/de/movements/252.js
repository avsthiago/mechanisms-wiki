M507.tr(252, {
  title: "Zwei Rollen, durch Schrägschlitze bewegt",
  lede: "Zwei Rollen sitzen nebeneinander in einem geraden Schlitz. Darunter gleitet ein Rahmen mit zwei schrägen Schlitzen auf und ab. Jeder Schrägschlitz schiebt seine Rolle zur Seite, sodass sich die zwei Rollen um gleich viel voneinander entfernen und wieder annähern.",
  alt: "Ein waagerechter geschlitzter Balken mit zwei runden Rollen darin. Darunter gleitet ein dreieckiger Rahmen mit zwei schrägen Schlitzen auf und ab. Ein Stift jeder Rolle läuft in einem Schrägschlitz.",
  parts: {
    frame: { name: "Gleitender Rahmen", note: "Ein dreieckiger Rahmen mit einem schrägen Schlitz in jedem Arm. Eine Stange darunter gleitet in einer Führung auf und ab." },
    guide: { name: "Gerader Schlitz", note: "Ein fester Balken mit einem waagerechten Schlitz. Die Rollenstifte können nur darin entlanggleiten." },
    roller: { name: "Rollen", note: "Achte auf diese zwei. Jede hat einen Stift, der zugleich durch den geraden Schlitz und den Schrägschlitz geht. Der Stift liegt unten im geraden Schlitz, deshalb rollt die Rolle, während sie sich bewegt." }
  },
  controls: { k: { label: "Neigung der Schlitze", options: { a: "Wenig", b: "Wie gezeichnet", c: "Viel" } } },
  speed: { label: "Hübe", unit: " pro Minute" },
  readouts: { f: "Rahmen", g: "Rollen auseinander" },
  how: [
    "Der Rahmen bewegt sich gerade auf und ab. Die Rollen können sich nur nach links und rechts bewegen, weil ihre Stifte im waagerechten Schlitz sitzen. Jeder Stift sitzt außerdem in einem Schrägschlitz im Rahmen.",
    "Steigt der Rahmen, neigen sich die Schrägschlitze zueinander hin und schieben die Stifte auseinander. Sinkt der Rahmen, ziehen die Schlitze die Stifte wieder zusammen. Beide Schlitze sind gleich geneigt, also bewegen sich beide Rollen gleich weit.",
    "Ein stärker geneigter Schlitz schiebt die Rollen bei gleichem Hub des Rahmens weiter. Probiere die drei Schlitzwinkel aus und sieh, wie weit die Rollen auseinanderkommen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Schrägschlitze, die gleitende Stange mit ihrer Führung, der Ständer und die Dicke der Platten sind erfunden. Die Rollenstifte ragen hinter dem Rahmen heraus, damit du sie in den Schlitzen sehen kannst. Die Rollen bleiben bei jeder Einstellung frei voneinander.",
  values: {},
  text: "A und B sind zwei Rollen, die im Schlitz C gleichmäßig hin und her bewegt werden müssen. Das geschieht, indem man das Stück D mit den schräg geschlitzten Armen auf und ab bewegt."
});
