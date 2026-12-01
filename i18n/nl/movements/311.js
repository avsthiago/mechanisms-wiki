M507.tr(311, {
  title: "Dubbel zwaartekrachtechappement met drie benen",
  lede: "Een gewicht probeert twee wielen met elk drie benen op één as te laten draaien. Twee hangende frames, paletten genoemd, houden om beurten een been tegen. De wielen tillen elk palet een stukje op, en het palet duwt de slinger dan met zijn eigen gewicht terwijl het terugvalt. De wielen raken de slinger nooit aan, dus elke duw is even groot.",
  alt: "Twee lange frames hangen naast elkaar aan pennen bovenaan en bollen naar buiten uit als een hoge ruit. Onderaan komen ze weer samen, aan weerszijden van een slingerstang. In het midden van de ruit zitten twee wielen met elk drie dunne benen, een voor de frames en een erachter, en drie kleine pennen rond hun midden. Elk frame heeft op zijn breedste punt een klein donker blokje waar een been op rust, en een arm die tot bij de pennen reikt.",
  parts: {
    front: { name: "Voorwiel", note: "Drie dunne benen op de as van het wiel. Een gewicht, dat je niet ziet, probeert het met de klok mee te laten draaien. De benen worden tegengehouden door het rechterpalet. Kijk naar het rode been." },
    back: { name: "Achterwiel", note: "Nog drie benen op dezelfde as, precies halverwege de voorste. De benen worden tegengehouden door het linkerpalet. Het draagt ook de tilpennen." },
    pins: { name: "Tilpennen", note: "Drie pennen tussen de twee wielen. Als de wielen draaien, duwt een pen een palet een stukje naar buiten en houdt het daar vast." },
    pallets: { name: "Paletten", note: "Twee frames die aan pennen bovenaan hangen, tussen de twee wielen. Elk heeft een donkere stop voor de benen, een arm voor de tilpennen en onderaan een pen die de slinger duwt." },
    pend: { name: "Slinger", note: "Zwaait tussen de onderste pennen van de twee paletten. Hij duwt elk palet van zijn been af en wordt teruggeduwd door het gewicht van het palet." },
    fly: { name: "Vlieg", note: "Een plat blad op de as van de wielen. Het moet door de lucht slaan als het draait, zodat de wielen niet te snel kunnen springen en tegen de stops bonken." }
  },
  controls: { drive: { label: "Trek van het gewicht aan de wielen", presets: { "0.5": "Zwak", "1": "Gemiddeld", "2": "Sterk" } } },
  readouts: { beat: "Slagen", swing: "Uitslag", jump: "Staptijd" },
  how: [
    "Begin bij het palet waarvan de stop een been draagt. De wielen kunnen niet draaien. Een groene pen vlak bij het midden houdt dit palet een stukje naar buiten geduwd.",
    "De slinger zwaait naar buiten en raakt de pen onderaan dat palet. Hij neemt het palet verder mee naar buiten, en de stop glijdt van het been af. De wielen springen vooruit. Als ze draaien, duwt een andere groene pen het andere palet naar buiten, en een been van het andere wiel landt op zijn stop. Dan zwaait de slinger terug en valt het eerste palet met hem mee. Zijn tilpen is weggedraaid, dus het valt verder dan het was meegenomen. Die extra val is de duw die de slinger in beweging houdt.",
    "De duw komt van het gewicht van het palet, niet van de wielen. Probeer Zwak, dan Sterk. De wielen springen sneller, maar de slinger zwaait net zo ver als eerst. Een klok als deze loopt goed, ook als de trek op de wielen verandert."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De tilpennen zijn groter en staan verder van het midden dan Brown ze laat zien, zodat je ze kunt zien werken. De slinger hangt aan de voorkant, waar Brown hem erachter laat zien. De vlieg is korter dan getekend en zit vast aan de wielen. De uitsteeksels aan de uiteinden van de benen, de vorm van de armen, de achterplaat, de aanslagpennen, het gewicht, de basis en alle maten zijn verzonnen. Het gewicht dat de wielen laat draaien is weggelaten. In dit model wrijft niets. Alleen de lucht remt de slinger en de vlieg af.",
  values: { " a min": " per min" },
  text: "Dubbel zwaartekrachtechappement met drie benen. Twee vergrendelwielen, A, B, C en a, b, c, worden hier gebruikt met één stel tilpennen ertussen. De twee wielen staan ver genoeg uit elkaar om de paletten ertussen te laten liggen. De tanden van het eerstgenoemde vergrendelwiel worden tegengehouden door een stoptand D op het ene palet, en die van het andere door een stoptand E op het andere palet."
});
