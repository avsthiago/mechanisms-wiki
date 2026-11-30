M507.tr(147, {
  title: "Waaierregulateur",
  lede: "Een draaiende arm draagt twee grote platte waaiers. Hoe sneller hij gaat, hoe harder de lucht tegen ze duwt, en hoe meer de arm achterblijft en klimt. Dat tilt een hefboom op die de stoom afsluit, zodat de machine een gelijkmatige snelheid houdt.",
  alt: "Een horizontale kruiskop met twee hoge platte waaiers aan zijn uiteinden draait op een rechtopstaande spil. Een zware ronde bal zit erbovenop, met een ring erboven. Twee kleine rollen onder de armen rusten op hellende treden op een ronde plaat die aan de spil vastzit. Een lange hefboom van de bovenkant van de bal eindigt in een paal rechts, met een korte stang eraan.",
  parts: {
    drive: { name: "Aandrijfas en hellingen", note: "De machine draait deze rechtopstaande as, de spil. Een ronde plaat erop heeft twee hellende treden, hellingen genoemd, die de kruiskop rondduwen." },
    cross: { name: "Kruiskop en bal", note: "Hij zit los op de spil. Zijn rollen rusten op de hellingen. Hij is zwaar, dus hij zakt terug als de snelheid daalt." },
    fans: { name: "Waaiers", note: "Platte planken aan de uiteinden van de armen. De lucht duwt ertegen. Kijk hoe ze achter de spil aan raken als die sneller gaat." },
    out: { name: "Hefboom en stang", note: "Een kraag bovenop de bal tilt het ene eind van de hefboom op. De stang aan de hefboom gaat naar de stoomklep van de machine." }
  },
  controls: { weight: { label: "Gewicht van de kruiskop", options: { light: "Licht", drawn: "Middel", heavy: "Zwaar" } } },
  speed: { label: "Snelheid van de machine" },
  readouts: { lag: "Waaiers achter", lift: "Kruiskop omhoog" },
  how: [
    "De machine draait de spil. Een ronde plaat op de spil heeft twee hellende treden. De kruiskop zit los op de spil en twee rollen onder zijn armen rusten op de hellingen. De hellingen duwen de kruiskop dus rond. Twee grote platte waaiers zitten vast aan zijn armen.",
    "De lucht duwt tegen de waaiers, en hoe sneller ze gaan, hoe harder ze duwt. Bij lage snelheid is de duw klein en houdt het gewicht de rollen onderaan de hellingen. Bij hogere snelheid raken de waaiers achter de spil aan en klimmen de rollen. Dat tilt de kruiskop en de bal op. De hefboom trekt dan de stang omhoog, waardoor de stoomklep een beetje dichtgaat. Als de machine vertraagt, trekt het gewicht hem weer omlaag en gaat de klep open.",
    "Schuif de snelheidsschuif van langzaam naar snel en kijk naar het achterblijven en de lift. Probeer dan een zware kruiskop. Die heeft een hogere snelheid nodig voordat hij begint te stijgen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de rollen op gebogen hellingen onder de armen. Hier zijn de hellingen twee hellende treden op een ronde plaat op de spil. De voet, de lange vloerplaat, de paal en het draaipunt van de hefboom, de hangende stang, de maten en de sterkte van de luchtduw zijn verzonnen. De kruiskop stijgt soepel als de snelheid stijgt. De gewichtskeuzes zijn toegevoegd om te vergelijken.",
  text: "Regulateur van een stoommachine. De werking is als volgt: Als de machine start, draait de spil en voert de kruiskop mee, waaraan waaiers zijn bevestigd, en waarop ook twee wrijvingsrollen zijn gepast die rusten op twee cirkelvormige hellende vlakken die stevig aan de middenas zijn bevestigd, terwijl de kruiskop los op de as zit. De kruiskop is zwaar gemaakt, of heeft een bal of ander gewicht eraan, en wordt aangedreven door de cirkelvormige hellende vlakken. Naarmate de snelheid van de middenas toeneemt, heeft de weerstand van de lucht tegen de vleugels de neiging de draaiing van de kruiskop te vertragen; de wrijvingsrollen lopen daarom de hellende vlakken op en tillen de kruiskop op, aan het bovenste deel waarvan een hefboom is verbonden die op de regelklep van de machine werkt."
});
