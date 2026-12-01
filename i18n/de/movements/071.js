M507.tr(71, {
  title: "Mitnehmer und Stifte mit innerem Sperrkranz",
  lede: "Ein Rad, das sich ständig dreht, bewegt ein zweites Rad bei jeder Umdrehung um einen kleinen Schritt weiter. Zwischen den Schritten liegen zwei Stifte an der Innenseite eines Kranzes am Antriebsrad an, das zweite Rad kann also nicht abdriften. Zähler nutzen solche Schritte.",
  alt: "Zwei Scheiben auf einer aufrechten Platte. Die rechte Scheibe sitzt vor der linken und überlappt sie. Die rechte Scheibe ist durchsichtig und zeigt auf ihrer Rückseite einen erhabenen Ring mit zwei Lücken und einen kurzen Arm. Die linke Scheibe hat einen Kranz kurzer Stifte, und drei davon sitzen innerhalb des Rings.",
  parts: {
    drive: { name: "Antriebsrad", note: "Es dreht sich ständig. Es ist durchsichtig gezeigt, damit du den Kranz und den Arm auf seiner Rückseite sehen kannst." },
    studs: { name: "Stiftrad", note: "Eine Scheibe mit kurzen Stiften, die aus ihrer Fläche ragen. Es bewegt sich immer um einen Stift. Achte auf den roten Stift." },
    tappet: { name: "Mitnehmerarm", note: "An der Rückseite des Antriebsrades befestigt. Einmal pro Umdrehung trifft er den mittleren Stift und schiebt ihn nach unten. Ein solcher Arm heißt Mitnehmer." },
    rim: { name: "Kranz", note: "Ein erhabener Ring auf der Rückseite des Antriebsrades. Zwei Stifte liegen an seiner Innenseite an, das Stiftrad ist also gesperrt. Zwei Lücken im Kranz lassen Stifte hinein und heraus." }
  },
  controls: { n: { label: "Stifte auf dem Rad" } },
  readouts: { t: "Antrieb", s: "Stiftrad" },
  how: [
    "Das Antriebsrad dreht sich ständig. Drei Stifte sitzen innerhalb seines Kranzes. Einmal pro Umdrehung trifft der Arm auf seiner Rückseite den mittleren und schiebt ihn nach unten. Der Stift gleitet am Arm entlang und fällt von dessen runder Spitze ab. Bis dahin hat sich das Stiftrad um genau einen Stift weiterbewegt.",
    "In der übrigen Zeit liegen der obere und der untere Stift an der Innenseite des Kranzes an. Das Stiftrad kann sich in keine Richtung drehen, weil einer von ihnen durch den Kranz nach außen drücken müsste. Die beiden Lücken im Kranz liegen auf beiden Seiten des Arms. Während der Arm schiebt, verlässt der untere Stift den Kranz durch die eine Lücke, und ein neuer Stift kommt durch die andere herein.",
    "Das Stiftrad braucht also so viele Umdrehungen des Antriebs für einen vollen Umlauf, wie es Stifte hat. Probiere 8 Stifte aus, dann 12, und sieh zu, wie der Kranz größer oder kleiner wird, damit er passt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown gibt keine Größen an, deshalb sind die Größen der Räder, des Kranzes, der Lücken und des Arms und die aufrechte Platte, die sie hält, erfunden. Das Antriebsrad ist hier durchsichtig, weil Brown den Kranz mit gestrichelten Linien zeichnet. Der Arm hat eine runde Spitze, damit er jeden Stift sanft loslässt. Für kurze Zeit, während eine Lücke an einem ruhenden Stift vorbeistreicht, hält der Kranz das Rad nur in einer Richtung. Die Wahl von 8 oder 12 Stiften wurde hinzugefügt, um zu zeigen, was sie ändert.",
  values: { " turn": " Umdrehung", " turns": " Umdrehungen", " stud": " Stift", " studs": " Stifte" },
  text: "Der innere Umfang (durch gestrichelte Linien gezeigt) des Kranzes des Antriebsrades B dient als Sperre, an der zwei der Stifte im Rad C anliegen, bis der Mitnehmer A einen der Stifte trifft, worauf der nächste darunter durch die untere Kerbe aus dem Schutzkranz austritt und ein anderer Stift durch die obere Kerbe in den Kranz eintritt."
});
