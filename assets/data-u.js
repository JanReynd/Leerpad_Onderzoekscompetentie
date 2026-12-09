const ZE_ROWS = [
  { t: 'Tijdsbesteding', d: ['Ik heb mijn tijd zeer efficiënt gebruikt en geen moment verspild.', 'Ik heb mijn tijd goed gebruikt, met minimale tijdverspilling.', 'Ik heb mijn tijd redelijk gebruikt, maar kon efficiënter zijn.', 'Ik heb veel tijd verspild of niet effectief aan taken gewerkt.'] },
  { t: 'Verwerking', d: ['Ik heb alle onderdelen volledig begrepen.', 'Ik heb de meeste onderdelen goed begrepen.', 'Ik heb de basisbegrippen begrepen, maar had moeite met details.', 'Ik heb moeite gehad om het leerpad te begrijpen.'] },
  { t: 'Motivatie', d: ['Ik was zeer gemotiveerd en vond het leerpad erg interessant.', 'Ik was goed gemotiveerd en had interesse in de meeste onderdelen.', 'Mijn motivatie was voldoende om door het leerpad te komen.', 'Ik had weinig tot geen motivatie om het leerpad te volgen.'] },
  { t: 'Transfer', d: ['Ik kan de geleerde stof zelfstandig in nieuwe situaties toepassen.', 'Ik kan veel van wat ik heb geleerd in praktijk brengen.', 'Ik kan sommige dingen die ik heb geleerd toepassen.', 'Ik vind het moeilijk om de leerstof buiten de les toe te passen.'] }
];
const G = 'U1 Onderzoeksmethoden';
window.APP = {
id: 'U', name: 'Uitvoeren', pdfColor: [46, 125, 79],
title: 'Uitvoeren: methoden toepassen, data verzamelen en analyseren',
intro: 'Nu voer je je onderzoek echt uit. Je verkent zes onderzoeksmethoden, leert hoe je gestructureerd en betrouwbaar data verzamelt en hoe je die data analyseert om je onderzoeksvraag te beantwoorden.',
goals: [
  'Je kent de kenmerken, stappen en valkuilen van zes onderzoeksmethoden: literatuurstudie, observatie, enquête, experiment, interview en case study.',
  'Je volgt een stappenplan om valide en betrouwbare data te verzamelen en je operationaliseert een begrip.',
  'Je vat data samen met centrummaten en spreidingsmaten en je begrijpt hoe je een hypothese toetst.'
],
sections: [
/* ---------- U1a Literatuurstudie ---------- */
{ id: 'U1A', code: 'U1a', group: G, title: 'Literatuurstudie', short: 'Literatuurstudie',
theory: `<p>Een <span class="kw">literatuurstudie</span> (literatuuronderzoek) verzamelt bestaande kennis over een onderwerp uit wetenschappelijke artikelen, boeken, papers, scripties en archiefmateriaal. Het doel is niet alles op te sommen, maar de meest relevante informatie <b>kritisch te bespreken</b>. Zo vormt ze de basis voor je probleemanalyse of je <span class="kw">theoretisch kader</span>.</p>
<ol class="steps"><li><span><b>Voorbereiden:</b> oriënteer je op het onderwerp en stel een lijst met zoekwoorden op.</span></li><li><span><b>Literatuur verzamelen:</b> zoek doelgericht in databanken zoals Google Scholar, JSTOR en PiCarta.</span></li><li><span><b>Beoordelen en selecteren:</b> toets op relevantie en wetenschappelijke kwaliteit; lees samenvatting en conclusie, let op de deskundigheid van de auteurs en kies recente bronnen.</span></li><li><span><b>Verwerken:</b> analyseer kritisch, zoek patronen en thema's en plaats je eigen onderzoek in de bestaande kennis.</span></li></ol>`,
links: [
  { t: 'Literatuuronderzoek', u: 'https://www.scribbr.nl/scriptie-structuur/literatuuronderzoek/', d: 'Zoek: hoe je de gevonden literatuur ordent (bv. per thema) in plaats van ze op te sommen.' },
  { t: 'Video: literatuuronderzoek in 6 stappen', u: 'https://www.youtube.com/watch?v=UPzM4-FblqE', d: 'Noteer: de zes stappen uit de video en vergelijk ze met de vier stappen hiernaast.' }
],
ex: [
{ type: 'order', src: 'nieuw', q: 'Zet de vier stappen van een literatuurstudie in de juiste volgorde.', items: ['Voorbereiden: oriënteren en zoekwoorden opstellen', 'Literatuur verzamelen in databanken', 'Literatuur beoordelen en selecteren', 'Literatuur verwerken: kritisch bespreken en verbanden leggen'] },
{ type: 'classify', src: 'nieuw', q: 'Juist of fout?', cols: ['Juist', 'Fout'], rows: [
  { t: 'Een goede literatuurstudie somt zoveel mogelijk bronnen op, één per alinea.', a: 1, fb: 'Je bespreekt de bronnen kritisch en legt verbanden.' },
  { t: 'Je beoordeelt bronnen onder meer op relevantie, wetenschappelijke kwaliteit en actualiteit.', a: 0 },
  { t: 'Een literatuurstudie kan het theoretisch kader van je onderzoek vormen.', a: 0 },
  { t: 'Een literatuurstudie levert primaire data op.', a: 1, fb: 'Je gebruikt bestaande kennis: secundaire data.' }
]}
]},
/* ---------- U1b Observatie ---------- */
{ id: 'U1B', code: 'U1b', group: G, title: 'Observatie', short: 'Observatie',
theory: `<p>Bij een <span class="kw">observatie</span> kijk en luister je naar wat mensen doen en zeggen in een bepaalde situatie, om gedrag vast te leggen en te analyseren.</p>
<div class="grid2">
<div class="mini"><b>Participerend</b>Je neemt zelf actief deel. Diepere en onverwachte inzichten, maar je kunt de situatie beïnvloeden.</div>
<div class="mini"><b>Niet-participerend</b>Je blijft op afstand. Betrouwbaarder en meer valide, maar minder diepgaand.</div>
<div class="mini"><b>Gestructureerd</b>Met een vooraf opgesteld <span class="kw">observatieschema</span>: consistent en vergelijkbaar. Geschikt als je al duidelijke vragen hebt.</div>
<div class="mini"><b>Ongestructureerd</b>Zoveel mogelijk informatie zonder vast schema. Nuttig als je probleem nog niet scherp is.</div>
</div>
<p><b>Wanneer observeren?</b> Bij een hoe- of wat-vraag, als er weinig bekend is over gedrag in een situatie, als je fenomenen in hun natuurlijke setting wilt bestuderen, of als zelfrapportage niet betrouwbaar is. Denk aan <b>anonimiteit</b> en <b>toestemming</b>.</p>`,
links: [
  { t: 'Observaties', u: 'https://www.scribbr.nl/onderzoeksmethoden/observaties/', d: 'Zoek: een voorbeeld van een observatieschema.' },
  { t: 'Video 1 over observatieonderzoek', u: 'https://www.youtube.com/watch?v=RQuySkz3Qhw', d: 'Let op: wat wordt er geobserveerd en hoe wordt het genoteerd?' },
  { t: 'Video 2 over observatieonderzoek', u: 'https://www.youtube.com/watch?v=UmzQjYNTlgw', d: 'Noteer: een voordeel en een nadeel van deze aanpak.' }
],
ex: [
{ type: 'classify', src: 'nieuw', stack: true, q: 'Welke vorm van observatie wordt hier gebruikt? Duid in elke groep één vorm aan.', cols: ['Participerend', 'Niet-participerend', 'Gestructureerd', 'Ongestructureerd'], groups: [[0, 1], [2, 3]], rows: [
  { t: 'Een onderzoeker speelt een seizoen mee in een voetbalploeg en noteert achteraf alles wat opvalt over de groepssfeer.', a: [[0], [3]] },
  { t: 'Een leerling telt vanaf de tribune met een turflijst hoe vaak spelers een scheidsrechter aanspreken.', a: [[1], [2]] },
  { t: 'Een onderzoeker zit achteraan in de klas en noteert met een vast schema wie het woord neemt.', a: [[1], [2]] }
]},
{ type: 'mc', src: 'nieuw', q: 'Wanneer is observatie de beste keuze?', opts: ['Als je wilt weten wat mensen denken over hun toekomst.', 'Als je gedrag in een natuurlijke setting wilt bestuderen en mensen hun eigen gedrag niet goed kunnen inschatten.', 'Als je historische cijfers wilt vergelijken.', 'Als je een hypothese over een geneesmiddel wilt toetsen.'], a: 1 }
]},
/* ---------- U1c Enquête ---------- */
{ id: 'U1C', code: 'U1c', group: G, title: 'Enquête', short: 'Enquête',
theory: `<p>Met een <span class="kw">enquête</span> (vragenlijst), online of offline, verzamel je meningen, ervaringen en feiten van een grote groep. Meestal kwantitatief, soms kwalitatief of mixed methods.</p>
<ul>
<li>Zorg dat je vragen <b>valide</b> zijn en bij je onderzoeksvraag passen. Gebruik bij voorkeur bestaande, gevalideerde vragenlijsten.</li>
<li>Vaak gebruik je een 5- of 7-punts <span class="kw">likertschaal</span> (helemaal oneens … helemaal eens).</li>
<li>Test je vragenlijst eerst bij een kleine groep: een <span class="kw">pilot</span>.</li>
<li><b>Betrouwbaarheid:</b> neem de vragenlijst steeds op dezelfde manier af en vermijd fouten in de analyse. <b>Validiteit:</b> operationaliseer je begrippen correct en kies een <span class="kw">representatieve steekproef</span>.</li>
<li><b>Online</b>: makkelijk te verspreiden en te analyseren, maar je bereikt niet altijd de juiste doelgroep. <b>Offline</b>: meer controle, maar tijdsintensief en meer kans op <span class="kw">sociaal wenselijke antwoorden</span>.</li>
<li>Houd het kort: na ongeveer <b>8 minuten</b> haken respondenten af. Vermeld vooraf hoe lang het duurt.</li>
</ul>`,
links: [
  { t: 'Enquête in je onderzoek', u: 'https://www.scribbr.nl/onderzoeksmethoden/enquete-in-je-scriptie/', d: 'Zoek: vijf tips om goede enquêtevragen te formuleren.' },
  { t: 'Steekproef trekken', u: 'https://www.scribbr.nl/onderzoeksmethoden/steekproef-in-je-scriptie/', d: 'Zoek: het verschil tussen een aselecte en een selecte steekproef.' },
  { t: 'Video: populatie en steekproeftrekking', u: 'https://www.youtube.com/watch?v=7VxxMN_fVVk', d: 'Noteer: wat is het verschil tussen populatie en steekproef?' },
  { t: 'Video: een enquête in de praktijk', u: 'https://www.youtube.com/watch?v=RskpI2aVvbg', d: 'Let op: hoe meten de onderzoekers iets dat moeilijk meetbaar is?' }
],
ex: [
{ type: 'classify', src: 'nieuw', q: 'Is deze enquêtevraag goed geformuleerd?', cols: ['Goed', 'Niet goed'], rows: [
  { t: '"Hoeveel uur per dag gebruik je gemiddeld je smartphone? (minder dan 1 uur / 1–2 uur / 2–4 uur / meer dan 4 uur)"', a: 0 },
  { t: '"Vind je niet ook dat de schoolkantine veel te duur is?"', a: 1, fb: 'Sturende vraag: ze duwt de respondent in één richting.' },
  { t: '"Hoe tevreden ben je over de prijs en de kwaliteit van de maaltijden?"', a: 1, fb: 'Dubbele vraag: prijs en kwaliteit apart bevragen.' },
  { t: '"Ik voel me veilig op de speelplaats. (helemaal oneens 1 – 5 helemaal eens)"', a: 0 }
]},
{ type: 'mc', src: 'nieuw', q: 'Waarom neem je eerst een pilot af?', opts: ['Om meteen genoeg respondenten te hebben.', 'Om te controleren of de vragen duidelijk zijn en de enquête niet te lang duurt.', 'Om de resultaten te voorspellen.', 'Omdat het verplicht is bij online enquêtes.'], a: 1 }
]},
/* ---------- U1d Experiment ---------- */
{ id: 'U1D', code: 'U1d', group: G, title: 'Experiment', short: 'Experiment',
theory: `<p>In een <span class="kw">experiment</span> manipuleer je een of meer <b>onafhankelijke variabelen</b> en meet je het effect op een of meer <b>afhankelijke variabelen</b>. Bijvoorbeeld: hoe beïnvloedt telefoongebruik voor het slapen het aantal uren slaap?</p>
<ol class="steps"><li><span>Formuleer een duidelijke onderzoeksvraag en breng de variabelen in kaart.</span></li><li><span>Stel hypothesen op: H0 (geen effect) en H1 (wel effect).</span></li><li><span>Ontwerp de condities: hoe manipuleer je de onafhankelijke variabele en hoe meet je de afhankelijke?</span></li><li><span>Wijs deelnemers willekeurig toe (<span class="kw">randomisatie</span>) en voorzie een <span class="kw">controlegroep</span>.</span></li><li><span>Kies een design: <b>between-subjects</b> (elke groep krijgt een andere conditie) of <b>within-subjects</b> (dezelfde groep doorloopt alle condities).</span></li></ol>
<div class="note">Kun je deelnemers niet willekeurig toewijzen (bv. bestaande klassen), dan spreek je van een <b>quasi-experiment</b>.</div>`,
links: [
  { t: 'Experimenteel onderzoek', u: 'https://www.scribbr.nl/onderzoeksmethoden/experimenteel-onderzoek/', d: 'Zoek: de vijf stappen van een experimenteel design.' },
  { t: 'Quasi-experimenteel onderzoek', u: 'https://www.scribbr.nl/onderzoeksmethoden/quasi-experimenteel/', d: 'Zoek: wanneer kies je voor een quasi-experiment?' },
  { t: 'Video: een experiment in de praktijk', u: 'https://www.youtube.com/watch?v=Zw2adnxJZQ8', d: 'Benoem: de onafhankelijke en de afhankelijke variabele.' },
  { t: 'Video: het zuivere experiment', u: 'https://www.youtube.com/watch?v=MGNB7xdP6jk', d: 'Noteer: waarom zijn randomisatie en een controlegroep zo belangrijk?' }
],
ex: [
{ type: 'gap', src: 'nieuw', q: 'Woordenschat: vul aan.', text: 'Je wilt weten of muziek tijdens het studeren de toetsscore beïnvloedt. Muziek is de {onafhankelijke} variabele, de toetsscore de {afhankelijke} variabele. Je verdeelt leerlingen door loting over de groepen: dat heet {randomisatie}. De groep die zonder muziek studeert, is de {controlegroep}. Krijgt elke leerling één conditie, dan is het een {between-subjects} design; doorloopt elke leerling beide condities, dan is het een {within-subjects} design. Werk je met bestaande klassen zonder loting, dan voer je een {quasi-experiment} uit.', extra: ['steekproef', 'pilot'] }
]},
/* ---------- U1e Interview ---------- */
{ id: 'U1E', code: 'U1e', group: G, title: 'Interview', short: 'Interview',
theory: `<p>Bepaal eerst of je kwalitatief of kwantitatief onderzoek doet.</p>
<div class="grid2">
<div class="mini"><b>Gestructureerd</b>Iedereen krijgt dezelfde vragen in dezelfde volgorde. Betrouwbaar en geschikt voor kwantitatief onderzoek.</div>
<div class="mini"><b>Semigestructureerd</b>Een vragenlijst als leidraad, maar je kunt doorvragen op interessante antwoorden.</div>
<div class="mini"><b>Ongestructureerd</b>Een open gesprek rond een thema. Veel detail, minder vergelijkbaar.</div>
</div>
<p><b>Afname:</b> face-to-face (non-verbale signalen, maar tijdrovend), telefonisch of via e-mail (sneller en goedkoper, minder persoonlijk). Hoe meer interviews, hoe representatiever. Bereid een vragenlijst voor, neem professioneel af, en daarna <span class="kw">transcribeer</span> en <span class="kw">codeer</span> je de interviews om ze te analyseren.</p>`,
links: [
  { t: 'Soorten interviews', u: 'https://www.scribbr.nl/onderzoeksmethoden/soorten-interviews/', d: 'Zoek: bij welk soort onderzoek elk type interview past.' },
  { t: 'Stappenplan interview', u: 'https://www.scribbr.nl/onderzoeksmethoden/stappenplan-interview/', d: 'Zoek: de stappen van voorbereiding tot verwerking.' },
  { t: 'Video: goed en betrouwbaar onderzoek', u: 'https://www.youtube.com/watch?v=vt2VKnALd_Q', d: 'Noteer: twee tips voor een betrouwbaar interview.' }
],
ex: [
{ type: 'match', src: 'nieuw', q: 'Koppel elke situatie aan het juiste type interview.', pairs: [
  ['Je stelt 40 leerlingen exact dezelfde 10 vragen in dezelfde volgorde en verwerkt de antwoorden in een tabel.', 'Gestructureerd interview'],
  ['Je hebt 8 hoofdvragen, maar vraagt door als een leerkracht iets interessants vertelt.', 'Semigestructureerd interview'],
  ['Je laat een oud-leerling vrij vertellen over haar schooltijd, zonder vaste vragen.', 'Ongestructureerd interview']
]},
{ type: 'order', src: 'nieuw', q: 'Zet de stappen van een interview in de juiste volgorde.', items: ['Type interview kiezen en vragenlijst opstellen', 'Respondenten zoeken en een afspraak maken', 'Interview afnemen (en opnemen met toestemming)', 'Interview transcriberen', 'Antwoorden coderen en analyseren'] }
]},
/* ---------- U1f Case study ---------- */
{ id: 'U1F', code: 'U1f', group: G, title: 'Case study', short: 'Case study',
theory: `<p>Een <span class="kw">case study</span> is een gedetailleerd onderzoek naar één specifiek onderwerp: een persoon, groep, plaats, gebeurtenis, organisatie of fenomeen. Het doel is concrete, contextuele en diepgaande kennis. Je combineert vaak methoden: interviews, observaties, primaire en secundaire bronnen.</p>
<ul>
<li>Kies een <b>ongebruikelijke</b> of weinig onderzochte case voor nieuwe inzichten, of een <b>representatieve</b> case als voorbeeld van een breder fenomeen.</li>
<li><b>Baken de case goed af</b> en leg uit hoe ze zich verhoudt tot bestaande theorieën.</li>
<li>Begin met een <span class="kw">theoretisch kader</span>, verzamel data, analyseer, en koppel je resultaten in je verslag aan de literatuur.</li>
</ul>
<p>Een case study kan nieuwe inzichten bieden, aannames nuanceren of weerleggen, praktische oplossingen aandragen en suggesties geven voor vervolgonderzoek.</p>`,
links: [
  { t: 'Case study', u: 'https://www.scribbr.nl/onderzoeksmethoden/case-study/', d: 'Zoek: hoe kies je een geschikte case?' },
  { t: 'Video: waarom word je ongelukkig van chips en chocola?', u: 'https://www.youtube.com/watch?v=-CjtxI3tWZo', d: 'Bekijk: welke case staat centraal en welke data worden gebruikt?' },
  { t: 'Video: hoe kan 5000 euro je hele leven veranderen?', u: 'https://www.youtube.com/watch?v=BjNCte7tRlw', d: 'Noteer: wat leert deze ene case ons over een breder fenomeen?' }
],
ex: [
{ type: 'classify', src: 'nieuw', q: 'Juist of fout?', cols: ['Juist', 'Fout'], rows: [
  { t: 'Een case study onderzoekt één afgebakend geval grondig.', a: 0 },
  { t: 'Bij een case study gebruik je altijd uitsluitend kwantitatieve data.', a: 1 },
  { t: 'Een ongebruikelijke case kan nieuwe inzichten opleveren.', a: 0 },
  { t: 'De resultaten van één case kun je zonder meer veralgemenen naar alle gevallen.', a: 1, fb: 'Wees voorzichtig met veralgemenen; koppel aan de literatuur.' }
]}
]},
/* ---------- U1g Overzicht ---------- */
{ id: 'U1G', code: 'U1', group: G, title: 'De zes methoden in één overzicht', short: 'Overzicht methoden',
theory: `<div class="scroll"><table class="sc stack"><thead><tr><th>Methode</th><th>Data</th><th>Sterk in</th></tr></thead><tbody>
<tr><td>Literatuurstudie</td><td>Secundair</td><td>Bestaande kennis kritisch samenbrengen</td></tr>
<tr><td>Observatie</td><td>Primair, kwalitatief en/of kwantitatief</td><td>Gedrag in de natuurlijke setting</td></tr>
<tr><td>Enquête</td><td>Primair, meestal kwantitatief</td><td>Meningen en kenmerken van een grote groep</td></tr>
<tr><td>Experiment</td><td>Primair, kwantitatief</td><td>Oorzaak-gevolg toetsen</td></tr>
<tr><td>Interview</td><td>Primair, meestal kwalitatief</td><td>Diepgaand inzicht in ervaringen en meningen</td></tr>
<tr><td>Case study</td><td>Primair en secundair, meestal kwalitatief</td><td>Eén geval diepgaand en in context begrijpen</td></tr>
</tbody></table></div>`,
ex: [
{ type: 'match', src: 'nieuw', q: 'Bij welke methode hoort elk kenmerk?', pairs: [
  ['Likertschaal en pilot', 'Enquête'],
  ['Controlegroep en randomisatie', 'Experiment'],
  ['Observatieschema', 'Observatie'],
  ['Transcriberen en coderen', 'Interview'],
  ['Zoeken in Google Scholar en JSTOR', 'Literatuurstudie'],
  ['Eén afgebakend geval diepgaand bestuderen', 'Case study'],
  ['Risico op sociaal wenselijke antwoorden bij offline afname', 'Enquête'],
  ['Between- of within-subjects design', 'Experiment'],
  ['Participerend of niet-participerend', 'Observatie'],
  ['Semigestructureerd met doorvragen', 'Interview']
]},
{ type: 'gap', src: 'nieuw', q: 'Woordenschat: vul aan.', text: 'Bij een enquête test je de vragenlijst eerst in een {pilot}. Je kiest een {representatieve} steekproef zodat je resultaten iets zeggen over de hele populatie. Antwoorden die mensen geven om goed over te komen, noemen we {sociaal wenselijke} antwoorden. Na een interview {transcribeer} je het gesprek. Wie zelf meedoet in de situatie die hij bestudeert, doet aan {participerende} observatie. Een vooraf opgestelde lijst met te observeren gedrag heet een {observatieschema}.', extra: ['controlegroep', 'hypothese'] }
]},
/* ---------- U2 ---------- */
{ id: 'U2', group: 'Data verzamelen en analyseren', title: 'Data verzamelen', short: 'Data verzamelen',
theory: `<p>Data verzamelen helpt je je onderzoeksvragen te beantwoorden met valide en betrouwbare resultaten. Volg dit stappenplan:</p>
<ol class="steps">
<li><span><b>Bepaal het doel van je onderzoek.</b> Formuleer een probleemstelling en onderzoeksvragen. Zo weet je of je <b>kwantitatieve</b> data (getallen, statistische toetsen) of <b>kwalitatieve</b> data (woorden, categoriseren en interpreteren) nodig hebt.</span></li>
<li><span><b>Kies je dataverzamelingsmethode:</b> experiment (causale relaties), enquête (meningen of kenmerken van een groep), interview of focusgroep (diepgaand inzicht), observatie (gedrag in natuurlijke setting), archiefonderzoek (historische gegevens).</span></li>
<li><span><b>Plan je procedure.</b> <span class="kw">Operationaliseer</span> je variabelen: vertaal abstracte begrippen naar meetbare elementen. Bepaal je steekproefmethode en standaardiseer je werkwijze, zeker als meerdere onderzoekers meewerken.</span></li>
<li><span><b>Verzamel de data.</b> Volg je procedures nauwkeurig, documenteer alles, controleer ingevoerde data op fouten en bewaak betrouwbaarheid en validiteit.</span></li>
</ol>
<div class="note">Voorbeeld: werknemers beoordelen de leiderschapsvaardigheden van hun manager op een 5-puntsschaal (kwantitatief) en geven voorbeelden van positieve en negatieve ervaringen (kwalitatief). Zo krijg je een breed én diepgaand beeld.</div>`,
links: [
  { t: 'Dataverzameling', u: 'https://www.scribbr.nl/onderzoeksmethoden/dataverzameling/', d: 'Zoek: wat een datamanagementplan is en waarom je het nodig hebt.' }
],
ex: [
{ type: 'order', src: 'nieuw', q: 'Zet de vier stappen van het dataverzamelingsproces in de juiste volgorde.', items: ['Doel van het onderzoek bepalen', 'Dataverzamelingsmethode kiezen', 'Procedure plannen (operationaliseren, steekproef)', 'Data verzamelen en documenteren'] },
{ type: 'classify', src: 'U2 vraag 1', q: 'Juist of fout?', cols: ['Juist', 'Fout'], rows: [
  { t: 'Het doel van je onderzoek bepalen is de eerste stap in het dataverzamelingsproces.', a: 0 },
  { t: 'Kwalitatieve data worden uitgedrukt in getallen, grafieken, tabellen en diagrammen.', a: 1, fb: 'Dat zijn kwantitatieve data.' },
  { t: 'Een experiment is een dataverzamelingsmethode die vaak kwalitatief van aard is.', a: 1 },
  { t: 'Operationaliseren betekent dat je abstracte, conceptuele ideeën vertaalt naar meetbare variabelen.', a: 0 },
  { t: 'Bij het verzamelen van data is het niet nodig om een datamanagementplan op te stellen.', a: 1, fb: 'Een plan voor het bewaren en beschermen van data is wel nodig.' }
]},
{ type: 'match', src: 'nieuw', q: 'Welke methode past bij welk doel?', pairs: [
  ['Causale relaties toetsen', 'Experiment'],
  ['Meningen of kenmerken van een grote groep begrijpen', 'Enquête'],
  ['Diepgaand inzicht in ervaringen', 'Interview of focusgroep'],
  ['Gedrag in een natuurlijke setting bestuderen', 'Observatie'],
  ['Historische gegevens bestuderen', 'Archiefonderzoek']
]},
{ type: 'open', src: 'nieuw', q: 'Operationaliseer het begrip "stress bij leerlingen": hoe maak je het meetbaar? Noem minstens twee concrete indicatoren en hoe je ze meet.', ph: 'Indicator 1: … gemeten met …\nIndicator 2: … gemeten met …' }
]},
/* ---------- U3 ---------- */
{ id: 'U3', group: 'Data verzamelen en analyseren', title: 'Data analyseren', short: 'Data analyseren',
theory: `<ol class="steps">
<li><span><b>Formuleer hypothesen en maak je design.</b> H0: geen effect of relatie; H1: wel. Kies een beschrijvend, correlationeel of experimenteel design en operationaliseer je variabelen.</span></li>
<li><span><b>Verzamel data van een steekproef.</b> <b>Aselect</b>: iedereen heeft een gelijke kans om gekozen te worden; <b>select</b>: sommigen hebben een grotere kans. Bereken de nodige steekproefgrootte.</span></li>
<li><span><b>Vat samen met beschrijvende statistiek.</b> <span class="kw">Centrummaten</span>: gemiddelde, mediaan, modus. <span class="kw">Spreidingsmaten</span>: standaarddeviatie, bereik. Visualiseer in tabellen en grafieken en let op uitbijters.</span></li>
<li><span><b>Toets je hypothesen.</b> Met inferentiële statistiek vergelijk je de <span class="kw">p-waarde</span> met een vooraf gekozen <span class="kw">significantieniveau</span> (vaak 0,05). Rapporteer ook betrouwbaarheidsintervallen.</span></li>
<li><span><b>Interpreteer.</b> Statistisch significant betekent: waarschijnlijk niet door toeval. Het zegt niets over praktische relevantie: bereken daarvoor de <span class="kw">effectgrootte</span>. Let op <b>Type I-fouten</b> (ten onrechte een effect vinden) en <b>Type II-fouten</b> (een bestaand effect missen).</span></li>
</ol>
<div class="grid2">
<div class="mini"><b>Gemiddelde</b>Som van alle waarden gedeeld door het aantal.</div>
<div class="mini"><b>Mediaan</b>De middelste waarde als je alles van klein naar groot rangschikt.</div>
<div class="mini"><b>Modus</b>De waarde die het vaakst voorkomt.</div>
<div class="mini"><b>Bereik</b>Grootste waarde min kleinste waarde.</div>
</div>`,
links: [
  { t: 'Statistiek', u: 'https://www.scribbr.nl/category/statistiek/', d: 'Zoek: het verschil tussen beschrijvende en inferentiële statistiek, en wat een p-waarde is.' }
],
ex: [
{ type: 'order', src: 'nieuw', q: 'Zet de vijf stappen van data-analyse in de juiste volgorde.', items: ['Hypothesen formuleren en design maken', 'Data verzamelen van een steekproef', 'Data samenvatten met beschrijvende statistiek', 'Hypothesen toetsen met inferentiële statistiek', 'Resultaten interpreteren'] },
{ type: 'calc', src: 'nieuw', q: 'Negen leerlingen behaalden deze scores op 20. Bereken de centrummaten en het bereik. Rond het gemiddelde af op twee decimalen.', ctx: '<b>Scores:</b> 12 · 15 · 9 · 14 · 15 · 11 · 18 · 15 · 10', fields: [{ l: 'Gemiddelde', a: 13.22, tol: 0.06 }, { l: 'Mediaan', a: 14 }, { l: 'Modus', a: 15 }, { l: 'Bereik', a: 9 }], after: 'Uitleg: gerangschikt is dat 9, 10, 11, 12, <b>14</b>, 15, 15, 15, 18. Som = 119, dus gemiddelde = 119 / 9 ≈ 13,22. Mediaan = de 5de waarde = 14. Modus = 15 (drie keer). Bereik = 18 − 9 = 9.' },
{ type: 'gap', src: 'nieuw', q: 'Woordenschat: vul aan.', text: 'Het gemiddelde, de mediaan en de modus zijn {centrummaten}. De standaarddeviatie en het bereik zijn {spreidingsmaten}. Een waarde die sterk afwijkt van de rest, heet een {uitbijter}. Is de {p-waarde} kleiner dan het {significantieniveau}, dan is je resultaat statistisch significant. Hoe groot het effect in de praktijk is, toont de {effectgrootte}. Een effect vinden dat er in werkelijkheid niet is, is een {Type I-fout}; een bestaand effect missen is een {Type II-fout}.', extra: ['steekproef', 'hypothese'] },
{ type: 'classify', src: 'nieuw', q: 'Juist of fout?', cols: ['Juist', 'Fout'], rows: [
  { t: 'De nulhypothese stelt dat er geen effect of verband is.', a: 0 },
  { t: 'Bij een aselecte steekproef heeft iedereen uit de populatie een gelijke kans om gekozen te worden.', a: 0 },
  { t: 'De mediaan is de waarde die het vaakst voorkomt.', a: 1, fb: 'Dat is de modus.' },
  { t: 'Een statistisch significant resultaat is altijd ook praktisch belangrijk.', a: 1, fb: 'Kijk daarvoor naar de effectgrootte.' },
  { t: 'Uitbijters kunnen het gemiddelde sterk beïnvloeden.', a: 0 },
  { t: 'Beschrijvende statistiek gebruik je om hypothesen over de populatie te toetsen.', a: 1, fb: 'Daarvoor dient inferentiële statistiek.' },
  { t: 'Een grafiek helpt je om een eerste indruk van de verdeling van je data te krijgen.', a: 0 },
  { t: 'Een kleinere steekproef maakt je resultaten altijd betrouwbaarder.', a: 1 }
]}
]},
/* ---------- Exit ticket ---------- */
{ id: 'EXIT', code: '✓', title: 'Exit ticket Uitvoeren', short: 'Exit ticket', group: 'Afsluiten',
theory: '<p>Test of je de kern van de fase Uitvoeren begrijpt. Werk zelfstandig.</p>',
quiz: { pass: 8, qs: [
  { q: 'Je wilt weten hoe kleuters samen spelen op de speelplaats, zonder hen te storen. Welke methode kies je?', opts: ['Enquête', 'Niet-participerende observatie', 'Experiment', 'Literatuurstudie'], a: 1, sec: 'U1B' },
  { q: 'Wat is een likertschaal?', opts: ['Een schaal om je steekproef te berekenen', 'Een antwoordschaal van bv. helemaal oneens tot helemaal eens', 'Een observatieschema', 'Een grafiek met uitbijters'], a: 1, sec: 'U1C' },
  { q: 'Waarom gebruik je in een experiment een controlegroep?', opts: ['Om meer deelnemers te hebben', 'Om te kunnen vergelijken met een groep die de behandeling niet krijgt', 'Om de enquête te testen', 'Om de onderzoekers te controleren'], a: 1, sec: 'U1D' },
  { q: 'Wat is randomisatie?', opts: ['Deelnemers willekeurig verdelen over de condities', 'Willekeurige vragen stellen', 'Resultaten afronden', 'Een case kiezen'], a: 0, sec: 'U1D' },
  { q: 'Bij welk type interview stel je iedereen dezelfde vragen in dezelfde volgorde?', opts: ['Ongestructureerd', 'Semigestructureerd', 'Gestructureerd', 'Focusgroep'], a: 2, sec: 'U1E' },
  { q: 'Wat doe je bij een literatuurstudie niet?', opts: ['Bronnen kritisch beoordelen', 'Zoekwoorden opstellen', 'Alle gevonden bronnen één voor één opsommen zonder verbanden', 'Patronen en thema\'s zoeken'], a: 2, sec: 'U1A' },
  { q: 'Wat betekent operationaliseren?', opts: ['Een operatie plannen', 'Een abstract begrip meetbaar maken', 'Data invoeren in een computer', 'Een hypothese verwerpen'], a: 1, sec: 'U2' },
  { q: 'Scores: 4, 7, 7, 8, 9. Wat is de mediaan?', opts: ['7', '7,0 gemiddeld', '8', '5'], a: 0, sec: 'U3' },
  { q: 'Je p-waarde is 0,02 bij een significantieniveau van 0,05. Wat besluit je?', opts: ['Het resultaat is statistisch significant.', 'Het resultaat is niet significant.', 'Het effect is zeker groot.', 'Je hypothese is fout.'], a: 0, sec: 'U3' },
  { q: 'Wat zegt de effectgrootte?', opts: ['Of het resultaat door toeval komt', 'Hoe groot en praktisch relevant het effect is', 'Hoeveel deelnemers je had', 'Welke methode je gebruikte'], a: 1, sec: 'U3' }
]}},
/* ---------- Zelfevaluatie ---------- */
{ id: 'ZELF', code: '★', title: 'Zelfevaluatie Uitvoeren', short: 'Zelfevaluatie', group: 'Afsluiten',
theory: `<ul><li><b>Reflecteer:</b> neem even de tijd om na te denken over je ervaringen tijdens deze fase voor je de rubric invult.</li><li><b>Wees eerlijk:</b> geef jezelf een eerlijke beoordeling op basis van de beschrijvingen.</li><li><b>Plan verbeteringen:</b> gebruik je evaluatie om te bepalen waar je je leerproces kunt verbeteren.</li></ul>`,
exTitle: 'Zelfevaluatie',
ex: [
{ type: 'rubric', src: 'Zelfevaluatie vraag 1', q: 'Vul de rubric in.', cols: ['Uitstekend', 'Goed', 'Voldoende', 'Onvoldoende'], rows: ZE_ROWS },
{ type: 'open', src: 'Zelfevaluatie vraag 2', q: 'Verwoord je verbeterpunten in een korte tekst van 100 tot 120 woorden.', min: 100, max: 120, guide: ['Welke methode begrijp je nu goed, welke nog niet?', 'Wat ga je concreet anders doen bij het verzamelen en analyseren van je eigen data?'] }
]}
]};
