M507.tr(378, {
  title: "Pendelsäge",
  lede: "Ein schweres Gewicht an einer langen Stange schwingt hin und her, wie eine Schaukel. Eine Schnur bindet die Stange an eine Säge, sodass jeder Schwung die Säge ein Stück zieht. Die Säge schneidet einen liegenden Baumstamm mit jedem Zug ein bisschen tiefer ein.",
  alt: "Ein dreibeiniger Ständer hält eine lange schwingende Stange mit einem schweren Gewicht unten. Eine Schnur läuft von der Stange zu einer Bogensäge, die in einem offenen Rahmen hängt. Zwei Seile laufen von der Säge über zwei kleine Rollen am Rahmen zu zwei Gewichten. Unter der Säge liegt ein runder Stamm.",
  parts: {
    pend: { name: "Pendel", note: "Eine Stange, die oben am Ständer schwingt, mit einem schweren Block nahe dem unteren Ende. Sie schwingt in ihrem eigenen gleichmäßigen Takt." },
    saw: { name: "Säge", note: "Eine Bogensäge mit einem Griff an jedem Ende. Sie gleitet hin und her und sinkt, während der Schnitt tiefer wird. Achte auf den roten Griff." },
    rope: { name: "Schnur und Seile", note: "Eine Schnur verbindet die Stange mit der Säge. Zwei Seile halten die Säge von oben und laufen über kleine Rollen zu den Gewichten." },
    weight: { name: "Gewichte", note: "Sie hängen an den Seilen und halten die Säge leicht fest. Sie steigen und sinken, wenn die Säge gleitet." },
    log: { name: "Stamm", note: "Der Stamm, der gesägt wird. Der dunkle Spalt zeigt, wie weit die Säge eingedrungen ist." }
  },
  controls: { len: { label: "Wo der Block an der Stange sitzt", presets: { "120": "Hoch", "150": "Mitte", "170": "Tief" } } },
  readouts: { a: "Ausschlag", n: "Züge", d: "Schnitttiefe" },
  how: [
    "Die Stange schwingt oben am Ständer. Schwingt sie nach rechts, lässt sie die Schnur los. Schwingt sie nach links, zieht sie die Schnur, und die Säge wird mit nach links gezogen. Die Gewichte an den Seilen ziehen die Säge wieder zurück.",
    "Ein Pendel schwingt in einem Takt, der nur davon abhängt, wie lang es ist. Ein längeres Pendel schwingt langsamer. Ein kleiner Stoß bei jedem Schwung hält es in Gang. Hier ist der Stoß eingebaut, also braucht es keinen Menschen. Jeder Zug lässt die Säge ein Stück tiefer beißen.",
    "Schieb den Block an der Stange hinauf, dann hinunter, und zähl die Züge pro Minute. Ein Block weiter oben macht ein kürzeres Pendel. Es schwingt schneller, also macht die Säge mehr Züge, und der Schnitt wird früher tief."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Schwung ist aus der echten Bewegung eines Pendels berechnet, mit einem kleinen eingebauten Stoß bei jedem Schwung an Stelle eines Menschen. Der Ständer, der Rahmen, die Gewichte, die Größen und die Geschwindigkeit des Schnitts sind erfunden. Der Rahmen ist einfacher als in der Zeichnung, und die Säge hängt an Seilen ohne Führungsrahmen darum.",
  values: { " a min": " pro Minute" },
  text: "Säge zum Fällen von Bäumen durch die Bewegung eines Pendels, dargestellt beim Sägen eines liegenden Baumes."
});
