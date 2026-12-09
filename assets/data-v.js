window.APP = {
id: 'V', name: 'Voorbereiden', pdfColor: [154, 93, 12],
title: 'Voorbereiden: bronnen, methode en planning',
intro: 'Een sterk onderzoek steunt op betrouwbare bronnen en een doordachte aanpak. In deze fase leer je efficiënt zoeken, bronnen kritisch beoordelen, wetenschappelijke en populaire teksten onderscheiden, verantwoord omgaan met AI, een passende methode kiezen en je onderzoek plannen.',
goals: [
  'Je zoekt efficiënt met zoektermen, Booleaanse operatoren en databanken zoals Google Scholar en JSTOR.',
  'Je beoordeelt de betrouwbaarheid van een bron met de CRAAP-test.',
  'Je onderscheidt een krantenartikel, een populair-wetenschappelijk en een wetenschappelijk artikel.',
  'Je gebruikt AI-tools op een ethisch verantwoorde manier.',
  'Je kiest een onderzoeksmethode die past bij je vraag en je maakt een realistische planning.'
],
sections: [
/* ---------------- V1 ---------------- */
{ id: 'V1', title: 'Bronnen zoeken en beoordelen', short: 'Bronnen',
theory: `<div class="grid2">
<div class="mini"><b>Bronnen zoeken</b>Zoek in boeken, wetenschappelijke artikelen en betrouwbare websites. Gebruik databanken zoals <b>Google Scholar</b> en <b>JSTOR</b>.</div>
<div class="mini"><b>Efficiënt zoeken</b>Gebruik specifieke zoektermen die passen bij je onderzoeksvraag, combineer ze in een <span class="kw">zoekstring</span> en gebruik de filters.</div>
<div class="mini"><b>Bronnen beoordelen</b>Is het artikel <span class="kw">peer-reviewed</span>? Wie is de auteur? Is de publicatiedatum recent genoeg?</div>
<div class="mini"><b>Notities organiseren</b>Houd nauwkeurige aantekeningen bij (bronfiches), zodat je alles snel terugvindt.</div>
<div class="mini"><b>AI verantwoord gebruiken</b>AI mag je helpen (ideeën, feedback), maar niet in jouw plaats denken of schrijven. Controleer alles en vermeld je bronnen.</div>
</div>
<h3>Booleaanse operatoren</h3>
<div class="grid2">
<div class="mini"><b>AND</b>Beide termen moeten voorkomen: <i>minder</i>, maar relevantere resultaten.</div>
<div class="mini"><b>OR</b>Minstens één term: <i>meer</i> resultaten. Handig voor synoniemen.</div>
<div class="mini"><b>NOT</b>Sluit een term uit. NOT(appelen OR peren) sluit alles tussen de haakjes uit.</div>
<div class="mini"><b>"Aanhalingstekens"</b>Zoekt een exacte woordgroep, bv. "sociale media".</div>
</div>
<h3>De CRAAP-test</h3>
<div class="scroll"><table class="sc stack"><thead><tr><th>Criterium</th><th>Vraag die je stelt</th></tr></thead><tbody>
<tr><td><b>C</b>urrency (actualiteit)</td><td>Wanneer werd de informatie gepubliceerd of bijgewerkt? Is ze recent genoeg?</td></tr>
<tr><td><b>R</b>elevance (relevantie)</td><td>Past de informatie bij je onderzoeksvraag en je niveau?</td></tr>
<tr><td><b>A</b>uthority (autoriteit)</td><td>Wie is de auteur of uitgever? Is die deskundig?</td></tr>
<tr><td><b>A</b>ccuracy (nauwkeurigheid)</td><td>Is de informatie onderbouwd met bronnen en data? Is ze gecontroleerd (peer review)?</td></tr>
<tr><td><b>P</b>urpose (doel)</td><td>Waarom bestaat de bron: informeren, verkopen, overtuigen? Zijn er belangen?</td></tr>
</tbody></table></div>
<div class="note">Tip tegen verdrinken in bronnen: begin met overzichtsartikelen, lees eerst samenvatting en conclusie, en noteer meteen waarom een bron (niet) bruikbaar is.</div>`,
links: [
  { t: 'Google Scholar', u: 'https://scholar.google.be/', k: 'db', d: 'Probeer: zoek op je eigen onderwerp met AND en OR en vergelijk het aantal resultaten.' },
  { t: 'JSTOR', u: 'https://www.jstor.org/', k: 'db', d: 'Probeer: zoek één wetenschappelijk artikel over je onderwerp en noteer auteur, jaar en tijdschrift.' },
  { t: 'Welke bronnen kan ik gebruiken?', u: 'https://www.scribbr.nl/bronvermelding/welke-bronnen-kan-ik-mijn-scriptie-gebruiken/', d: 'Zoek: welke soorten bronnen geschikt zijn en welke je beter vermijdt.' },
  { t: 'AI-tools verantwoord gebruiken', u: 'https://www.scribbr.nl/category/ai-tools-gebruiken/', d: 'Zoek: drie dingen die wel en drie dingen die niet mogen met AI.' },
  { t: 'Video: efficiënt zoeken naar bronnen', u: 'https://www.youtube.com/watch?v=Xa-g_Og_6zc', d: 'Noteer: twee zoektips die je nog niet kende.' }
],
ex: [
{ type: 'match', src: 'V1 vraag 1', q: 'Is de bron betrouwbaar? Koppel elke bron aan de juiste beoordeling.', pairs: [
  ['Een artikel uit een gerenommeerd wetenschappelijk tijdschrift (2019) over de effecten van klimaatverandering.', 'Betrouwbaar: gecontroleerd door peer review en up-to-date'],
  ['Een blogpost van een onbekende auteur over de voordelen van een keto-dieet op een persoonlijke website.', 'Niet betrouwbaar: onbekende auteur, geen controle op juistheid'],
  ['Een nieuwsartikel van de VRT (2021) over de economische impact van de COVID-19-pandemie.', 'Betrouwbaar: gerenommeerde nieuwsbron en recent'],
  ['Een Wikipedia-pagina over kunstmatige intelligentie.', 'Niet geschikt voor wetenschappelijk gebruik: wel handig voor achtergrond'],
  ['Een rapport van een nationaal statistiekbureau (2020) over werkloosheidscijfers.', 'Betrouwbaar: officiële statistieken op basis van uitgebreide analyses']
]},
{ type: 'match', src: 'nieuw', q: 'Woordenschat: koppel elke letter van de CRAAP-test aan de juiste vraag.', pairs: [
  ['Currency', 'Is de informatie recent genoeg?'],
  ['Relevance', 'Past de informatie bij mijn onderzoeksvraag?'],
  ['Authority', 'Is de auteur of uitgever deskundig?'],
  ['Accuracy', 'Is de informatie onderbouwd en gecontroleerd?'],
  ['Purpose', 'Wil de bron informeren, verkopen of overtuigen?']
]},
{ type: 'classify', src: 'V1 vraag 2', q: 'Beoordeel elke bron met de CRAAP-criteria. Is ze betrouwbaar voor een wetenschappelijk onderzoek?', cols: ['Betrouwbaar', 'Onbetrouwbaar'], rows: [
  { t: 'E-book over digitale marketing, gepubliceerd door een bekend marketingbedrijf in 2015.', a: 1, fb: 'Currency (verouderd in een snel veranderend vakgebied) en Purpose (commercieel belang).' },
  { t: 'Wetenschappelijk artikel over de psychologie van leren, gepubliceerd door een professor van een bekende universiteit in 2021.', a: 0 },
  { t: 'Onderzoeksrapport over energieverbruik, uitgevoerd door een energieleverancier in 2020.', a: 1, fb: 'Purpose: de leverancier heeft er belang bij.' },
  { t: 'Recente YouTube-video over klimaatverandering van een populaire influencer zonder wetenschappelijke achtergrond.', a: 1, fb: 'Authority en Accuracy schieten tekort.' },
  { t: 'Nieuwsbericht van de VRT.', a: 0, fb: 'Een gerenommeerde nieuwsbron is betrouwbaar als achtergrond, al is ze geen wetenschappelijke bron.' },
  { t: 'Een kort antwoord van ChatGPT op een informatieve vraag.', a: 1, fb: 'Accuracy en Authority: geen controleerbare bronnen, soms verzonnen info.' }
]},
{ type: 'classify', src: 'V1 vraag 2 (vervolg)', stack: true, q: 'Op welk CRAAP-criterium schiet elke onbetrouwbare bron vooral tekort?', cols: ['Currency', 'Relevance', 'Authority', 'Accuracy', 'Purpose'], rows: [
  { t: 'E-book over digitale marketing van een marketingbedrijf, 2015.', a: [0, 4] },
  { t: 'Rapport over energieverbruik door een energieleverancier.', a: 4 },
  { t: 'YouTube-video van een influencer zonder wetenschappelijke achtergrond.', a: [2, 3] },
  { t: 'Kort antwoord van ChatGPT.', a: [3, 2] }
]},
{ type: 'mc', src: 'V1 vraag 3', q: 'Je laat ChatGPT onderzoeksvragen genereren over de invloed van sociale media op de mentale gezondheid van jongeren. Je kiest er twee en verfijnt ze met specifiekere prompts. Welke verfijnde vragen dragen bij aan een beter onderzoek?', opts: ['"Wat is de invloed van sociale media op de zelfwaardering van jongeren?" en "Hoe beïnvloeden sociale media de slaapgewoonten van tieners?"', '"Wat is de invloed van sociale media op de zelfwaardering van jongeren, specifiek meisjes tussen 13 en 18 jaar?" en "Hoe beïnvloeden sociale media de slaapgewoonten van tieners, met name het gebruik van Instagram en TikTok?"', '"Welke rol speelt sociale media in de ontwikkeling van angststoornissen bij jongeren?" en "Hoe beïnvloedt de tijd besteed aan sociale media de academische prestaties van jongeren?"', '"Wat is de invloed van sociale media op de zelfwaardering van jongeren?" en "Wat is de relatie tussen sociale media en depressie bij adolescenten?"'], a: 1, fb: 'Welke vragen zijn echt verfijnd, dus specifieker gemaakt?' },
{ type: 'mc', src: 'V1 vraag 4', q: 'ChatGPT geeft feedback op je korte essay over AI en schrijven: "Geef meer concrete voorbeelden en werk enkele nadelen verder uit." Welke verbeterde versie verwerkt die feedback?', opts: ['AI-tools, zoals ChatGPT, hebben een grote invloed op het schrijfproces… Bijvoorbeeld, ChatGPT kan helpen bij het opstellen van onderzoeksvragen of het herschrijven van complexe zinnen. Er zijn ook nadelen, zoals grammaticale fouten en plagiaat. Bovendien kan overmatig gebruik de ontwikkeling van schrijfvaardigheden belemmeren…', 'AI-tools hebben een grote invloed op het schrijfproces. Ze bieden mogelijkheden om teksten te genereren en te verbeteren. Er zijn nadelen, zoals fouten en plagiaat…', 'AI-tools, zoals ChatGPT, zijn handig voor schrijvers. Ze kunnen teksten genereren en verbeteren. Maar er zijn ook nadelen, zoals fouten en plagiaat…', 'AI-tools, zoals ChatGPT, hebben voordelen en nadelen. Ze helpen bij het genereren en verbeteren van teksten. Er kunnen fouten en plagiaat ontstaan…'], a: 0, fb: 'Zoek de versie met concrete voorbeelden én een extra uitgewerkt nadeel.' },
{ type: 'mc', src: 'V1 vraag 5', multi: true, q: 'Wanneer is het gebruik van AI-tools ethisch verantwoord?', opts: ['ChatGPT een tekst laten parafraseren zonder de originele bron te vermelden.', 'ChatGPT gebruiken om suggesties te krijgen voor onderzoeksvragen.', 'Een AI-tool om feedback vragen over grammaticale fouten.', 'ChatGPT een volledig eindwerk laten schrijven.'], a: [1, 2], fb: 'AI mag je ondersteunen, maar niet in jouw plaats schrijven of bronnen verzwijgen.' },
{ type: 'mc', src: 'V1 vraag 6', q: 'Welke operator zorgt voor méér zoekresultaten?', opts: ['AND', 'NOT', 'OR'], a: 2 },
{ type: 'mc', src: 'V1 vraag 7', q: 'Welke zoekopdracht levert minder resultaten op?', opts: ['(diabetes OR kanker) AND dieet', '(diabetes AND kanker) AND dieet'], a: 1, fb: 'Met AND moeten alle termen tegelijk voorkomen.' },
{ type: 'mc', src: 'V1 vraag 8', q: 'Wat is het doel van de NOT-operator?', opts: ['Een zoekopdracht vergroten', 'Enkel zinnen weergeven in de zoekresultaten', 'Een bepaalde term buiten de zoekopdracht laten'], a: 2 },
{ type: 'mc', src: 'V1 vraag 9', q: 'Je zoekt Indische restaurants in Antwerpen. Welke zoekstring geeft de beste resultaten?', opts: ['Indische Restaurants OR Antwerpen', '"Indische restaurants" AND Antwerpen', 'Indische AND Restaurants AND Antwerpen', '"Indische restaurants Antwerpen"'], a: 1, fb: 'Combineer een exacte woordgroep met de plaats.' },
{ type: 'mc', src: 'V1 vraag 10', q: 'Je zoekresultaten bevatten te veel ongerelateerde onderwerpen. Welke operator helpt het meest?', opts: ['OR', 'AND', 'NOT'], a: [2, 1], fb: 'Met NOT sluit je ongewenste onderwerpen uit (AND verfijnt ook).' },
{ type: 'mc', src: 'V1 vraag 11', q: 'NOT vlak voor haakjes zorgt ervoor dat alles binnen de haakjes niet in de zoekopdracht wordt opgenomen, bijvoorbeeld NOT(appelen OR peren).', opts: ['Juist', 'Fout'], a: 0 },
{ type: 'mc', src: 'V1 vraag 12', q: 'Waarom zijn Booleaanse operatoren zo belangrijk?', opts: ['Je vindt sneller de gewenste data.', 'Je onderzoek verloopt veel vlotter.', 'Je bent in staat om op al je vragen een antwoord te vinden.', 'Alle bovenstaande antwoorden zijn correct.'], a: [0, 3], fb: 'Operatoren maken je zoektocht sneller en gerichter.' },
{ type: 'mc', src: 'V1 vraag 13', q: 'Je onderzoeksvraag: "Wat is de impact van sociale media op de mentale gezondheid van tieners?" Welke zoekstring is het meest effectief?', opts: ['Social media AND health AND teenagers', '"Impact of social media on adolescent mental health"', '"Social media influence on teenage mental well-being"', 'Alle bovenstaande zoekstrings zijn effectief'], a: [3, 0], fb: 'Gebruik verschillende formuleringen en synoniemen: elk levert andere relevante bronnen op.' },
{ type: 'mc', src: 'V1 vraag 14', q: 'Met de zoekstring "Social media AND mental health AND teenagers" vind je drie resultaten. Welk is het meest relevant en betrouwbaar?', opts: ['Een wetenschappelijk artikel uit een gerenommeerd tijdschrift (2021) over de effecten van sociale media op adolescenten.', 'Een blogpost over sociale media en mentale gezondheid van een onbekende auteur.', 'Een nieuwsartikel uit een lifestylemagazine (2018) over gezondheidstrends.'], a: 0 },
{ type: 'mc', src: 'V1 vraag 15', q: 'De zoekstring "Impact of social media on adolescent mental health" geeft te veel irrelevante resultaten. Welke verfijnde zoekstring is het best?', opts: ['"Impact of social media"', '"Impact of social media on adolescent mental health" AND "teenagers" NOT "adults"', '"Social media AND mental health"', '"Impact of social media on adolescent mental health" OR "adults"'], a: 1 },
{ type: 'mc', src: 'V1 vraag 16', q: 'Je onderzoekt de invloed van klimaatverandering op biodiversiteit. Welke combinatie van zoektermen en synoniemen gebruik je best om een breed scala aan bronnen te vinden?', opts: ['"Climate change AND biodiversity"', '"Global warming AND species diversity"', '"Impact of climate change on ecological diversity"', 'Alle bovenstaande combinaties'], a: 3, fb: 'Synoniemen vergroten je bereik.' }
]},
/* ---------------- V2 ---------------- */
{ id: 'V2', title: 'Bronnen van dichtbij: krantenartikel en wetenschappelijk artikel', short: 'Krant vs. wetenschap',
theory: `<p>Hoe bericht een krant over wetenschappelijk onderzoek, en hoe verschilt dat van het oorspronkelijke artikel? Je vergelijkt twee bronnen over hetzelfde onderzoek.</p>
<div class="grid2">
<div class="mini"><b>Bron 1: krantenartikel</b><i>De Standaard, 1 oktober 2019, "Wordt de mens weldra 120 jaar?" (samenvatting)</i><br><br>
Onderzoekers van het University College London (UCL) en het Max Planck-instituut in Keulen zetten fruitvliegen op een kuur van drie bestaande medicijnen: lithium, rapamycine en trametinib. Apart verlengde elk middel het leven gemiddeld met 11%, twee samen met 30% en alle drie samen met 48%. Eerder lukte maximaal 20%. Onderzoeker Jorge Castillo-Quan wordt geciteerd uit een persbericht van UCL; de studie verscheen in het vakblad <i>PNAS</i>.<br><br>
Twee Vlaamse experts die niet bij de studie betrokken waren, reageren: verouderingsbiologe Liliane Schoofs (KU Leuven) en Bart Braeckman (UGent), die veroudering bij rondwormen bestudeert. Schoofs is enthousiast maar benadrukt dat eerst meer proeven bij wormen en muizen nodig zijn, en pas daarna bij mensen. Braeckman prijst de studie, maar vindt dat er te weinig aandacht ging naar hoe gezond de extra levenstijd van de vliegen was, en dat de sterk verminderde vruchtbaarheid onderbelicht bleef. "Fruitvliegen zijn geen kleine mensjes." Het anti-agingonderzoek is volgens Schoofs "booming": er gaat veel geld in om.</div>
<div class="mini"><b>Bron 2: wetenschappelijk artikel</b><i>Castillo-Quan, Tain, Kinghorn e.a. (2019). A triple drug combination targeting components of the nutrient-sensing network maximizes longevity. PNAS 116(42), 20817–20819.</i><br><br>
Een kort onderzoeksartikel (brief report) in het Engels, met samenvatting (abstract), inleiding met genummerde literatuurverwijzingen, resultaten met grafieken, discussie, methodesectie (soort vliegen, dosissen, aantallen: 130 tot 200 vrouwelijke vliegen per groep, statistische toetsen) en een vermelding van de bijdragen van elke auteur en van mogelijke belangen. Het artikel is open access: je kunt het volledig lezen via de link hieronder.</div>
</div>
<div class="note">Let op het verschil: de krant vertelt een verhaal voor een breed publiek en laat experts aan het woord. Het wetenschappelijk artikel beschrijft methode en resultaten zo precies dat anderen het onderzoek kunnen controleren.</div>`,
links: [
  { t: 'Bron 2: het volledige PNAS-artikel (open access)', u: 'https://www.pnas.org/doi/10.1073/pnas.1913212116', d: 'Zoek: de samenvatting, de methodesectie en de lijst met referenties.' },
  { t: 'Video: betrouwbaarheid van bronnen', u: 'https://www.youtube.com/watch?v=h7fG97lp4gA', d: 'Bekijk de video vóór je oefening 5 maakt. Noteer de criteria voor een betrouwbare tekst.' }
],
ex: [
{ type: 'mc', src: 'V2 vraag 1', multi: true, q: 'Bron 1: aan welke instellingen werd de studie met fruitvliegjes uitgevoerd?', opts: ['KU Leuven', 'Max Planck-instituut', 'UGent', 'University College London'], a: [1, 3], fb: 'KU Leuven en UGent reageren alleen op de studie.' },
{ type: 'classify', src: 'V2 vraag 2', q: 'Bron 1: juist of fout?', cols: ['Juist', 'Fout'], rows: [
  { t: 'Wetenschappers kunnen nu al de levensduur van mensen drastisch verlengen, net zoals bij fruitvliegjes.', a: 1 },
  { t: 'Liliane Schoofs en Bart Braeckman bestuderen allebei veroudering.', a: 0 },
  { t: 'Volgens Liliane Schoofs kunnen de onderzoekers in een volgende stap meteen testen op mensen uitvoeren.', a: 1, fb: 'Eerst zijn proeven bij wormen en muizen nodig.' },
  { t: 'Je mag de resultaten bij fruitvliegjes één-op-één overzetten naar mensen.', a: 1, fb: '"Fruitvliegen zijn geen kleine mensjes."' },
  { t: 'Jorge Castillo-Quan is de perschef van UCL.', a: 1, fb: 'Hij is onderzoeker; hij wordt geciteerd uit een persbericht.' }
]},
{ type: 'mc', src: 'V2 vraag 3', q: 'Bart Braeckman heeft vragen bij de resultaten. Volgens hem…', opts: ['…is een verlenging van 48% te weinig om van een doorbraak te spreken.', '…zijn de onderzoekers te onervaren om betrouwbaar onderzoek uit te voeren.', '…werd er te weinig aandacht besteed aan de kwaliteit van de gewonnen levensjaren bij de fruitvliegjes.', '…werd er te weinig aandacht besteed aan de kwaliteit van de gewonnen levensjaren bij de rondwormen.'], a: 2 },
{ type: 'mc', src: 'V2 vraag 4', q: 'Wat betekent: "Het anti-agingonderzoek is booming"?', opts: ['Er wordt heel veel tijd en geld besteed aan onderzoek naar antiverouderingsmiddelen.', 'In Vlaanderen, in het bijzonder in Boom, wordt veel geld besteed aan dit onderzoek.', 'Het onderzoek staat nog niet op punt; er moeten nog veel stappen gezet worden.'], a: 0 },
{ type: 'classify', src: 'V2 vraag 5', q: 'Na de video: juist of fout?', cols: ['Juist', 'Fout'], rows: [
  { t: 'Een tekst is betrouwbaarder als hij geschreven is door een expert.', a: 0 },
  { t: 'Commerciële of politieke belangen van de schrijver maken de tekst betrouwbaarder.', a: 1 },
  { t: 'Een wetenschappelijk artikel probeert objectieve informatie te geven.', a: 0 },
  { t: 'Teksten van tien jaar geleden bevatten altijd actuele informatie.', a: 1 },
  { t: 'Wetenschappelijke artikelen worden meestal niet gecontroleerd door andere onderzoekers.', a: 1 },
  { t: 'Peer-reviewed artikelen zijn beoordeeld door onafhankelijke wetenschappers uit hetzelfde vakgebied.', a: 0 },
  { t: 'Referenties maken het mogelijk om zelf de bronnen te lezen en te controleren.', a: 0 },
  { t: 'De impactfactor van een tijdschrift zegt iets over hoe vaak artikelen in dat tijdschrift geciteerd worden.', a: 0 },
  { t: 'Tijdschriften met een hoge impactfactor publiceren altijd betrouwbare artikelen.', a: 1 },
  { t: 'Het is goed om altijd meerdere bronnen te zoeken om de betrouwbaarheid te controleren.', a: 0 }
]},
{ type: 'mc', src: 'V2 vraag 6', q: 'Is bron 1, het krantenartikel, betrouwbaar?', opts: ['Ja, want het is een objectieve beschrijving van het onderzoek in de vorm van een krantenartikel, met reacties van onafhankelijke experts.', 'Nee, want het is een wetenschappelijk artikel waarin de wetenschappers aandacht vragen voor hun ontdekking om geld te verdienen.', 'Nee, want het is een subjectieve beschrijving; de auteurs willen het onderzoek promoten.', 'Ja, want het is geschreven door een wetenschapper.'], a: 0, fb: 'Kijk naar wie het artikel schreef en of er kritische stemmen aan bod komen.' },
{ type: 'mc', src: 'V2 vraag 7', multi: true, q: 'Welke uitspraken zijn correct als je de twee bronnen vergelijkt?', opts: ['Bron 1 is een korte samenvatting van het onderzoek.', 'Bron 1 bevat reacties van onderzoekers die niet betrokken waren bij het onderzoek.', 'De taal verschilt.', 'Bron 2 is uitgebreider en technischer.', 'Bron 1 bevat een interview met de onderzoekers die het onderzoek uitvoerden.', 'Bron 1 bevat geen referenties of bronvermeldingen.', 'Bron 1 bevat gedetailleerdere informatie.'], a: [0, 1, 2, 3, 5], fb: 'De uitvoerende onderzoeker wordt enkel geciteerd uit een persbericht.' },
{ type: 'gap', src: 'nieuw', q: 'Woordenschat: vul de juiste begrippen in.', text: 'Voor publicatie wordt een wetenschappelijk artikel beoordeeld door collega-wetenschappers: dat heet {peer review}. Via de {referenties} kan je zelf de gebruikte bronnen controleren. De {impactfactor} zegt hoe vaak artikelen uit een tijdschrift geciteerd worden. Een goede bron is {objectief} en voldoende {actueel}. Een krantenartikel over onderzoek is een {secundaire} bron.', extra: ['primaire', 'subjectief'] }
]},
/* ---------------- V3 ---------------- */
{ id: 'V3', title: 'Populair-wetenschappelijk versus wetenschappelijk', short: 'Populair vs. wetenschappelijk',
theory: `<p>Ook tussen tijdschriften is er een groot verschil. Je vergelijkt twee artikels over hetzelfde thema: veroudering tegengaan.</p>
<div class="grid2">
<div class="mini"><b>Populair-wetenschappelijk</b><i>Wetenschap in Beeld, nr. 11, 2020: "De droom onsterfelijk te zijn leeft nog" (samenvatting)</i><br><br>Een rijk geïllustreerd tijdschriftartikel voor een breed publiek. Het vertelt hoe de wetenschap pas de laatste 50 jaar begrijpt waarom we verouderen, en stelt dat veroudering in de toekomst misschien een "ziekte" wordt die je kunt genezen. Het werkt met grote foto's, schema's, toegankelijke taal en spannende titels, maar zonder genummerde bronvermeldingen.</div>
<div class="mini"><b>Wetenschappelijk</b><i>Davidsohn, Pezone, Vernet e.a. (2019). A single combination gene therapy treats multiple age-related diseases. PNAS 116(47), 23505–23511.</i><br><br>Een onderzoeksartikel voor vakgenoten over gentherapie bij muizen tegen vier ouderdomsziekten. Het bevat een abstract, vakjargon, methoden, statistiek, grafieken, referenties, de namen van de peer reviewers en een verklaring over belangenconflicten.</div>
</div>
<h3>Kenmerken</h3>
<div class="scroll"><table class="sc stack"><thead><tr><th>Kenmerk</th><th>Wetenschappelijk</th><th>Populair-wetenschappelijk</th></tr></thead><tbody>
<tr><td>Publiek</td><td>Wetenschappers, specialisten</td><td>Leken, breed publiek</td></tr>
<tr><td>Taal</td><td>Vakjargon, complex</td><td>Toegankelijk, verhalend</td></tr>
<tr><td>Bronnen</td><td>Uitgebreide bronvermelding</td><td>Weinig of geen bronvermelding</td></tr>
<tr><td>Controle</td><td>Peer review</td><td>Redactie</td></tr>
<tr><td>Inhoud</td><td>Methode, data, tabellen en grafieken</td><td>Verhaal, foto's, schema's</td></tr>
</tbody></table></div>
<p class="hint">De grens is niet altijd scherp: er bestaat een grijze zone.</p>`,
links: [
  { t: 'Video: wetenschappelijke bronnen', u: 'https://www.youtube.com/watch?v=WYjXlq01Q98', d: 'Kijk aandachtig en noteer de verschillen voor je de vragen beantwoordt.' },
  { t: 'Het wetenschappelijke PNAS-artikel (open access)', u: 'https://www.pnas.org/doi/10.1073/pnas.1910073116', d: 'Zoek: abstract, peer reviewers en de verklaring over belangenconflicten.' }
],
ex: [
{ type: 'classify', src: 'V3 vraag 1', q: 'Juist of fout?', cols: ['Juist', 'Fout'], rows: [
  { t: 'Wetenschappelijke publicaties bevatten altijd bronvermeldingen en verwijzingen naar de literatuur.', a: 0 },
  { t: 'Niet-wetenschappelijke publicaties zijn bedoeld voor specialisten in een onderwerp.', a: 1 },
  { t: 'Het beschrijven van de gebruikte methoden is een belangrijk kenmerk van een wetenschappelijke publicatie.', a: 0 },
  { t: 'Voor een artikel in een wetenschappelijk tijdschrift verschijnt, wordt het gecontroleerd door vakgenoten van de auteur.', a: 0 },
  { t: 'Peer reviewers hebben meestal een belang bij het onderzoek dat ze beoordelen.', a: 1 },
  { t: 'Wetenschappelijke artikelen bevatten vaak grafieken en tabellen.', a: 0 },
  { t: 'Wikipedia wordt beschouwd als een wetenschappelijke bron.', a: 1 },
  { t: 'Er is altijd een duidelijke scheiding tussen wetenschappelijke en niet-wetenschappelijke publicaties.', a: 1 },
  { t: 'Wetenschappelijke publicaties gebruiken vaak complex taalgebruik.', a: 0 },
  { t: 'Bronvermelding is niet nodig in wetenschappelijke artikelen.', a: 1 }
]},
{ type: 'classify', src: 'V3 vraag 2', q: 'Wetenschappelijk of populair-wetenschappelijk?', cols: ['Wetenschappelijk', 'Populair-wetenschappelijk'], rows: [
  { t: 'Deze publicatie is bedoeld voor leken.', a: 1 },
  { t: 'Deze publicatie is bedoeld voor wetenschappers.', a: 0 },
  { t: 'Deze publicatie maakt uitvoerig gebruik van bronvermelding.', a: 0 },
  { t: 'Deze publicatie wordt onafhankelijk beoordeeld door een collega-wetenschapper.', a: 0 },
  { t: 'Deze publicatie maakt uitvoerig gebruik van kwantitatieve gegevens.', a: 0 },
  { t: 'Deze publicatie is geschreven in toegankelijke taal.', a: 1 }
]},
{ type: 'classify', src: 'V3 vraag 3', stack: true, q: 'Pas toe op de twee bronnen: bij welk artikel past de uitspraak?', cols: ['PNAS-artikel (wetenschappelijk)', 'Wetenschap in Beeld (populair-wetenschappelijk)'], rows: [
  { t: 'Deze bron is bedoeld voor leken.', a: 1 },
  { t: 'Deze bron is bedoeld voor wetenschappers.', a: 0 },
  { t: 'Deze bron maakt uitvoerig gebruik van bronvermelding.', a: 0 },
  { t: 'Deze bron werd onafhankelijk beoordeeld door collega-wetenschappers.', a: 0 },
  { t: 'Deze bron maakt uitvoerig gebruik van kwantitatieve gegevens.', a: 0 },
  { t: 'Deze bron is geschreven in toegankelijke taal.', a: 1 },
  { t: 'Deze bron bevat aanschouwelijke schema\'s en illustraties.', a: 1 },
  { t: 'Deze bron gebruikt ingewikkeld jargon.', a: 0 }
]}
]},
/* ---------------- V4 ---------------- */
{ id: 'V4', title: 'Een geschikte onderzoeksmethode kiezen', short: 'Methode',
theory: `<p>Afhankelijk van je onderzoeksvraag kies je een passende methode om gegevens te verzamelen:</p>
<div class="grid2">
<div class="mini"><b>Enquête</b>Kwantitatieve gegevens bij een grote groep.</div>
<div class="mini"><b>Interview of focusgroep</b>Kwalitatieve, diepgaande inzichten.</div>
<div class="mini"><b>Experiment</b>Een hypothese toetsen en oorzaak-gevolg vaststellen.</div>
<div class="mini"><b>Case study</b>Diepgaande analyse van één specifiek geval.</div>
<div class="mini"><b>Observatie</b>Gedrag bestuderen in een natuurlijke setting.</div>
<div class="mini"><b>Literatuurstudie</b>Bestaande kennis verzamelen en kritisch bespreken.</div>
</div>
<p>Denk ook na over de <span class="kw">onderzoeksopzet</span>: <b>descriptief</b> (beschrijven zonder te manipuleren), <b>longitudinaal</b> (dezelfde groep over langere tijd volgen) of <b>experimenteel</b> (variabelen manipuleren en het effect meten).</p>
<div class="note"><b>Ethische overwegingen.</b> Betrek je mensen bij je onderzoek, zorg dan voor <span class="kw">geïnformeerde toestemming</span> en behandel hun gegevens <span class="kw">vertrouwelijk</span> (anoniem, veilig bewaard).</div>`,
links: [
  { t: 'Overzicht onderzoeksmethoden', u: 'https://www.scribbr.nl/category/onderzoeksmethoden/', d: 'Zoek: bij welke soort onderzoeksvraag elke methode het best past.' },
  { t: 'Video: een onderzoeksmethode kiezen', u: 'https://www.youtube.com/watch?v=C4MnG5QH17Y', d: 'Noteer: welke vragen stel je jezelf voor je een methode kiest?' }
],
ex: [
{ type: 'mc', src: 'V4 vraag 1', q: 'Je wilt deze vraag beantwoorden: "Wat is de impact van sociale media op de slaapgewoonten van tieners?" Welke methode is het meest geschikt?', opts: ['Enquête (primair, kwantitatief): om de slaapgewoonten van een grote groep tieners in kaart te brengen.', 'Interview of focusgroep (primair, kwalitatief): voor diepgaande inzichten in ervaringen.', 'Experiment (primair, kwantitatief): om causale relaties te toetsen door slaap te meten voor en na een interventie.', 'Case study (primair, kwalitatief): om één specifiek geval diepgaand te onderzoeken.'], a: [0, 2], fb: 'De vraag gaat over een grote groep (enquête) of over oorzaak en gevolg (experiment).' },
{ type: 'mc', src: 'V4 vraag 2', q: 'Je onderzoekt de relatie tussen werktevredenheid en productiviteit bij werknemers van een groot bedrijf. Welke soort data is het meest geschikt?', opts: ['Secundaire data: bestaande rapporten van andere onderzoekers.', 'Kwantitatieve data: cijfers en statistieken, bv. via een enquête over werktevredenheid en productiviteit.', 'Primaire data: observaties op de werkvloer.', 'Kwalitatieve data: interviews met werknemers.'], a: 1, fb: 'Een relatie tussen twee variabelen bij veel mensen meet je met cijfers.' },
{ type: 'mc', src: 'V4 vraag 3', q: 'Je wilt weten hoe vaak studenten per week sporten en welke sporten ze beoefenen. Welke onderzoeksopzet past het best?', opts: ['Descriptief onderzoek: data verzamelen zonder variabelen te manipuleren, bv. met een enquête.', 'Longitudinaal onderzoek: studenten meerdere keren per jaar bevragen.', 'Experimenteel onderzoek: studenten een sportprogramma laten volgen.', 'Case study: een kleine groep diepgaand observeren en interviewen.'], a: 0 },
{ type: 'mc', src: 'V4 vraag 4', q: 'Je onderzoekt historische trends in werkloosheidscijfers. Welke soort data is het meest geschikt?', opts: ['Kwalitatieve data: interviews met economen.', 'Primaire data: nieuwe enquêtes over werkloosheid.', 'Secundaire data: bestaande rapporten en statistieken van een statistiekbureau.', 'Kwantitatieve data via nieuwe enquêtes.'], a: 2, fb: 'Het verleden kun je niet opnieuw bevragen: gebruik bestaande cijfers.' },
{ type: 'mc', src: 'V4 vraag 5', q: 'Je wilt nieuwe technieken onderzoeken om de productiviteit van werknemers te verbeteren. Welk type onderzoek past het best?', opts: ['Inductief onderzoek: nieuwe theorieën ontwikkelen.', 'Toegepast onderzoek: technieken en procedures ontwikkelen en testen in de praktijk.', 'Verkennend onderzoek: nieuwe aspecten van een probleem verkennen.', 'Fundamenteel onderzoek: kennis en theorie ontwikkelen.'], a: 1 },
{ type: 'match', src: 'nieuw', q: 'Koppel elke methode aan een typisch voorbeeld.', pairs: [
  ['Enquête', 'Vragenlijst bij 250 leerlingen over hun schermtijd'],
  ['Interview', 'Gesprek van een uur met een topsporter over motivatie'],
  ['Experiment', 'Twee klassen, één met en één zonder muziek tijdens een toets'],
  ['Observatie', 'Turven hoeveel leerlingen hun gsm gebruiken op de speelplaats'],
  ['Literatuurstudie', 'Twintig wetenschappelijke artikelen over slaap vergelijken'],
  ['Case study', 'Grondig onderzoek naar één school die de gsm volledig verbood']
]},
{ type: 'classify', src: 'nieuw', q: 'Ethiek: is deze werkwijze in orde?', cols: ['In orde', 'Niet in orde'], rows: [
  { t: 'Je legt deelnemers vooraf uit waarover je onderzoek gaat en vraagt hun toestemming.', a: 0 },
  { t: 'Je publiceert de namen van geïnterviewde leerlingen bij hun citaten.', a: 1, fb: 'Anonimiseer citaten: vertrouwelijkheid.' },
  { t: 'Je bewaart ingevulde vragenlijsten op een gedeelde schijf die iedereen kan openen.', a: 1 },
  { t: 'Een deelnemer mag op elk moment stoppen zonder gevolgen.', a: 0 }
]}
]},
/* ---------------- V5 ---------------- */
{ id: 'V5', title: 'Je onderzoek plannen', short: 'Planning',
theory: `<ol class="steps">
<li><span><b>Stel een tijdlijn op.</b> Bepaal wanneer je data verzamelt, wanneer je analyseert en wanneer je verslag of presentatie klaar moet zijn.</span></li>
<li><span><b>Identificeer mijlpalen.</b> Markeer deadlines voor de onderdelen van je project en andere stappen die je niet mag missen.</span></li>
<li><span><b>Verdeel de taken.</b> Werk je in groep, verdeel de taken eerlijk, zorg dat iedereen weet wat hij of zij moet doen en geef regelmatig updates.</span></li>
</ol>
<div class="note">Plan ook <b>rust en buffertijd</b> in. Wie alles op de laatste dag wil doen, krijgt last-minute verrassingen en meer stress.</div>`,
links: [
  { t: 'Tijdsplanning maken', u: 'https://www.scribbr.nl/starten-met-je-scriptie/tijdsplanning-scriptie/', d: 'Zoek: de fasen van een planning en drie tips om ze vol te houden.' }
],
ex: [
{ type: 'mc', src: 'V5 vraag 1', q: 'Wat is de eerste fase van een tijdsplanning voor een eindwerk?', opts: ['Evaluatiefase', 'Schrijffase', 'Verkennende fase', 'Onderzoeksfase'], a: 2 },
{ type: 'mc', src: 'V5 vraag 2', q: 'Welke activiteit hoort bij de startfase?', opts: ['Conclusie schrijven', 'Informatie verzamelen', 'Resultaten opschrijven', 'Data-analyse uitvoeren'], a: 1 },
{ type: 'mc', src: 'V5 vraag 3', q: 'Wat is een belangrijke tip voor het maken van een tijdsplanning?', opts: ['Gebruik alleen pen en papier', 'Plan geen rust in', 'Werk zoveel mogelijk in één keer af', 'Houd de weekends vrij'], a: 3, fb: 'Rust inplannen helpt je om het vol te houden.' },
{ type: 'mc', src: 'V5 vraag 4', q: 'Wat is een voordeel van een goede tijdsplanning?', opts: ['Minder overzicht hebben', 'Gestructureerd te werk gaan', 'Last-minute verrassingen', 'Meer stress ervaren'], a: 1 },
{ type: 'mc', src: 'V5 vraag 5', q: 'Hoe kun je effectief samenwerken in een groepsproject?', opts: ['Bespreek geen voortgang', 'Werk alleen aan je eigen deel', 'Verdeel verantwoordelijkheden eerlijk', 'Vergader nooit'], a: 2 },
{ type: 'order', src: 'nieuw', q: 'Zet de fasen van een onderzoeksplanning in de juiste volgorde.', items: ['Verkennende fase: onderwerp kiezen, oriënteren, onderzoeksvraag', 'Voorbereiding: bronnen zoeken, methode kiezen, planning maken', 'Onderzoeksfase: data verzamelen', 'Analysefase: data verwerken en analyseren', 'Schrijffase: resultaten, conclusie en reflectie', 'Evaluatiefase: nalezen, feedback verwerken en indienen'] },
{ type: 'plan', src: 'nieuw · planner', q: 'Maak je eigen planning: kies een datum voor minstens drie mijlpalen en noteer wie wat doet.', need: 3, rows: ['Onderwerp en onderzoeksvraag vastgelegd', 'Bronnen verzameld en beoordeeld', 'Methode gekozen en instrument klaar (vragenlijst, observatieschema…)', 'Data verzameld', 'Data geanalyseerd', 'Conclusie en reflectie geschreven', 'Eindversie ingediend'] }
]},
/* ---------------- Exit ticket ---------------- */
{ id: 'EXIT', code: '✓', title: 'Exit ticket Voorbereiden', short: 'Exit ticket', group: 'Afsluiten',
theory: '<p>Test of je de kern van de fase Voorbereiden begrijpt. Werk zelfstandig.</p>',
quiz: { pass: 8, qs: [
  { q: 'Welke zoekstring levert de meeste resultaten op?', opts: ['jongeren AND sport', 'jongeren OR adolescenten', 'jongeren NOT sport', '"jongeren en sport"'], a: 1, sec: 'V1' },
  { q: 'Je wilt artikelen over fastfood, maar niet over hamburgers. Welke operator gebruik je?', opts: ['AND', 'OR', 'NOT', 'Aanhalingstekens'], a: 2, sec: 'V1' },
  { q: 'Een website van een frisdrankproducent stelt dat suiker geen invloed heeft op overgewicht. Welk CRAAP-criterium is hier het grootste probleem?', opts: ['Currency', 'Relevance', 'Authority', 'Purpose'], a: 3, sec: 'V1' },
  { q: 'Welk gebruik van AI is ethisch verantwoord?', opts: ['AI je inleiding laten schrijven en die als eigen werk indienen', 'AI vragen om feedback op de structuur van je tekst en die zelf verwerken', 'AI-teksten parafraseren zonder bron', 'AI laten verzinnen welke resultaten je onderzoek had'], a: 1, sec: 'V1' },
  { q: 'Wat is peer review?', opts: ['De redactie controleert spelfouten.', 'Onafhankelijke vakgenoten beoordelen een artikel voor publicatie.', 'Lezers geven sterren aan een artikel.', 'De auteur leest zijn eigen tekst na.'], a: 1, sec: 'V2' },
  { q: 'Waarom is een krantenartikel over een studie geen wetenschappelijke bron?', opts: ['Kranten zijn altijd onbetrouwbaar.', 'Het vat het onderzoek samen voor een breed publiek, zonder methode, data en referenties.', 'Het is te recent.', 'Er staan geen foto\'s in.'], a: 1, sec: 'V2' },
  { q: 'Welk kenmerk hoort bij een populair-wetenschappelijk artikel?', opts: ['Uitgebreide bronvermelding', 'Toegankelijke taal en veel illustraties', 'Peer review', 'Methodesectie met statistiek'], a: 1, sec: 'V3' },
  { q: 'Je wilt weten of een nieuwe studiemethode betere toetsresultaten oplevert. Welke methode past het best?', opts: ['Literatuurstudie', 'Experiment', 'Observatie', 'Case study'], a: 1, sec: 'V4' },
  { q: 'Wat betekent geïnformeerde toestemming?', opts: ['Deelnemers weten waarover het onderzoek gaat en stemmen vrijwillig in.', 'De leerkracht geeft toestemming in de plaats van de leerlingen.', 'Je informeert deelnemers achteraf.', 'Deelnemers moeten hun naam publiceren.'], a: 0, sec: 'V4' },
  { q: 'Wat is een mijlpaal in een planning?', opts: ['Een pauze', 'Een belangrijk tussentijds moment of deadline', 'Het einde van het schooljaar', 'Een taak die je mag overslaan'], a: 1, sec: 'V5' }
]}},
/* ---------------- Zelfevaluatie ---------------- */
{ id: 'ZELF', code: '★', title: 'Zelfevaluatie Voorbereiden', short: 'Zelfevaluatie', group: 'Afsluiten',
theory: `<ul><li><b>Reflecteer:</b> neem even de tijd om na te denken over je ervaringen tijdens deze fase voor je de rubric invult.</li><li><b>Wees eerlijk:</b> geef jezelf een eerlijke beoordeling op basis van de beschrijvingen.</li><li><b>Plan verbeteringen:</b> gebruik je evaluatie om te bepalen waar je je leerproces kunt verbeteren.</li></ul>`,
exTitle: 'Zelfevaluatie',
ex: [
{ type: 'rubric', src: 'Zelfevaluatie vraag 1', q: 'Vul de rubric in.', cols: ['Uitstekend', 'Goed', 'Voldoende', 'Onvoldoende'], rows: [
  { t: 'Tijdsbesteding', d: ['Ik heb mijn tijd zeer efficiënt gebruikt en geen moment verspild.', 'Ik heb mijn tijd goed gebruikt, met minimale tijdverspilling.', 'Ik heb mijn tijd redelijk gebruikt, maar kon efficiënter zijn.', 'Ik heb veel tijd verspild of niet effectief aan taken gewerkt.'] },
  { t: 'Verwerking', d: ['Ik heb alle onderdelen volledig begrepen.', 'Ik heb de meeste onderdelen goed begrepen.', 'Ik heb de basisbegrippen begrepen, maar had moeite met details.', 'Ik heb moeite gehad om het leerpad te begrijpen.'] },
  { t: 'Motivatie', d: ['Ik was zeer gemotiveerd en vond het leerpad erg interessant.', 'Ik was goed gemotiveerd en had interesse in de meeste onderdelen.', 'Mijn motivatie was voldoende om door het leerpad te komen.', 'Ik had weinig tot geen motivatie om het leerpad te volgen.'] },
  { t: 'Transfer', d: ['Ik kan de geleerde stof zelfstandig in nieuwe situaties toepassen.', 'Ik kan veel van wat ik heb geleerd in praktijk brengen.', 'Ik kan sommige dingen die ik heb geleerd toepassen.', 'Ik vind het moeilijk om de leerstof buiten de les toe te passen.'] }
]},
{ type: 'open', src: 'Zelfevaluatie vraag 2', q: 'Verwoord je verbeterpunten in een korte tekst van 100 tot 120 woorden.', min: 100, max: 120, guide: ['Wat lukte goed bij het zoeken en beoordelen van bronnen?', 'Wat ga je concreet anders doen in de fase Uitvoeren?'] }
]}
]};
