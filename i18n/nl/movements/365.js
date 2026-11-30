M507.tr(365, {
  title: "Staaf tussen scheve rollen",
  lede: "Een ronde staaf zit geklemd tussen twee rollen die schuin kruisen. Als de rollen draaien, schuift de staaf vooruit en draait tegelijk om. Zo wordt een staaf met een gelijkmatige schroefbeweging aangevoerd, zonder dat er schroefdraad in hoeft.",
  alt: "Een rechtopstaande ronde staaf geklemd tussen twee lange rollen, een ervoor en een erachter. De rollen staan in tegengestelde richting scheef, zodat ze kruisen als een smalle X. Een rood merkteken op de staaf laat zien dat hij schuift en draait.",
  parts: {
    front: { name: "Voorste rol", note: "Een lange rol die tegen de voorkant van de staaf drukt. Hij staat scheef, dus zijn oppervlak wrijft schuin over de staaf." },
    back: { name: "Achterste rol", note: "Drukt tegen de achterkant van de staaf en staat de andere kant op scheef. Hij draait de andere kant op dan de voorste rol, zoals bij een paar knijprollen." },
    rod: { name: "Staaf", note: "Wordt alleen door de twee rollen vastgehouden. Kijk naar het rode merkteken: het gaat omhoog of omlaag en draait tegelijk rond." }
  },
  controls: { d: { label: "Hoek van de rollen", presets: { "0": "Recht", "15": "Zoals getekend", "45": "Steil" } } },
  readouts: { v: "Staaf schuift", w: "Staaf draait" },
  how: [
    "Beide rollen draaien, in tegengestelde richting. Waar elke rol de staaf raakt, beweegt zijn oppervlak haaks op zijn eigen as. Omdat de assen scheef staan, gaat die beweging schuin over de staaf.",
    "Een schuine duw heeft twee delen. Het deel omhoog of omlaag schuift de staaf vooruit. Het deel opzij rolt de staaf rond. De voorste rol duwt de voorkant van de staaf de ene kant op en de achterste rol duwt de achterkant de andere kant op, dus samen laten ze hem draaien. De staaf slipt op geen van beide rollen. Zijn oppervlak beweegt dus precies als de oppervlakken van de rollen, en het rode merkteken volgt een schroefvormig pad.",
    "In het model draaien de rollen terug als de staaf het eind van zijn weg bereikt. Probeer Recht, waarbij de staaf alleen schuift. Probeer dan Steil, waarbij hij snel draait en langzaam schuift."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de rollen en de staaf. De kantelbare beugels, de steunen en de voeten zijn verzonnen om ze vast te houden, en de maten ook. Echte rollen hebben veren nodig om de staaf te klemmen en een aandrijving om ze te draaien. Hier draaien de rollen gewoon terug aan elk eind van de weg van de staaf, zodat hij er nooit uit loopt.",
  values: {},
  text: "Cilindrische staaf geplaatst tussen twee rollen, waarvan de assen scheef op elkaar staan. De draaiing van de rollen brengt zowel een langsbeweging als een draaiende beweging van de staaf teweeg."
});
