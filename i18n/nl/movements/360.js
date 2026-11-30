M507.tr(360, {
  title: "Balans, trommel en palrad",
  lede: "Een balans schommelt heen en weer, maar het grote wiel erachter draait maar één kant op. Een koord van de balans draait een trommel heen en weer en een kleine pal op de trommel duwt een tandwiel, een palrad genoemd, in één richting rond. Zo wordt een schommelbeweging een gelijkmatige draaibeweging.",
  alt: "Een balans met een gebogen stuk aan elk uiteinde schommelt bovenop een staande paal. Een koord van het rechteruiteinde loopt omlaag om een trommel. In de trommel zit een tandwiel met een pal die op zijn tanden drukt en achter hen draait een groot wiel met spaken. Aan het linkeruiteinde hangt een gewicht aan een koord.",
  parts: {
    beam: { name: "Schommelende balans", note: "Schommelt op de top van de paal. Een gebogen stuk aan elk uiteinde laat de koorden eromheen wikkelen zonder te knikken." },
    rope: { name: "Koorden", note: "Het rechterkoord loopt om de trommel. Het linkerkoord draagt een bal die recht omlaag hangt." },
    drum: { name: "Trommel", note: "De trommel zit los op de as. Het koord draait hem heen en weer en hij draagt de pal." },
    pawl: { name: "Pal", note: "Een kleine pal die aan de trommel vastzit. Hij duwt het palrad de ene kant op en glipt de andere kant op over de tanden terug." },
    ratchet: { name: "Palrad", note: "Een wiel met schuine tanden, vast aan de as. De pal duwt het de ene kant op en klikt de andere kant op over zijn tanden. Kijk ernaar." },
    wheel: { name: "Groot wiel en as", note: "Zwaar, dus als het eenmaal draait, blijft het draaien terwijl de pal terugglipt." }
  },
  controls: { sw: { label: "Hoe ver de balans schommelt", presets: { 8: "Weinig", 14: "Gemiddeld", 20: "Veel" } } },
  speed: { label: "Schommelingen van de balans", unit: " per min" },
  readouts: { b: "Balans", d: "Trommel", f: "Groot wiel" },
  how: [
    "Kijk naar het koord van het rechteruiteinde van de balans. Als dat uiteinde omhoog gaat, trekt het koord de trommel de ene kant op. Als het omlaag gaat, draait de trommel terug. De trommel schommelt alleen maar.",
    "De pal zit vast aan de trommel en rust tegen de tanden van het palrad. Als hij de ene kant op gaat, duwt hij een tand en draait hij het wiel en het grote wiel mee. Als hij teruggaat, glijdt hij met een klik over de tanden en laat het wiel met rust. Het zware grote wiel blijft ondertussen draaien.",
    "Probeer een kleine schommeling, dan een grote. Een grotere schommeling draait de trommel verder, dus de pal duwt bij elke slag meer tanden."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De balans wordt door een onzichtbare hand of kruk heen en weer bewogen. De paal, de voet en de twee lagers zijn toegevoegd zodat het blijft staan. De afmetingen, het aantal tanden en de wrijving op het grote wiel zijn verzonnen. Het koord is aan beide uiteinden vastgemaakt, dus de bal hangt er alleen en volgt het linkeruiteinde van de balans.",
  text: "Doorlopende draaibeweging uit een heen-en-weer-beweging. Als de balans wordt laten trillen, geeft de trommel waaraan het koord is bevestigd, die los op de vliegwielas werkt, beweging aan die as via de pal en het palrad. De pal is aan de trommel bevestigd en het palrad zit vast op de as."
});
