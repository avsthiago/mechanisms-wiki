M507.tr(267, {
  title: "Reibscheibe mit exzentrischen Armen",
  lede: "Ein Scheibenkranz, der seine Welle nur in einer Richtung antreibt. In der einen Richtung klemmen sich vier Arme innen am Kranz fest, und die Welle dreht sich mit. In der anderen Richtung rutschen die Arme, und die Welle bleibt stehen.",
  alt: "Ein breiter Kranz von vorn gesehen, mit einer vierkantigen Nabe in der Mitte auf der Welle. Von jeder Ecke der Nabe reicht ein gebogener Arm hinaus, dessen breites Ende innen am Kranz anliegt. Kleine Federn drücken die Arme nach außen. Ein Pfeil über dem oberen rechten Teil des Kranzes zeigt im Uhrzeigersinn.",
  parts: {
    rim: { name: "Kranz", note: "Der Kranz der Scheibe. Er dreht sich lose auf der Welle und wird immer angetrieben." },
    hub: { name: "Nabe und Welle", note: "An der Welle befestigt. Sie dreht sich nur, wenn die Arme den Kranz fassen." },
    arms: { name: "Arme", note: "Jeder dreht sich auf einem Stift an einer Ecke der Nabe. Sein gebogenes Ende ist so geformt, dass ein Drehen des Arms nach vorn ihn fester gegen den Kranz drückt." },
    springs: { name: "Federn", note: "Kleine Federn, die das Ende jedes Arms leicht an den Kranz drücken." }
  },
  controls: { dir: { label: "Kranz dreht", options: { against: "Gegen den Pfeil", with: "Mit dem Pfeil" } } },
  readouts: { rim: "Kranz", shaft: "Welle", arms: "Arme" },
  viewLabels: { "3d": "Vorn", side: "Seite", top: "3D" },
  how: [
    "Der Kranz dreht sich lose auf der Welle. Die Nabe ist an der Welle befestigt. Vier Arme hängen an Stiften an den Ecken der Nabe, und Federn drücken ihre gebogenen Enden innen an den Kranz.",
    "Jeder Arm lehnt sich ein wenig von der Geraden nach hinten. Dreht sich der Kranz gegen den Pfeil, zieht er das Ende des Arms nach vorn. Das versucht, den Arm aufzurichten, wozu mehr Platz nötig wäre, als da ist. Also klemmt der Arm fest, und der Kranz nimmt Nabe und Welle mit. Dreht sich der Kranz mit dem Pfeil, zieht er das Ende des Arms zurück. Das kippt den Arm nur weiter, sodass er nicht klemmen kann. Der Kranz gleitet vorbei, und die Welle bleibt stehen.",
    "Probiere Gegen den Pfeil, dann Mit dem Pfeil, und achte auf die Anzeige Welle. Die Arme greifen in der einen Richtung und rutschen in der anderen, sodass sich die Welle nur in eine Richtung dreht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Formen der Arme und der Nabe folgen der Zeichnung nur grob. Die Arbeitsenden der Arme sind so geformt, dass sie sich überall, wo sie berühren, um denselben kleinen Winkel vom Kranz zurücklehnen, der kleiner ist als der Winkel, bei dem sie gleiten würden. Die Federn, der Steg hinter dem Kranz, das Lager und der Sockel sind erfunden. Rutschen die Arme, wird angenommen, dass eine Last auf der Welle sie festhält.",
  values: { "Gripping": "Greifen", "Slipping": "Rutschen" },
  text: "Reibscheibe. Dreht sich der Kranz entgegengesetzt zum Pfeil, so gibt er der Welle Bewegung mittels der drehbar gelagerten exzentrischen Arme; dreht er sich aber in Richtung des Pfeils, so drehen sich die Arme auf ihren Zapfen, und die Welle ist in Ruhe. Die Arme werden durch Federn an den Kranz gehalten."
});
