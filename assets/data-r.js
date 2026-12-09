window.APP = {
id: 'R', name: 'Reflecteren', pdfColor: [106, 75, 181],
title: 'Reflecteren: conclusie en terugblik',
intro: 'Je rondt je onderzoek af met een heldere conclusie en kijkt eerlijk terug op de volledige onderzoekscyclus: wat liep goed, wat waren de werkpunten en wat neem je mee naar je verdere studies?',
goals: [
  'Je schrijft een conclusie die de hoofdvraag beantwoordt, zonder nieuwe informatie of interpretaties.',
  'Je onderscheidt wat in de conclusie en wat in de discussie hoort.',
  'Je reflecteert eerlijk en concreet op je eigen onderzoeksproces.'
],
sections: [
/* ---------------- R1 ---------------- */
{ id: 'R1', title: 'De conclusie', short: 'Conclusie',
theory: `<p>De <span class="kw">conclusie</span> is het laatste deel van je onderzoek. Je beantwoordt de centrale onderzoeksvraag, of je bevestigt of ontkracht je hypothese, op basis van je resultaten. Ze komt <b>na de resultaten</b> en <b>voor een eventuele discussie</b>, en telt meestal <b>200 tot 400 woorden</b>.</p>
<h3>Opbouw</h3>
<ol class="steps"><li><span>Herhaal je onderzoeksvraag.</span></li><li><span>Presenteer je deelconclusies.</span></li><li><span>Beantwoord je hoofdvraag (en bevestig of ontkracht je hypothese).</span></li><li><span>Eindig met een krachtige slotzin die de essentie samenvat.</span></li></ol>
<div class="grid2">
<div class="mini"><b>Wel</b>Belangrijkste bevindingen, objectief en beknopt. Duidelijk maken hoe je tot je conclusie kwam. Tegenwoordige tijd voor het antwoord, verleden tijd voor wat je deed.</div>
<div class="mini"><b>Niet</b>Nieuwe informatie, eigen interpretaties, irrelevante details of voorbeelden. Die horen (deels) in de <span class="kw">discussie</span>, waar je ook beperkingen en aanbevelingen bespreekt.</div>
</div>`,
links: [
  { t: 'Conclusie schrijven', u: 'https://www.scribbr.nl/scriptie-structuur/conclusie-scriptie/', d: 'Zoek: een voorbeeldconclusie en duid de vier bouwstenen aan.' },
  { t: 'Discussie schrijven', u: 'https://www.scribbr.nl/scriptie-structuur/discussie-scriptie/', d: 'Zoek: wat er wel in de discussie hoort (interpretaties, beperkingen, aanbevelingen).' },
  { t: 'Werkwoordstijden per onderdeel', u: 'https://www.scribbr.nl/academische-stijlregels/werkwoordstijden-per-scriptieonderdeel/', d: 'Zoek: welke werkwoordstijd je in de conclusie gebruikt.' }
],
ex: [
{ type: 'classify', src: 'R1 vraag 1', q: 'Juist of fout?', cols: ['Juist', 'Fout'], rows: [
  { t: 'De conclusie moet de belangrijkste bevindingen van je onderzoek presenteren.', a: 0 },
  { t: 'Het is toegestaan om nieuwe informatie te introduceren in de conclusie.', a: 1 },
  { t: 'De conclusie mag even lang zijn als de discussie.', a: 1, fb: 'De conclusie is kort en bondig (200 tot 400 woorden).' },
  { t: 'In de conclusie geef je een duidelijk antwoord op je hoofdvraag.', a: 0 },
  { t: 'Je mag eigen interpretaties toevoegen aan de conclusie.', a: 1, fb: 'Interpretaties horen in de discussie.' },
  { t: 'De conclusie moet objectief en beknopt zijn.', a: 0 },
  { t: 'Het is belangrijk om de onderzoeksvraag te herhalen in de conclusie.', a: 0 },
  { t: 'De conclusie moet volledig in de onvoltooid verleden tijd geschreven worden.', a: 1, fb: 'Verleden tijd voor wat je deed, tegenwoordige tijd voor het antwoord op je vraag.' },
  { t: 'In de conclusie gebruik je extra voorbeelden om je punten te verduidelijken.', a: 1, fb: 'Geen nieuwe informatie of irrelevante details.' },
  { t: 'De conclusie komt na de resultaten en voor een eventuele discussie.', a: 0 }
]},
{ type: 'order', src: 'nieuw', q: 'Zet de bouwstenen van een conclusie in de juiste volgorde.', items: ['Onderzoeksvraag herhalen', 'Deelconclusies presenteren', 'Hoofdvraag beantwoorden en hypothese bevestigen of ontkrachten', 'Krachtige slotzin'] },
{ type: 'classify', src: 'nieuw', q: 'Hoort deze zin in de conclusie of in de discussie?', cols: ['Conclusie', 'Discussie'], rows: [
  { t: '"Dit onderzoek ging na of leerlingen die meer slapen hogere toetsscores halen."', a: 0 },
  { t: '"Leerlingen die minstens acht uur sliepen, scoorden gemiddeld 1,8 punt hoger."', a: 0 },
  { t: '"Een mogelijke verklaring is dat uitgeruste leerlingen zich beter concentreren."', a: 1, fb: 'Een verklaring of interpretatie hoort in de discussie.' },
  { t: '"De steekproef was klein: slechts 40 leerlingen van één school namen deel."', a: 1, fb: 'Beperkingen bespreek je in de discussie.' },
  { t: '"De hypothese dat meer slaap samengaat met betere toetsscores wordt bevestigd."', a: 0 },
  { t: '"Vervolgonderzoek zou ook het effect van schermgebruik voor het slapengaan kunnen meten."', a: 1 },
  { t: '"Kortom: wie goed slaapt, presteert beter op toetsen."', a: 0 },
  { t: '"Andere studies vonden vergelijkbare resultaten bij universiteitsstudenten."', a: 1, fb: 'Vergelijken met andere studies doe je in de discussie.' }
]},
{ type: 'mc', src: 'nieuw', multi: true, q: 'Welke zinnen horen niet in deze conclusie? Duid ze aan.', ctx: '(1) Dit onderzoek ging na welke invloed sociale media hebben op de slaapduur van leerlingen van de derde graad. (2) Uit de enquête bij 180 leerlingen bleek dat wie na 22 uur sociale media gebruikt, gemiddeld 50 minuten korter slaapt. (3) Waarschijnlijk komt dat door het blauwe licht van het scherm. (4) Ook leerlingen die meldingen \'s nachts aanlaten, slapen korter. (5) Mijn tante, die verpleegster is, merkt dit ook bij haar kinderen. (6) De hoofdvraag kan dus beantwoord worden: laat gebruik van sociale media gaat samen met een kortere slaapduur.', opts: ['Zin 1', 'Zin 2', 'Zin 3', 'Zin 4', 'Zin 5', 'Zin 6'], a: [2, 4], fb: 'Zoek een interpretatie en een stukje nieuwe, irrelevante informatie.' },
{ type: 'open', src: 'nieuw · schrijfopdracht', q: 'Schrijf de conclusie van je eigen onderzoek (200 tot 400 woorden) en controleer ze met de checklist.', min: 200, max: 400, ph: 'In dit onderzoek ging ik na…', checks: ['Ik herhaal mijn onderzoeksvraag.', 'Ik geef mijn deelconclusies.', 'Ik beantwoord mijn hoofdvraag duidelijk en bevestig of ontkracht mijn hypothese.', 'Ik eindig met een krachtige slotzin.', 'Ik voeg geen nieuwe informatie of interpretaties toe.', 'Ik schrijf objectief en beknopt.'] }
]},
/* ---------------- R2 ---------------- */
{ id: 'R2', title: 'Eindreflectie: terugblik op de onderzoekscyclus', short: 'Eindreflectie', overview: true,
theory: `<p>Nu alle onderdelen van de onderzoeksopdracht afgerond zijn, sta je even stil bij het volledige proces: oriënteren, voorbereiden, uitvoeren en reflecteren.</p>
<ul><li><b>Reflecteer:</b> denk na over je ervaringen tijdens het schooljaar.</li><li><b>Wees eerlijk:</b> beoordeel jezelf op basis van de beschrijvingen.</li><li><b>Plan verbeteringen:</b> wat neem je mee naar je verdere studies?</li></ul>
<div class="note">Tip: geef bij elke uitspraak een concreet voorbeeld uit je eigen onderzoek. "Ik plande slecht" zegt weinig; "ik begon pas twee dagen voor de deadline aan mijn enquête, waardoor ik maar 30 respondenten had" zegt veel.</div>`,
exTitle: 'Reflectie',
ex: [
{ type: 'rubric', src: 'Zelfevaluatie Reflecteren vraag 1', q: 'Vul de zelfevaluatie in over het volledige vak.', cols: ['Uitstekend', 'Goed', 'Voldoende', 'Onvoldoende'], rows: [
  { t: 'Tijdsbesteding', d: ['Ik heb mijn tijd zeer efficiënt gebruikt en geen moment verspild.', 'Ik heb mijn tijd goed gebruikt, met minimale tijdverspilling.', 'Ik heb mijn tijd redelijk gebruikt, maar kon efficiënter zijn.', 'Ik heb veel tijd verspild of niet effectief aan taken gewerkt.'] },
  { t: 'Verwerking', d: ['Ik heb alle onderdelen volledig begrepen.', 'Ik heb de meeste onderdelen goed begrepen.', 'Ik heb de basisbegrippen begrepen, maar had moeite met details.', 'Ik heb moeite gehad om het vak te begrijpen.'] },
  { t: 'Motivatie voor het vak onderzoekscompetentie', d: ['Ik was zeer gemotiveerd en vond het vak erg interessant.', 'Ik was goed gemotiveerd en had interesse in de meeste onderdelen.', 'Mijn motivatie was voldoende om het vak te volgen.', 'Ik had weinig tot geen motivatie om het vak te volgen.'] },
  { t: 'Transfer', d: ['Ik kan de geleerde stof zelfstandig in nieuwe situaties toepassen.', 'Ik kan veel van wat ik heb geleerd in praktijk brengen.', 'Ik kan sommige dingen die ik heb geleerd toepassen.', 'Ik vind het moeilijk om de leerstof buiten de les toe te passen.'] }
]},
{ type: 'open', src: 'Zelfevaluatie Reflecteren vraag 2', q: 'Verwoord je eindreflectie in een korte tekst van 150 tot 200 woorden.', min: 150, max: 200, guide: ['Hoe heb je de onderzoeksopdracht van begin tot einde doorlopen?', 'Waren er fasen die moeilijker waren?', 'Wat liep over het algemeen goed en wat zijn de werkpunten?', 'Heb je efficiënt gewerkt en geen tijd verspild?', 'Heb je alle onderdelen voldoende uitgewerkt?', 'Was je gemotiveerd om de opdracht tot een goed einde te brengen?', 'Denk je dat je genoeg geleerd hebt om bij verdere studies een opdracht volledig zelfstandig uit te werken?', 'Als je in groep werkte: hoe verliep de samenwerking?'] },
{ type: 'rubric', src: 'Zelfevaluatie Reflecteren vraag 3', q: 'Beoordeel je eigen reflectie.', cols: ['Uitstekend', 'Goed', 'Redelijk', 'Slecht'], rows: [
  { t: 'Eerlijkheid', d: ['De reflectie is een eerlijke weergave van de doorlopen onderzoekscyclus.', 'De reflectie is een voornamelijk eerlijke weergave van de doorlopen onderzoekscyclus.', 'De reflectie is een vrij eerlijke weergave van de doorlopen onderzoekscyclus.', 'De reflectie is geen eerlijke weergave van de doorlopen onderzoekscyclus.'] },
  { t: 'Volledigheid', d: ['De reflectie geeft verschillende punten van de onderzoekscyclus aan en bespreekt ze uitgebreid.', 'De reflectie geeft verschillende punten aan en bespreekt ze vrij uitgebreid.', 'De reflectie geeft een aantal punten aan en bespreekt ze eerder beperkt.', 'De reflectie is te beperkt en bespreekt onvoldoende aspecten.'] },
  { t: 'Taal', d: ['De reflectie is vrij van taal- en spelfouten.', 'De reflectie bevat enkele taal- en spelfouten (1 tot 5).', 'De reflectie bevat een aantal taal- en spelfouten (6 tot 10).', 'De reflectie bevat te veel taal- en spelfouten (meer dan 10).'] }
]}
]},
/* ---------------- Exit ticket ---------------- */
{ id: 'EXIT', code: '✓', title: 'Exit ticket Reflecteren', short: 'Exit ticket', group: 'Afsluiten',
theory: '<p>Test of je de kern van de conclusie én van de volledige OVUR-cyclus begrijpt.</p>',
quiz: { pass: 8, qs: [
  { q: 'Wat doe je in de conclusie?', opts: ['Je introduceert nieuwe bronnen.', 'Je beantwoordt de hoofdvraag op basis van je resultaten.', 'Je bespreekt de beperkingen van je steekproef.', 'Je geeft persoonlijke meningen.'], a: 1, sec: 'R1' },
  { q: 'Waar staat de conclusie in je verslag?', opts: ['Voor de methode', 'Na de resultaten en voor een eventuele discussie', 'Na de discussie', 'In de inleiding'], a: 1, sec: 'R1' },
  { q: 'Welke zin hoort in de discussie en niet in de conclusie?', opts: ['"De hypothese wordt bevestigd."', '"Een mogelijke verklaring is dat …"', '"Dit onderzoek ging na of …"', '"Kortom: …"'], a: 1, sec: 'R1' },
  { q: 'Hoe lang is een conclusie meestal?', opts: ['Eén zin', '200 tot 400 woorden', 'Minstens vijf pagina\'s', 'Even lang als het hele verslag'], a: 1, sec: 'R1' },
  { q: 'Waarmee eindig je je conclusie?', opts: ['Een nieuwe onderzoeksvraag', 'Een krachtige slotzin die de essentie samenvat', 'Een lijst met bronnen', 'Een tabel'], a: 1, sec: 'R1' },
  { q: 'Wat is een goede reflectie?', opts: ['Algemene uitspraken zoals "alles ging goed"', 'Eerlijk, concreet en met voorbeelden uit je eigen proces', 'Een samenvatting van je resultaten', 'Kritiek op je groepsgenoten'], a: 1, sec: 'R2' },
  { q: 'Fase O: wat formuleer je bij het oriënteren?', opts: ['Een conclusie', 'Een onderzoeksvraag en hypothese', 'Een datamanagementplan', 'Een discussie'], a: 1 },
  { q: 'Fase V: waarvoor gebruik je de CRAAP-test?', opts: ['Om data te analyseren', 'Om de betrouwbaarheid van bronnen te beoordelen', 'Om een steekproef te trekken', 'Om een hypothese te toetsen'], a: 1 },
  { q: 'Fase U: welke methode gebruik je om een oorzaak-gevolgrelatie te toetsen?', opts: ['Literatuurstudie', 'Interview', 'Experiment', 'Case study'], a: 2 },
  { q: 'Wat is de juiste volgorde van de onderzoekscyclus?', opts: ['Uitvoeren, oriënteren, reflecteren, voorbereiden', 'Oriënteren, voorbereiden, uitvoeren, reflecteren', 'Voorbereiden, oriënteren, uitvoeren, reflecteren', 'Oriënteren, uitvoeren, voorbereiden, reflecteren'], a: 1 }
]}},
/* ---------------- Vakevaluatie ---------------- */
{ id: 'VAK', code: '★', title: 'Vakevaluatie onderzoekscompetentie', short: 'Vakevaluatie', group: 'Afsluiten',
theory: '<p>Nu de lessen onderzoekscompetentie afgelopen zijn en je de onderzoekscyclus volledig doorlopen hebt, evalueer je het vak zelf. Vul alles zo eerlijk mogelijk in. Je antwoorden komen in je PDF. Dank je wel voor je feedback!</p>',
exTitle: 'Vakevaluatie',
ex: [
{ type: 'rubric', src: 'Vakevaluatie vraag 4', q: 'Geef een score aan elk criterium.', cols: ['Uitstekend', 'Goed', 'Voldoende', 'Onvoldoende', 'Niet van toepassing'], rows: [
  { t: 'Deze webapps als theorie achter de onderzoekscyclus', d: ['', '', '', '', ''] },
  { t: 'De instructies van de leerkracht(en) in de klas', d: ['', '', '', '', ''] },
  { t: 'De begeleiding van de leerkracht(en) tijdens het werken aan een onderzoeksonderdeel', d: ['', '', '', '', ''] },
  { t: 'De duidelijkheid van de opdrachtenfiches', d: ['', '', '', '', ''] },
  { t: 'De duidelijkheid van de evaluatiefiches', d: ['', '', '', '', ''] },
  { t: 'De feedback bij de evaluaties', d: ['', '', '', '', ''] }
]},
{ type: 'rubric', src: 'Vakevaluatie vraag 5', q: 'Is het voor jou duidelijk hoe de onderzoekscyclus werkt en hoe je ze stap voor stap moet doorlopen?', cols: ['Ja', 'Nee'], rows: [{ t: 'De onderzoekscyclus is mij duidelijk', d: ['', ''] }] },
{ type: 'open', src: 'Vakevaluatie vraag 6', q: 'Wat zijn de 2 meest positieve punten van de lessen onderzoekscompetentie?', ph: '1. …\n2. …' },
{ type: 'open', src: 'Vakevaluatie vraag 7', q: 'Wat zijn de 2 grootste werkpunten voor de lessen onderzoekscompetentie?', ph: '1. …\n2. …' },
{ type: 'open', src: 'Vakevaluatie vraag 8', q: 'Zijn er nog andere opmerkingen, werkpunten of positieve punten die je wil vermelden? (Schrijf "geen" als je niets wilt toevoegen.)' }
]}
]};
