M507.tr(280, {
  title: "Windas met hefboomaandrijving",
  lede: "Een manier om een zware windas te laten draaien door een lange handhefboom heen en weer te bewegen. Een korte hefboom grijpt de rand van het wiel, duwt het een stukje rond, laat los en glijdt terug voor de volgende duw. Niets heeft tanden, behalve het palrad dat het wiel tegenhoudt als het terug wil lopen.",
  alt: "Een groot wiel met een brede rand staat voor een houten frame. Een blok zit over de rechterkant van de rand en een korte rode hefboom op een pen in het blok raakt de buitenkant van de rand. Een lange stang rijst van de korte hefboom op naar een hoge handhefboom die bovenop de rechterpaal scharniert. Twee houdpallen hangen aan de middelste paal en rusten op een tandwiel achter het grote wiel.",
  parts: {
    hand: { name: "Handhefboom", note: "De lange hefboom die iemand heen en weer beweegt. Zijn korte arm bovenaan tilt en laat de stang zakken." },
    link: { name: "Stang", note: "Verbindt de handhefboom met het buitenste uiteinde van de korte hefboom." },
    lever: { name: "Korte hefboom", note: "Draait een beetje op een pen in het blok. Zijn ronde uiteinde drukt op de buitenkant van de rand. Kijk hoe de kleine opening opengaat en dichtgaat." },
    block: { name: "Klemblok", note: "Een gietijzeren blok met twee kaken, een aan elke kant van de rand. Een rand aan elke kaak reikt onder de rand en raakt de binnenkant." },
    wheel: { name: "Wiel", note: "Het windaswiel, met een brede rand om te grijpen. Het draait maar een kant op." },
    ratchet: { name: "Palrad en houdpallen", note: "Een wiel met zaagtanden op dezelfde as, achter het grote wiel. Twee haken, houdpallen genoemd, rusten erop en houden het tegen terugdraaien." }
  },
  controls: { sw: { label: "Zwaai van de handhefboom", presets: { "5": "Kort", "12": "Zoals getekend", "16": "Lang" } } },
  speed: { label: "Slagen", unit: " per min" },
  readouts: { st: "Korte hefboom", per: "Laatste slag", tot: "Wiel" },
  how: [
    "Beweeg de handhefboom heen en weer en de stang gaat op en neer. Bij het omhoog gaan draait de korte hefboom eerst op zijn pen tot zijn ronde uiteinde de rand raakt. Dan zit de rand strak geklemd tussen dat uiteinde en de randen aan de binnenkant. Het blok, de korte hefboom en het wiel draaien allemaal samen.",
    "Bij het omlaag gaan draait de korte hefboom terug en komt zijn uiteinde van de rand los. Nu grijpt niets meer, dus het blok glijdt terug langs de rand. Het wiel blijft staan, omdat de houdpallen erachter in de palradtanden vallen. Hoe harder je optilt, hoe harder de rand wordt geklemd, dus hij slipt niet.",
    "Het eerste deel van elke opwaartse slag gaat op aan het sluiten van de kleine opening bij het ronde uiteinde. Alleen de rest van de slag laat het wiel draaien. Probeer een korte zwaai en kijk hoe weinig het wiel beweegt. Probeer dan een lange."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown noemt het palrad en de houdpallen maar toont het palrad niet. Hier zit het achter het wiel en de twee stangen die van de middelste paal zijn getekend, worden gelezen als de houdpallen. De trommel en het touw van de windas zijn weggelaten, net als in de tekening. Het lager voor de as van het wiel, de stiften, de maten en de speling in de korte hefboom zijn verzonnen.",
  values: { "Gripping": "Grijpt", "Sliding back": "Glijdt terug", "Turning on pin": "Draait op pen" },
  text: "Een manier om een windas te laten werken. Door de heen-en-weergaande beweging van de lange handhefboom rechts wordt beweging doorgegeven aan de korte hefboom, waarvan het uiteinde in rechtstreeks contact is met de rand van het wiel. De korte hefboom heeft een zeer beperkte beweging op een pen, die vastzit in een blok gietijzer, dat met twee kaken is gemaakt, elk met een flens die naar binnen steekt en contact maakt met het binnenoppervlak van de rand van het wiel. Door de opwaartse beweging van het buitenste uiteinde van de korte hefboom wordt de rand van het wiel geklemd tussen het uiteinde van de hefboom en de flenzen van het blok, zodat voldoende wrijving ontstaat om het wiel te laten draaien door de verdere opwaartse beweging van de hefboom. De achterwaartse beweging van het wiel wordt verhinderd door een gewoon palrad met pallen; als de korte hefboom omlaag wordt geduwd, maakt hij het wiel vrij en glijdt hij er vrij overheen."
});
