M507.tr(273, {
  title: "Kniehebelstangen",
  lede: "Vier Stangen gleiten in Führungen, und vier Laschen verbinden ihre Enden zu einer Raute. Werden die beiden seitlichen Stangen zusammengeschoben, wird die Raute höher und drückt die obere und die untere Stange auseinander. Ziehst du die seitlichen Stangen auseinander, passiert das Gegenteil.",
  alt: "Eine Raute aus vier Laschen. An jeder Ecke gleitet eine Stange in einer Führung: zwei waagerechte Stangen links und rechts und zwei senkrechte Stangen oben und unten.",
  parts: {
    side: { name: "Seitliche Stangen", note: "Die linke und die rechte Stange. Sie gleiten waagerecht in ihren Führungen und werden geschoben." },
    upright: { name: "Obere und untere Stange", note: "Sie gleiten auf und ab. Sie entfernen sich voneinander, wenn die seitlichen Stangen zusammenkommen." },
    link: { name: "Laschen", note: "Vier gleich lange Stäbe, die die Stangenenden zu einer Raute verbinden." },
    pin: { name: "Stifte", note: "Die vier Gelenke. Achte auf sie: Jedes gleitet geradlinig in der Führung seiner Stange." }
  },
  controls: { shape: { label: "Form der Raute", options: { "54": "Hoch", "45": "Quadrat", "36": "Breit" } } },
  speed: { label: "Stöße", unit: " pro Minute" },
  readouts: { s: "Abstand seitlich", u: "Abstand oben" },
  how: [
    "Die vier Laschen sind alle gleich lang, deshalb bilden die Ecken immer eine Raute. Die seitlichen Ecken können sich nur nach links und rechts bewegen. Die obere und die untere Ecke können sich nur nach oben und unten bewegen.",
    "Bewegen sich die seitlichen Ecken zusammen, muss die Raute höher werden. Dann gehen die obere und die untere Ecke auseinander. Umgekehrt gilt es genauso. Die Wege sind nicht immer gleich lang. Bei einer hohen Raute bewegen sich die obere und die untere Ecke weniger als die seitlichen.",
    "Probiere die drei Formen der Raute aus. Beim Quadrat legen beide Stangenpaare gleich weite Wege zurück. Bei den anderen achte darauf, welches Paar sich mehr bewegt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Führungen, der kreuzförmige Ständer dahinter, die Länge der Stangen und ihr Hub sind erfunden. Die Laschen sind in zwei Lagen gezeichnet, damit sie sich an jedem Stift kreuzen können.",
  values: {},
  text: "Geradlinige in geradlinige Bewegung. Werden die Stangen A und B zusammengebracht, werden die Stangen C und D weiter auseinandergedrückt, und umgekehrt."
});
