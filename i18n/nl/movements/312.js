M507.tr(312, {
  title: "Bloxams zwaartekrachtechappement",
  lede: "Een gewicht probeert een groot wiel en een klein wiel op één as te laten draaien. Twee hangende armen, paletten genoemd, houden om beurten een tand van het grote wiel tegen. Het kleine wiel tilt elk palet een stukje op, en het palet duwt de slinger dan met zijn eigen gewicht terwijl het terugvalt. De wielen raken de slinger nooit aan, dus elke duw is even groot.",
  alt: "Een groot wiel met negen dunne spaken, een rand van rechte staafjes en een kleine puntige tand op elke hoek. In het midden zit een klein sterrad. Twee lange armen hangen aan pennen hoog boven het wiel en spreiden uiteen naar weerszijden. Elk eindigt in een klein donker blokje naast de rand en stuurt een zijtak naar het kleine wiel: de rechter recht naar binnen, de linker in een haak eronderdoor. Een slingerstang hangt in het midden tussen twee pennen op de zijtakken.",
  parts: {
    wheel: { name: "Groot wiel", note: "Een gewicht, dat je niet ziet, probeert het met de klok mee te laten draaien. De stops op de twee paletten vangen om beurten een van zijn negen tanden op. Kijk naar de rode tand." },
    lift: { name: "Klein wiel", note: "Een klein sterrad vast op dezelfde as. Als het draait, glijdt een van zijn punten langs de schuine neus van een palet en duwt het palet naar buiten." },
    pallets: { name: "Paletten", note: "Twee armen die aan pennen bovenaan hangen. Elk heeft een donkere stop voor het grote wiel, een schuine neus voor het kleine wiel en een vorkpen die de slinger duwt." },
    pend: { name: "Slinger", note: "Zwaait tussen de vorkpennen van de twee paletten. Hij duwt elk palet van zijn tand af en wordt teruggeduwd door het gewicht van het palet." }
  },
  controls: { drive: { label: "Trek van het gewicht aan de wielen", presets: { "0.5": "Zwak", "1": "Gemiddeld", "2": "Sterk" } } },
  readouts: { beat: "Slagen", swing: "Uitslag", jump: "Staptijd" },
  how: [
    "Begin bij het palet waarvan de stop een tand van het grote wiel draagt. De wielen kunnen niet draaien. Een punt van het kleine wiel zit onder de neus van dit palet en houdt het een stukje naar buiten geduwd.",
    "De slinger zwaait naar buiten en raakt de vorkpen van dat palet. Hij neemt het palet verder mee naar buiten, en de stop glijdt van de tand af. De wielen springen vooruit. Als ze draaien, glijdt een punt van het kleine wiel langs de neus van het andere palet en duwt het naar buiten, en de volgende tand landt op de stop van dat palet. Dan zwaait de slinger terug en valt het eerste palet met hem mee. De punt die het vasthield is weggedraaid, dus het valt verder dan het was meegenomen. Die extra val is de duw die de slinger in beweging houdt.",
    "De duw komt van het gewicht van het palet, niet van de wielen. Probeer Zwak, dan Sterk. De wielen springen sneller, maar de slinger zwaait net zo ver als eerst. Een klok als deze loopt goed, ook als de trek op de wielen verandert."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het kleine wiel is groter dan Brown het laat zien, zodat je kunt zien hoe het de paletten optilt. De twee paletten hangen aan twee pennen naast elkaar, waar Brown er een tekent. De vorm van de neuzen en stops, de plaats van de vorkpennen, de slinger, de achterplaat, de aanslagpennen, de basis en alle maten zijn verzonnen. Het gewicht dat de wielen laat draaien is weggelaten. In dit model wrijft niets. Alleen de lucht remt de slinger en de wielen af.",
  values: { " a min": " per min" },
  text: "Bloxams zwaartekrachtechappement. De paletten worden afwisselend door het kleine wiel opgetild, en het stoppen gebeurt door de werking van de stops A en B op het grotere wiel. E en F zijn de vorkpennen die de slinger omvatten."
});
