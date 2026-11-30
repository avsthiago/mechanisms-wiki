M507.tr(481, {
  title: "Natte gasmeter",
  lede: "Deze meter telt hoeveel gas een huis binnenstroomt. In een bak die half vol water zit, draait een trommel met vier gebogen kamers terwijl het gas de kamers de een na de ander vult. Bij elke omwenteling gaat evenveel gas door, dus het tellen van de omwentelingen meet het gas.",
  alt: "Een ronde bak, van voren gezien, met de voorkant weggesneden. Hij is tot iets boven het midden met water gevuld. Binnenin is een trommel door gebogen wanden, die vanuit het midden spiraalvormig naar buiten lopen, in vier kamers verdeeld. Een pijp komt in het midden binnen en buigt omhoog, zodat de opening net boven het water zit.",
  parts: {
    drum: { name: "Trommel", note: "Vier kamers met gebogen wanden. Elke kamer heeft een deur bij het midden en een gleuf aan de buitenrand. Kijk naar het rode merkteken om de omwentelingen te tellen." },
    case: { name: "Bak", note: "Een gesloten bak, tot iets boven het midden met water gevuld. Het gemeten gas gaat er bovenin uit." },
    pipe: { name: "Toevoerpijp", note: "Brengt het gas binnen door de holle as van de trommel en buigt dan omhoog, zodat de opening boven het water zit." }
  },
  readouts: { n: "Omwentelingen trommel", v: "Gas" },
  speed: { label: "Gasstroom", unit: " omw./min" },
  closed: "Bak",
  how: [
    "Het gas komt in het midden uit de pijp, vlak boven het water. De deur van een kamer staat daar open, en het gas vult die kamer. Het donkerdere grijs laat vers gas zien. De gleuf aan de buitenkant van de kamer zit nog onder water, dus het gas kan niet ontsnappen.",
    "Gas is licht en water is zwaar. Het gas dat aan een kant van de trommel vastzit, doet die kant omhoog drijven, en zo draait de trommel. Terwijl de trommel draait, zakt de deur van die kamer onder water en sluit. De gleuf komt boven water en het gas gaat eruit, lichter getekend. Daarna zakt de kamer weg en loopt weer vol water.",
    "Elke kamer bevat een bekende hoeveelheid gas, dus elke omwenteling van de trommel is een bekende hoeveelheid. Een teller op de as telt de omwentelingen op. Verander de gasstroom: de trommel draait sneller, maar elke omwenteling meet nog steeds evenveel. Kies Dicht om de meter te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De voorkant van de bak en de trommel is weggesneden. De vorm van de wanden, de gleuven, de uitlaat bovenin, de pootjes en de hoeveelheid gas per omwenteling zijn verzonnen. De teller is weggelaten; de meters op het scherm doen zijn werk. In een echte meter staat het water in een kamer die zich vult iets lager dan buiten.",
  values: {},
  text: "Natte gasmeter. De vaststaande bak, A, is tot boven het midden met water gevuld. De draaiende trommel binnenin is verdeeld in vier kamers, B, B, met inlaten rond de middelste pijp, a, die het gas door een van de holle astappen van de trommel binnenbrengt. Deze pijp is omhoog gebogen om het gas boven het water toe te laten, zoals de pijl bij het midden van de figuur aangeeft. Als het gas de kamers, B, B, een voor een binnenstroomt, draait het de trommel in de richting van de pijl bij de omtrek, en verdringt het water eruit. Als de kamers bovenlangs gaan, lopen ze weer vol water. Omdat de inhoud van de kamers bekend is en het aantal omwentelingen van de trommel door een wijzerwerk wordt bijgehouden, wordt de hoeveelheid gas die door de meter gaat geregistreerd."
});
