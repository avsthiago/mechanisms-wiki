M507.tr(99, {
  title: "Spiraalgeleider",
  lede: "Een platte schijf heeft een spiraalvormige groef op de zijkant. Een kleine rol zit in de groef en wordt vastgehouden door een glijdende stang. Als de schijf draait, duwt de groef de rol gelijkmatig vooruit. Zo schuift hij een boor langzaam en gelijkmatig voort.",
  alt: "Een grote rechtopstaande schijf met een verhoogde spiraalrib van meerdere windingen op de zijkant. Eronder glijdt een stang op en neer tussen twee geleiders. Een kleine rol bovenop de stang zit tussen twee windingen van de spiraal.",
  parts: {
    disc: { name: "Schijf", note: "Het aandrijfwiel. Hij draait op een as die recht naar je toe wijst." },
    thread: { name: "Spiraalrib", note: "Een verhoogde rib die in meerdere windingen vanuit het midden naar buiten kronkelt. De ruimte tussen twee windingen is de baan waarin de rol rijdt." },
    roller: { name: "Rol", note: "Een klein wiel dat tussen twee windingen van de rib zit. Kijk ernaar: hij wordt langs de baan naar buiten geduwd terwijl de schijf draait." },
    slide: { name: "Glijdende stang", note: "Draagt de rol en glijdt recht op en neer in zijn geleiders. Op een boormachine zou hij de boor dragen." }
  },
  controls: { dir: { label: "Draairichting", options: { fwd: "Vooruit", back: "Achteruit", both: "Heen en weer" } } },
  readouts: { t: "Schijf gedraaid", s: "Stang verschoven" },
  how: [
    "Kijk naar de rol. Hij zit in de ruimte tussen twee windingen van de spiraal, dus hij kan niet wegdwalen. De stang waaraan hij vastzit kan alleen op en neer glijden, in een rechte lijn naar het midden van de schijf.",
    "Als de schijf draait, schuift elke winding van de rib langs de rol en duwt hem vooruit. Bij elke hele omwenteling van de schijf gaat de rol precies één tussenruimte tussen windingen verder naar buiten. Daarom beweegt de stang gelijkmatig en langzaam, hoe snel de schijf ook draait.",
    "Probeer Vooruit. De stang gaat omlaag. Aan het eind van de groef kan de rol niet verder, dus de schijf stopt. Probeer nu Achteruit, en dan Heen en weer. Als je de schijf de andere kant op draait, trekt hij de stang terug."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont een groef, hier is hij getekend als een verhoogde rib, met de rol tussen twee windingen. De stang, de geleiders, de standaard, het aantal windingen en alle afmetingen zijn verzonnen. Brown geeft geen boor, dus er is er geen getoond. In het model stopt de schijf als de rol een van beide uiteinden van de spiraal bereikt.",
  values: { " turns": " omwentelingen" },
  text: "Spiraalgeleider bevestigd aan de zijkant van een schijf, gebruikt voor de voedingsbeweging van een boormachine."
});
