window.APP = {
id: 'O', name: 'Oriënteren', pdfColor: [14, 124, 134],
title: 'Oriënteren: van nieuwsgierigheid naar onderzoeksvraag',
intro: 'Elk goed onderzoek begint met oriënteren. Je ontdekt wat wetenschappelijk onderzoek is, waarom integriteit onmisbaar is, hoe je een sterke onderzoeksvraag formuleert en hoe je een toetsbare hypothese opstelt.',
goals: [
  'Je herkent kwalitatief, kwantitatief en mixed-methods onderzoek en je kent de belangrijkste soorten onderzoek.',
  'Je past de vijf principes van wetenschappelijke integriteit toe op concrete situaties.',
  'Je benoemt het type van een onderzoeksvraag en je beoordeelt of een vraag aan de criteria voldoet.',
  'Je formuleert een hypothese en duidt de onafhankelijke en afhankelijke variabele aan.'
],
sections: [
/* ---------------- O1 ---------------- */
{ id: 'O1', title: 'Wat is wetenschappelijk onderzoek?', short: 'Wat is onderzoek?',
theory: `<p>Wetenschappelijk onderzoek heeft als doel vragen op een <span class="kw">doelgerichte</span> en <span class="kw">systematische</span> manier te beantwoorden en problemen op te lossen door gegevens te verzamelen, te analyseren en te interpreteren. Zo begrijpen we de wereld om ons heen beter.</p>
<h3>Drie benaderingen</h3>
<div class="grid2">
<div class="mini"><b>Kwalitatief</b>Je verzamelt niet-numerieke gegevens (woorden, betekenissen) via interviews, observaties of focusgroepen om te begrijpen <i>hoe</i> en <i>waarom</i> dingen gebeuren.</div>
<div class="mini"><b>Kwantitatief</b>Je verzamelt numerieke gegevens die je met statistiek analyseert, bijvoorbeeld via enquêtes of gecontroleerde experimenten.</div>
<div class="mini"><b>Mixed methods</b>Een combinatie van kwalitatieve en kwantitatieve benaderingen voor een vollediger beeld van je onderwerp.</div>
</div>
<h3>Soorten onderzoek</h3>
<div class="grid2">
<div class="mini"><b>Fundamenteel ↔ toegepast</b>Fundamenteel onderzoek vergroot kennis en theorie. Toegepast onderzoek zoekt een oplossing voor een praktisch probleem.</div>
<div class="mini"><b>Verkennend ↔ verklarend</b>Verkennend onderzoek verkent een weinig onderzocht onderwerp. Verklarend onderzoek zoekt oorzaken en verbanden.</div>
<div class="mini"><b>Inductief ↔ deductief</b>Inductief: van observaties naar een nieuwe theorie. Deductief: je vertrekt vanuit een theorie en toetst een hypothese.</div>
<div class="mini"><b>Primaire ↔ secundaire data</b>Primaire data verzamel je zelf. Secundaire data werden al door anderen verzameld (rapporten, statistieken, literatuur).</div>
</div>
<p>Welke methode je kiest, hangt af van je <span class="kw">onderzoeksdoel</span>, het type data, de steekproef, de tijd en de setting. Beschrijf je methode altijd transparant en gedetailleerd: zo bewaak je de <span class="kw">validiteit</span> (geldigheid: meet je wat je wilt meten?) en de <span class="kw">betrouwbaarheid</span> (krijg je bij herhaling dezelfde resultaten?).</p>`,
links: [
  { t: 'Kwalitatief vs. kwantitatief onderzoek', u: 'https://www.scribbr.nl/onderzoeksmethoden/kwalitatief-vs-kwantitatief-onderzoek/', d: 'Zoek: drie kenmerken van elk type en een voorbeeld van een onderzoeksvraag.' },
  { t: 'Overzicht onderzoeksmethoden', u: 'https://www.scribbr.nl/category/onderzoeksmethoden/', d: 'Zoek: welke factoren je keuze voor een methode bepalen.' },
  { t: 'Onderzoeksvaardigheden (Van In, voorbeeldhoofdstuk)', u: 'https://issuu.com/uitgeverijvanin/docs/602832_onderzoeksvaardigheden_2023_voorbeeldhoofds?fr=sNjBjMzUwMDI3MTA', d: 'Zoek: de stappen van de onderzoekscyclus en hoe ze samenhangen.' }
],
ex: [
{ type: 'classify', src: 'O1 vraag 1', q: 'Lees de onderzoeksbeschrijvingen. Gaat het om kwalitatief of kwantitatief onderzoek?', cols: ['Kwalitatief', 'Kwantitatief'], rows: [
  { t: 'Een enquête wordt afgenomen bij 200 mensen om hun tevredenheid over de lokale gezondheidszorg te meten op een schaal van 1 tot 5.', a: 1, fb: 'Cijfers op een schaal bij een grote groep: numerieke data.' },
  { t: 'Een onderzoeker voert diepte-interviews met 20 patiënten om hun persoonlijke ervaringen en gevoelens over de lokale gezondheidszorg te begrijpen.', a: 0, fb: 'Ervaringen en gevoelens in woorden: niet-numerieke data.' },
  { t: 'Twee groepen studenten gebruiken verschillende leermethoden; hun resultaten worden gemeten aan de hand van testcijfers.', a: 1, fb: 'Een experiment met testcijfers levert numerieke data op.' },
  { t: 'Een focusgroep wordt georganiseerd om meningen te verzamelen over een nieuw politiek beleid.', a: 0, fb: 'Meningen in een groepsgesprek zijn woorden en betekenissen.' },
  { t: 'Onderzoeksvraag: Hoe tevreden zijn studenten met de schoolmaaltijden op een schaal van 1 tot 10? Methode: enquête met gesloten vragen bij 300 studenten.', a: 1, fb: 'Gesloten vragen met een schaal bij veel respondenten.' },
  { t: 'Onderzoeksvraag: Wat vinden studenten van de schoolmaaltijden en welke suggesties hebben ze? Methode: diepte-interviews met 15 studenten.', a: 0, fb: 'Open vragen naar meningen en suggesties.' }
]},
{ type: 'classify', src: 'O1 vraag 2', q: 'Duid per onderzoeksvraag in elke groep één soort aan: fundamenteel of toegepast, verkennend of verklarend, inductief of deductief.', cols: ['Fundamenteel', 'Toegepast', 'Verkennend', 'Verklarend', 'Inductief', 'Deductief'], groups: [[0, 1], [2, 3], [4, 5]], rows: [
  { t: 'Hoe kunnen we de efficiëntie van zonnepanelen verbeteren?', a: [[1], [2, 3], [4, 5]], fb: 'Het doel is een praktische verbetering: toegepast. De andere keuzes hangen af van de aanpak; beide zijn verdedigbaar.' },
  { t: 'Wat zijn de ervaringen van patiënten met chronische pijn in hun dagelijks leven?', a: [[0], [2], [4]], fb: 'Je verkent ervaringen zonder vooraf een theorie te toetsen: fundamenteel, verkennend, inductief.' },
  { t: 'Hoe beïnvloedt slaaptekort de prestaties van studenten tijdens examens?', a: [[0], [3], [5]], fb: 'Je zoekt een oorzaak-gevolgrelatie en toetst een verwachting: verklarend en deductief.' },
  { t: 'Welke factoren dragen bij aan de klanttevredenheid bij online winkels?', a: [[1], [3], [5]], fb: 'Bruikbaar voor de praktijk (toegepast), op zoek naar verklarende factoren die je toetst (deductief).' }
]},
{ type: 'classify', src: 'O1 vraag 3', multi: true, q: 'Welke soort data levert elke onderzoeksmethode meestal op? Duid alle passende soorten aan.', cols: ['Primair', 'Secundair', 'Kwantitatief', 'Kwalitatief'], rows: [
  { t: 'Experiment', a: [0, 2], fb: 'Je verzamelt zelf meetbare resultaten.' },
  { t: 'Enquête', a: [0, 2], opt: [3], fb: 'Zelf verzameld, meestal cijfers (open vragen kunnen ook kwalitatieve data opleveren).' },
  { t: 'Interview of focusgroep', a: [0, 3], fb: 'Zelf verzameld, woorden en betekenissen.' },
  { t: 'Observatie', a: [0, 2, 3], fb: 'Je kunt gedrag tellen (kwantitatief) én beschrijven (kwalitatief).' },
  { t: 'Literatuurstudie', a: [1, 3], opt: [2], fb: 'Je gebruikt bestaande bronnen: secundaire data.' },
  { t: 'Case study', a: [0, 3], opt: [1, 2], fb: 'Een diepgaande studie van één geval, vooral kwalitatief, vaak aangevuld met andere bronnen.' }
]},
{ type: 'match', src: 'O1 vraag 4', q: 'Kies bij elke onderzoeksvraag de meest geschikte onderzoeksmethode.', pairs: [
  ['Wat zijn de effecten van fysieke activiteit op mentale gezondheid?', 'Experiment (om causale relaties vast te stellen)', 'Bij "effecten van" zoek je een oorzaak-gevolgrelatie.'],
  ['Hoe ervaren werknemers de overstap naar thuiswerken?', 'Interview of focusgroep (diepgaande inzichten in ervaringen)', 'Ervaringen vraag je diepgaand uit.'],
  ['Wat is de relatie tussen studietijd en academische prestaties?', 'Enquête (om correlaties tussen variabelen te analyseren)', 'Een relatie of samenhang meet je bij een grote groep.']
]},
{ type: 'match', src: 'O1 vraag 5', q: 'Kies bij elke onderzoeksvraag de meest geschikte onderzoeksmethode.', pairs: [
  ['Wat zijn de belangrijkste factoren die bijdragen aan de klanttevredenheid in supermarkten?', 'Enquête (primair, kwantitatief)'],
  ['Hoe verschillen de studiemethoden van studenten aan de universiteit tussen verschillende vakgebieden?', 'Interview of focusgroep (primair, kwalitatief)'],
  ['Wat zijn de effecten van een nieuw voedingsprogramma op het gewicht van middelbare scholieren?', 'Experiment (primair, kwantitatief)']
]},
{ type: 'match', src: 'O1 vraag 6', q: 'Kies bij elke onderzoeksvraag de meest geschikte onderzoeksmethode.', pairs: [
  ['Wat zijn de oorzaken van verkeersopstoppingen in grote steden?', 'Observatie (primair, kwantitatief en kwalitatief)'],
  ['Hoe beïnvloedt thuiswerken het welzijn van werknemers?', 'Enquête (primair, kwantitatief)'],
  ['Hoe effectief is een nieuwe marketingstrategie in het verhogen van de verkoop van een product?', 'Experiment (primair, kwantitatief)'],
  ['Wat zijn de ervaringen van vluchtelingen met integratie in hun nieuwe land?', 'Interview of focusgroep (primair, kwalitatief)']
]},
{ type: 'gap', src: 'nieuw', q: 'Woordenschat: vul de juiste begrippen in.', text: 'Bij {kwantitatief} onderzoek verzamel je cijfers die je statistisch analyseert. Bij {kwalitatief} onderzoek verzamel je woorden en betekenissen. Combineer je beide, dan spreek je van {mixed methods}. Gegevens die je zelf verzamelt, noem je {primaire} data; bestaande rapporten en statistieken zijn {secundaire} data. Vertrek je van een theorie die je toetst, dan werk je {deductief}; bouw je vanuit observaties een nieuwe theorie op, dan werk je {inductief}. Meet je echt wat je wilt meten, dan is je onderzoek {valide}. Krijg je bij herhaling dezelfde resultaten, dan is het {betrouwbaar}.', extra: ['toegepast', 'verkennend'] }
]},
/* ---------------- O2 ---------------- */
{ id: 'O2', title: 'Het doel van onderzoek en wetenschappelijke integriteit', short: 'Doel en integriteit',
theory: `<p>Voor je begint, moet je weten wat je wilt bereiken. Wat hoop je te ontdekken of te bewijzen? Je <span class="kw">buikgevoel</span> volgen is niet voldoende: je voert onderzoek uit om onderbouwde antwoorden te vinden. Waar je later ook werkt, overal zijn vragen en problemen die je het best met een <span class="kw">systematische aanpak</span> beantwoordt.</p>
<div class="note"><b>Wil je weten…</b> waarom jongeren zich soms impulsief gedragen? Waarom TikTok zo populair is? Of plyometrische training de sprongkracht bij volleyballers vergroot? Of Instagram een effect heeft op het zelfbeeld van jongeren? Dan begint het bij een helder onderzoeksdoel.</div>
<h3>Vijf principes van wetenschappelijke integriteit</h3>
<div class="grid2">
<div class="mini"><b>Eerlijkheid</b>Je rapporteert alle resultaten, ook die je hypothese tegenspreken. Je verzint of verandert geen data.</div>
<div class="mini"><b>Zorgvuldigheid</b>Je werkt nauwkeurig en beschrijft methoden en instrumenten zo dat anderen je onderzoek kunnen herhalen.</div>
<div class="mini"><b>Transparantie</b>Je maakt duidelijk hoe je tot je conclusies kwam en stelt (ruwe) data ter beschikking.</div>
<div class="mini"><b>Onafhankelijkheid</b>Je laat je niet beïnvloeden door financiers of andere belangen.</div>
<div class="mini"><b>Verantwoordelijkheid</b>Je zorgt voor deelnemers: geïnformeerde toestemming, privacy en respect.</div>
</div>`,
links: [
  { t: 'Wetenschappelijke integriteit', u: 'https://www.scribbr.nl/onderzoeksmethoden/wetenschappelijke-integriteit/', d: 'Zoek: een voorbeeld van een schending bij elk van de vijf principes.' },
  { t: 'Video: waarom doen we onderzoek?', u: 'https://www.youtube.com/watch?v=jAqzBubzY_k', d: 'Let op: welke vraag wordt onderzocht en waarom volstaat buikgevoel niet?' }
],
ex: [
{ type: 'match', src: 'nieuw', q: 'Woordenschat: koppel elk principe aan de juiste omschrijving.', pairs: [
  ['Eerlijkheid', 'Alle resultaten rapporteren, ook de onwelgevallige'],
  ['Zorgvuldigheid', 'Nauwkeurig werken en je methode precies beschrijven'],
  ['Transparantie', 'Openheid over data en over hoe je tot conclusies kwam'],
  ['Onafhankelijkheid', 'Geen invloed van financiers of andere belangen'],
  ['Verantwoordelijkheid', 'Zorg voor deelnemers, toestemming en privacy']
]},
{ type: 'classify', src: 'O2 vraag 1', stack: true, q: 'Welk principe van wetenschappelijke integriteit wordt in elk voorbeeld nageleefd?', cols: ['Eerlijkheid', 'Zorgvuldigheid', 'Transparantie', 'Onafhankelijkheid', 'Verantwoordelijkheid'], rows: [
  { t: 'Een student voert een experiment uit en rapporteert alle resultaten, ook die welke de hypothese tegenspreken.', a: 0 },
  { t: 'Een onderzoeker vermeldt in het methodedeel alle details over de gebruikte technieken en materialen, inclusief eventuele beperkingen.', a: [1, 2], fb: 'Een volledige, nauwkeurige methodebeschrijving toont zorgvuldigheid (en transparantie).' },
  { t: 'Een onderzoeker maakt zijn ruwe data openbaar toegankelijk voor andere wetenschappers.', a: 2 },
  { t: 'Een student die gefinancierd wordt door een farmaceutisch bedrijf houdt zijn methode en analyse onafhankelijk van de wensen van de financier.', a: 3 },
  { t: 'Een onderzoeker vraagt geïnformeerde toestemming aan alle deelnemers en informeert hen volledig over doel en methoden.', a: 4 }
]},
{ type: 'classify', src: 'O2 vraag 2', stack: true, q: 'Welk principe wordt in elk scenario geschonden?', cols: ['Eerlijkheid', 'Zorgvuldigheid', 'Transparantie', 'Onafhankelijkheid', 'Verantwoordelijkheid'], rows: [
  { t: 'Een onderzoeker sluit enkele gegevens uit omdat ze niet passen bij de hypothese.', a: 0 },
  { t: 'Een student schrijft zijn eindwerk zonder de exacte methoden en procedures te beschrijven.', a: [1, 2], fb: 'Zonder methodebeschrijving kan niemand je onderzoek controleren of herhalen.' },
  { t: 'Een onderzoeksgroep publiceert resultaten zonder de ruwe data beschikbaar te stellen.', a: 2 },
  { t: 'Een onderzoeker neemt beslissingen die de wensen van de financierende organisatie ten goede komen.', a: 3 },
  { t: 'Een student voert een studie uit zonder de deelnemers te informeren over de aard van het onderzoek.', a: 4 }
]},
{ type: 'classify', src: 'O2 vraag 3 tot 8', stack: true, q: 'Lees de reflecties van studenten. Heeft de student ethisch gehandeld?', cols: ['Ethisch', 'Onethisch'], rows: [
  { t: '"Ik heb alle meetinstrumenten en procedures gedetailleerd beschreven in mijn methodesectie, zodat anderen mijn studie kunnen repliceren en controleren."', a: 0 },
  { t: '"Ik heb enkele enquêtevragen aangepast nadat ik negatieve antwoorden zag, zodat de resultaten positiever leken. Eerlijkheid was hier niet relevant."', a: 1, fb: 'Data manipuleren om je hypothese te bevestigen schendt de eerlijkheid.' },
  { t: '"Ik heb sommige gegevens niet gerapporteerd omdat ze mijn hypothese niet ondersteunden. Zo werden mijn conclusies sterker."', a: 1, fb: 'Tegenstrijdige data weglaten is oneerlijk.' },
  { t: '"Ik heb geen toestemming gevraagd aan de deelnemers. Dat bespaarde tijd en het onderzoek bleef toch intern."', a: 1, fb: 'Geïnformeerde toestemming is altijd nodig: verantwoordelijkheid.' },
  { t: '"Ik heb alle ruwe data als bijlage toegevoegd, zodat anderen mijn resultaten kunnen controleren en repliceren."', a: 0 },
  { t: '"Mijn financier had geen invloed op de analyse en rapportage. Ik liet de data voor zichzelf spreken, ongeacht de uitkomst."', a: 0 }
]},
{ type: 'open', src: 'nieuw', q: 'Jouw onderzoeksdoel: wat wil jij te weten komen? Formuleer in 2 tot 4 zinnen een onderwerp dat je boeit en wat je hoopt te ontdekken of te bewijzen.', ph: 'Ik wil te weten komen…' }
]},
/* ---------------- O3 ---------------- */
{ id: 'O3', title: 'De onderzoeksvraag', short: 'Onderzoeksvraag',
theory: `<p>Een goede onderzoeksvraag is <span class="kw">specifiek</span>, <span class="kw">meetbaar</span>, <span class="kw">haalbaar</span>, <span class="kw">relevant</span> en <span class="kw">tijdgebonden</span>. Zo formuleer je er een:</p>
<ol class="steps"><li><span>Kies een algemeen thema dat je interesseert.</span></li><li><span>Verfijn dat thema tot een specifieke vraag.</span></li><li><span>Zorg dat je vraag duidelijk en direct is.</span></li></ol>
<h3>Checklist: voldoet je vraag?</h3>
<p>Je vraag is <b>onderzoekbaar</b>, <b>haalbaar</b>, <b>relevant</b>, <b>specifiek</b>, <b>origineel</b>, voldoende <b>complex</b> (geen ja/nee of opzoekvraag) en <b>gefocust op één probleem</b>.</p>
<h3>Acht types onderzoeksvragen</h3>
<div class="grid2">
<div class="mini"><b>Beschrijvend</b>Hoe ziet iets eruit? Wat zijn de kenmerken?</div>
<div class="mini"><b>Vergelijkend</b>Wat zijn de overeenkomsten en verschillen?</div>
<div class="mini"><b>Definiërend</b>Wat is iets precies? Onder welke categorie valt het?</div>
<div class="mini"><b>Evaluerend</b>Wat is de waarde of effectiviteit van iets?</div>
<div class="mini"><b>Verklarend</b>Waarom gebeurt iets? Welke factoren of oorzaken?</div>
<div class="mini"><b>Voorspellend</b>Hoe zal iets zich in de toekomst ontwikkelen?</div>
<div class="mini"><b>Ontwerpend</b>Hoe kan iets verbeterd of ontworpen worden?</div>
<div class="mini"><b>Toetsend</b>Klopt een verwachting (hypothese)? Ja of nee, op basis van data.</div>
</div>`,
links: [
  { t: 'Types onderzoeksvragen', u: 'https://www.scribbr.nl/starten-met-je-scriptie/type-onderzoeksvragen/', d: 'Zoek: bij elk type een voorbeeldvraag die je zelf interessant vindt.' },
  { t: 'Video: zo formuleer je een onderzoeksvraag', u: 'https://www.youtube.com/watch?v=nfq6K9MWY3A', d: 'Noteer: welke fouten maak je vaak bij een eerste versie van je vraag?' }
],
ex: [
{ type: 'classify', src: 'O3 vraag 1', stack: true, q: 'Categoriseer elke onderzoeksvraag.', cols: ['Beschrijvend', 'Vergelijkend', 'Definiërend', 'Evaluerend', 'Verklarend', 'Voorspellend', 'Ontwerpend', 'Toetsend'], rows: [
  { t: 'Welke factoren dragen bij aan werkstress onder leraren?', a: [4, 0], fb: 'Je zoekt oorzaken: verklarend.' },
  { t: 'Wat zijn de overeenkomsten en verschillen tussen de gezondheidszorgsystemen van Nederland en België?', a: 1 },
  { t: 'Hoe kan de gemeente Amsterdam het aantal verkeersongelukken verminderen?', a: 6, fb: 'Je zoekt een oplossing of maatregel: ontwerpend.' },
  { t: 'Welke invloed heeft vrijwilligerswerk op de persoonlijke ontwikkeling van jongeren?', a: [4, 3] },
  { t: 'Hoe beïnvloedt dagelijkse fysieke activiteit de mentale gezondheid van adolescenten?', a: [4, 7] },
  { t: 'Hoe zullen de huizenprijzen zich ontwikkelen in de komende vijf jaar?', a: 5 },
  { t: 'In hoeverre verschilt de populariteit van teamsporten tussen mannen en vrouwen in België?', a: 1 },
  { t: 'Hoe kan kunstmatige intelligentie worden ingezet om wetenschappelijk onderzoek efficiënter te maken?', a: 6 },
  { t: 'Is de nieuwe behandelmethode effectiever dan de bestaande methoden voor het behandelen van depressie?', a: [7, 3], fb: 'Een ja/nee-verwachting die je met data toetst: toetsend (of evaluerend).' },
  { t: 'Hoe kan een trainingsprogramma voor beginnende hardlopers worden ontworpen om blessures te voorkomen?', a: 6 }
]},
{ type: 'classify', src: 'O3 vraag 2 en 3', q: 'Voldoet de vraag aan de criteria voor een goede onderzoeksvraag?', cols: ['Ja', 'Nee'], rows: [
  { t: '"Hoe kunnen scholen de mentale gezondheid van studenten verbeteren?"', a: 1, fb: 'Te breed: welke scholen, welke studenten, welk aspect van mentale gezondheid?' },
  { t: '"Waarom zijn mensen tegenwoordig zo gestrest?"', a: 1, fb: 'Te vaag en niet afgebakend: welke mensen, welke vorm van stress, welke periode?' }
]},
{ type: 'mc', src: 'O3 vraag 4', q: 'Slecht geformuleerd: "Waarom zijn mensen tegenwoordig gestrest?" Welke herformulering voldoet aan de vereisten?', opts: ['Wat zijn de voordelen van het verminderen van stress?', 'Hoeveel mensen ervaren stress op hun werk?', 'Wat zijn de oorzaken van verhoogde stressniveaus onder werknemers in stedelijke gebieden?', 'Hoe kunnen we stress bij mensen verminderen?'], a: 2, fb: 'Zoek de vraag die specifiek is (doelgroep, context) en verband houdt met de oorspronkelijke vraag.' },
{ type: 'mc', src: 'O3 vraag 5', q: 'Slecht geformuleerd: "Wat gebeurt er met het klimaat?" Welke herformulering voldoet aan de vereisten?', opts: ['Hoeveel mensen zijn zich bewust van klimaatverandering?', 'Wat zijn de gevolgen van klimaatverandering voor de landbouw?', 'Hoe kunnen we klimaatverandering stoppen?', 'Wat zijn de kenmerken van klimaatverandering in Europa in de afgelopen tien jaar?'], a: 3, fb: 'Let op afbakening in plaats én tijd.' },
{ type: 'mc', src: 'O3 vraag 6', q: 'Slecht geformuleerd: "Is technologie goed voor kinderen?" Welke herformulering voldoet aan de vereisten?', opts: ['Hoeveel kinderen gebruiken technologie dagelijks?', 'Wat zijn de oorzaken van technologieverslaving bij kinderen?', 'Wat zijn de positieve en negatieve effecten van technologie op de ontwikkeling van kinderen?', 'Hoe kunnen ouders technologiegebruik bij kinderen beperken?'], a: 2, fb: 'De goede herformulering behoudt de kern (goed of slecht?) maar maakt ze onderzoekbaar.' },
{ type: 'mc', src: 'O3 vraag 7', q: 'Slecht geformuleerd: "Waarom is sport belangrijk?" Welke herformulering voldoet aan de vereisten?', opts: ['In welke mate draagt regelmatige lichaamsbeweging bij aan de vermindering van obesitas bij volwassenen?', 'Hoe kunnen we meer mensen aanmoedigen om te sporten?', 'Wat zijn de oorzaken van het belang van sport?', 'Hoeveel mensen doen aan sport?'], a: 0, fb: 'Welke vraag is meetbaar, afgebakend en complex genoeg?' },
{ type: 'mc', src: 'O3 vraag 8', q: 'Slecht geformuleerd: "Hoe kunnen we beter onderwijs geven?" Welke herformulering voldoet aan de vereisten?', opts: ['Hoe kunnen scholen hun lesmethoden verbeteren om de leerprestaties van leerlingen te verhogen?', 'Wat zijn de oorzaken van slecht onderwijs?', 'Wat zijn de voordelen van goed onderwijs?', 'Hoeveel leerlingen vinden hun onderwijs goed?'], a: 0, fb: 'Zoek de vraag met een concreet doel (leerprestaties) en een concrete actor (scholen).' },
{ type: 'open', src: 'nieuw · vraagbouwer', q: 'Vraagbouwer: schrijf je eigen onderzoeksvraag (thema → specifieke vraag) en vink af aan welke criteria ze voldoet.', ph: 'Thema: …\nMijn onderzoeksvraag: …', checks: ['Onderzoekbaar: ik kan er gegevens over verzamelen', 'Haalbaar binnen de tijd en middelen die ik heb', 'Relevant: het antwoord is nuttig of interessant', 'Specifiek: doelgroep, plaats en/of periode zijn afgebakend', 'Origineel: het antwoord is niet gewoon op te zoeken', 'Complex: geen ja/nee-vraag', 'Gefocust op één probleem', 'Ik weet welk type onderzoeksvraag het is'] }
]},
/* ---------------- O4 ---------------- */
{ id: 'O4', title: 'De hypothese', short: 'Hypothese',
theory: `<p>Een <span class="kw">hypothese</span> is jouw voorspelling van het antwoord op je onderzoeksvraag. Ze helpt je je onderzoek te richten. Je baseert ze op eerdere onderzoeken en je literatuurstudie.</p>
<div class="note">Voorbeeld: <b>"Als</b> studenten meer tijd besteden aan sociale media, <b>dan</b> hebben ze lagere academische prestaties."</div>
<div class="grid2">
<div class="mini"><b>Onafhankelijke variabele</b>De oorzaak: wat jij verandert of vergelijkt (hier: tijd op sociale media).</div>
<div class="mini"><b>Afhankelijke variabele</b>Het gevolg: wat je meet (hier: academische prestaties).</div>
<div class="mini"><b>Nulhypothese (H0)</b>Er is géén effect of verband.</div>
<div class="mini"><b>Alternatieve hypothese (H1)</b>Er is wél een effect of verband.</div>
</div>
<p>Je toetst je hypothese met de verzamelde gegevens, vaak via statistische analyse. Controleer met een <span class="kw">checklist</span> of alle onderdelen van je onderzoek aan bod kwamen: is je hoofdvraag goed geformuleerd, pas je relevante theorieën juist toe, heb je de hypothesen correct getoetst? Zo bewaak je de betrouwbaarheid en validiteit.</p>`,
links: [
  { t: 'Hypothesen opstellen', u: 'https://www.scribbr.nl/onderzoeksmethoden/hypothesen/', d: 'Zoek: de stappen om een hypothese te formuleren en het verschil tussen H0 en H1.' },
  { t: 'Video: van vraagstelling naar theorie', u: 'https://www.youtube.com/watch?v=j3DktzDIRFI', d: 'Noteer: hoe helpt theorie je om een hypothese op te stellen?' },
  { t: 'Video: hypothesen', u: 'https://www.youtube.com/watch?v=jTs3KnMtdVA', d: 'Noteer: twee tips voor een goede, toetsbare hypothese.' }
],
ex: [
{ type: 'order', src: 'O4 vraag 1', q: 'Rangschik de stappen in de juiste volgorde.', items: [
  'Je verricht oriënterend onderzoek: je zoekt naar studies over de relatie tussen dieet en energieniveau.',
  'Je stelt de onderzoeksvraag op: Heeft het volgen van een vegetarisch dieet invloed op het energieniveau van volwassenen?',
  'Je denkt na over de verwachte uitkomst: volwassenen met een vegetarisch dieet hebben een hoger energieniveau.',
  'Je formuleert je hypothese: "Het volgen van een vegetarisch dieet leidt tot een hoger energieniveau bij volwassenen."'
]},
{ type: 'classify', src: 'O4 vraag 2', q: 'Is de vermelde variabele de onafhankelijke of de afhankelijke variabele?', cols: ['Onafhankelijk', 'Afhankelijk'], rows: [
  { t: 'Als studenten dagelijks minimaal acht uur slapen, dan verbeteren hun academische prestaties. <b>Variabele: dagelijks minimaal acht uur slapen.</b>', a: 0 },
  { t: 'Als studenten dagelijks minimaal acht uur slapen, dan verbeteren hun academische prestaties. <b>Variabele: academische prestaties.</b>', a: 1 },
  { t: 'Het regelmatig drinken van water vermindert het risico op nierstenen. <b>Variabele: risico op nierstenen.</b>', a: 1 },
  { t: 'Het regelmatig drinken van water vermindert het risico op nierstenen. <b>Variabele: regelmatig drinken van water.</b>', a: 0 },
  { t: 'Als werknemers flexibele werktijden hebben, dan ervaren ze minder stress. <b>Variabele: flexibele werktijden.</b>', a: 0 },
  { t: 'Als werknemers flexibele werktijden hebben, dan ervaren ze minder stress. <b>Variabele: stressniveau.</b>', a: 1 },
  { t: 'Dagelijks mediteren verlaagt het risico op angststoornissen. <b>Variabele: dagelijks mediteren.</b>', a: 0 },
  { t: 'Dagelijks mediteren verlaagt het risico op angststoornissen. <b>Variabele: risico op angststoornissen.</b>', a: 1 },
  { t: 'Als kinderen dagelijks buitenspelen, dan verbetert hun fysieke gezondheid. <b>Variabele: fysieke gezondheid.</b>', a: 1 },
  { t: 'Als kinderen dagelijks buitenspelen, dan verbetert hun fysieke gezondheid. <b>Variabele: dagelijks buitenspelen.</b>', a: 0 }
]},
{ type: 'gap', src: 'nieuw', q: 'Woordenschat: vul de juiste begrippen in.', text: 'Een {hypothese} is een voorspelling van het antwoord op je onderzoeksvraag. Je formuleert ze vaak met "als … dan …". De oorzaak die je verandert, is de {onafhankelijke} variabele; het gevolg dat je meet, is de {afhankelijke} variabele. De {nulhypothese} stelt dat er geen effect is, de {alternatieve hypothese} stelt dat er wel een effect is. Je baseert je verwachting op eerder onderzoek en een {literatuurstudie}.', extra: ['onderzoeksvraag', 'steekproef'] },
{ type: 'open', src: 'nieuw', q: 'Formuleer een hypothese bij jouw eigen onderzoeksvraag uit O3. Noteer daaronder de onafhankelijke en de afhankelijke variabele.', ph: 'Hypothese: Als …, dan …\nOnafhankelijke variabele: …\nAfhankelijke variabele: …' }
]},
/* ---------------- Exit ticket ---------------- */
{ id: 'EXIT', code: '✓', title: 'Exit ticket Oriënteren', short: 'Exit ticket', group: 'Afsluiten',
theory: '<p>Test of je de kern van de fase Oriënteren begrijpt. Werk zelfstandig en zonder de theorie open te houden.</p>',
quiz: { pass: 8, qs: [
  { q: 'Een onderzoeker houdt diepte-interviews met 12 leerkrachten over hun ervaringen met afstandsonderwijs. Welk type onderzoek is dit?', opts: ['Kwantitatief', 'Kwalitatief', 'Secundair', 'Deductief'], a: 1, sec: 'O1' },
  { q: 'Je analyseert bestaande cijfers van Statbel over jeugdwerkloosheid. Dat zijn…', opts: ['primaire data', 'secundaire data', 'kwalitatieve data', 'experimentele data'], a: 1, sec: 'O1' },
  { q: 'Wat is het verschil tussen validiteit en betrouwbaarheid?', opts: ['Validiteit: je meet wat je wilt meten; betrouwbaarheid: bij herhaling krijg je dezelfde resultaten.', 'Validiteit: je resultaten zijn significant; betrouwbaarheid: je bronnen zijn recent.', 'Ze betekenen hetzelfde.', 'Validiteit gaat over je steekproef, betrouwbaarheid over je hypothese.'], a: 0, sec: 'O1' },
  { q: 'Een onderzoeker laat lastige resultaten weg uit haar verslag. Welk principe schendt ze?', opts: ['Onafhankelijkheid', 'Verantwoordelijkheid', 'Eerlijkheid', 'Transparantie'], a: 2, sec: 'O2' },
  { q: 'Je vraagt deelnemers vooraf schriftelijk toestemming en legt het doel van je onderzoek uit. Welk principe pas je toe?', opts: ['Verantwoordelijkheid', 'Zorgvuldigheid', 'Onafhankelijkheid', 'Eerlijkheid'], a: 0, sec: 'O2' },
  { q: '"Hoe zal het aantal elektrische wagens in Vlaanderen evolueren tot 2030?" Welk type onderzoeksvraag is dit?', opts: ['Beschrijvend', 'Verklarend', 'Voorspellend', 'Ontwerpend'], a: 2, sec: 'O3' },
  { q: 'Welke onderzoeksvraag is het best geformuleerd?', opts: ['Is gamen slecht?', 'Hoeveel uur gamen jongeren?', 'Wat is het verband tussen dagelijkse gametijd en slaapduur bij leerlingen van de derde graad in Vlaanderen?', 'Hoe kunnen we gamen stoppen?'], a: 2, sec: 'O3' },
  { q: 'Waarom is "Wat is de hoofdstad van Frankrijk?" geen goede onderzoeksvraag?', opts: ['Ze is te complex.', 'Ze is niet origineel en het antwoord is gewoon op te zoeken.', 'Ze is niet relevant voor Frankrijk.', 'Ze bevat geen variabelen.'], a: 1, sec: 'O3' },
  { q: '"Als leerlingen muziek luisteren tijdens het studeren, dan halen ze lagere toetsscores." Wat is de afhankelijke variabele?', opts: ['Muziek luisteren tijdens het studeren', 'De toetsscores', 'De leerlingen', 'Het studeren'], a: 1, sec: 'O4' },
  { q: 'Wat stelt de nulhypothese (H0)?', opts: ['Er is een sterk effect.', 'Er is géén effect of verband.', 'De onderzoeksvraag is fout.', 'De steekproef is te klein.'], a: 1, sec: 'O4' }
]}},
/* ---------------- Zelfevaluatie ---------------- */
{ id: 'ZELF', code: '★', title: 'Zelfevaluatie Oriënteren', short: 'Zelfevaluatie', group: 'Afsluiten',
theory: `<ul><li><b>Reflecteer:</b> neem even de tijd om na te denken over je ervaringen tijdens deze fase voor je de rubric invult.</li><li><b>Wees eerlijk:</b> geef jezelf een eerlijke beoordeling op basis van de beschrijvingen.</li><li><b>Plan verbeteringen:</b> gebruik je evaluatie om te bepalen waar je je leerproces kunt verbeteren.</li></ul>`,
exTitle: 'Zelfevaluatie',
ex: [
{ type: 'rubric', src: 'Zelfevaluatie vraag 1', q: 'Vul de rubric in.', cols: ['Uitstekend', 'Goed', 'Voldoende', 'Onvoldoende'], rows: [
  { t: 'Tijdsbesteding', d: ['Ik heb mijn tijd zeer efficiënt gebruikt en geen moment verspild.', 'Ik heb mijn tijd goed gebruikt, met minimale tijdverspilling.', 'Ik heb mijn tijd redelijk gebruikt, maar kon efficiënter zijn.', 'Ik heb veel tijd verspild of niet effectief aan taken gewerkt.'] },
  { t: 'Verwerking', d: ['Ik heb alle onderdelen volledig begrepen.', 'Ik heb de meeste onderdelen goed begrepen.', 'Ik heb de basisbegrippen begrepen, maar had moeite met details.', 'Ik heb moeite gehad om het leerpad te begrijpen.'] },
  { t: 'Motivatie', d: ['Ik was zeer gemotiveerd en vond het leerpad erg interessant.', 'Ik was goed gemotiveerd en had interesse in de meeste onderdelen.', 'Mijn motivatie was voldoende om door het leerpad te komen.', 'Ik had weinig tot geen motivatie om het leerpad te volgen.'] },
  { t: 'Transfer', d: ['Ik kan de geleerde stof zelfstandig in nieuwe situaties toepassen.', 'Ik kan veel van wat ik heb geleerd in praktijk brengen.', 'Ik kan sommige dingen die ik heb geleerd toepassen.', 'Ik vind het moeilijk om de leerstof buiten de les toe te passen.'] }
]},
{ type: 'open', src: 'Zelfevaluatie vraag 2', q: 'Verwoord je verbeterpunten in een korte tekst van 100 tot 120 woorden.', min: 100, max: 120, guide: ['Welk onderdeel vond je het moeilijkst, en waarom?', 'Wat ga je concreet anders doen in de volgende fase?'] }
]}
]};
