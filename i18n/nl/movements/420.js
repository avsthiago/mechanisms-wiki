M507.tr(420, {
  title: "Klokkenhamer",
  lede: "Een ruk aan een draad zwaait een hamer tegen een bel. Een veer onder de hamer tilt hem dan weg. Als de hamer van het metaal af is, kan de bel doorklinken.",
  alt: "Een hamer op een korte arm draait op een rechtopstaande plaat die op een houten basis vastzit. Een draad loopt van een korte kruk onder het draaipunt naar buiten naar links. Een gebogen bladveer rijst op van de basis onder de hamerarm. Rechts hangt een bel aan een balk.",
  parts: {
    hammer: { name: "Hamer", note: "Zwaait op een pen. Zijn kop slaat tegen de zijkant van de bel bij de rand. Kijk naar het rode vlak dat de bel raakt." },
    spring: { name: "Veer", note: "Een gebogen strook veerkrachtig staal onder de hamerarm. Hij duwt de hamer omhoog en weg van de bel." },
    wire: { name: "Trekdraad", note: "Vastgemaakt aan een korte kruk onder de pen. Een felle ruk slingert de hamer tegen de bel." },
    bell: { name: "Bel", note: "Hangt aan een balk. Hij klinkt lang door als niets hem aanraakt." }
  },
  controls: { k: { label: "Sterkte van de veer", presets: { "1.5": "Te zwak", "8": "Zoals getekend", "20": "Te stug" } } },
  readouts: { gap: "Ruimte tot de bel", ring: "Bel klinkt" },
  how: [
    "Om de paar seconden krijgt de draad een felle ruk. De hamer vliegt naar de bel en slaat erop. Dan stuitert hij terug, en de veer vangt hem op en houdt hem een eindje weg.",
    "Een bel klinkt omdat zijn metaal na de slag trilt. Alles wat erop rust stopt het trillen, net zoals een hand op een klinkend glas. De hamer is zwaar en zijn gewicht trekt hem naar de bel. De veer houdt hem omhoog, dus de kop ligt niet tegen het metaal.",
    "Probeer een zwakke veer. De hamer zakt op de bel en het geluid sterft meteen weg. Probeer een stugge veer. De ruk is dan niet meer genoeg om de bel te bereiken. De veer zoals getekend laat de hamer slaan en weer wegkomen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown zegt niet hoe er aan de draad wordt getrokken. Hier krijgt hij om de drie seconden een felle ruk. De balk waaraan de bel hangt, de aanslag boven de hamer, de gewichten en de sterkte van de ruk zijn verzonnen. Het klinken wordt getoond met golven die vervagen als de bel stil wordt.",
  text: "Opstelling van een hamer voor het slaan op bellen. Een veer onder de hamer tilt hem na het slaan uit contact met de bel, en voorkomt zo dat hij de trilling van het metaal in de bel verstoort."
});
