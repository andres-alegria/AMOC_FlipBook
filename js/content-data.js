/* ==========================================================================
   AMOC in Focus, interactive summary: CONTENT
   All editorial text, figure references and explorer data live here.
   The layout engine (book.js) only reads this object.

   Inline markup inside strings:
     **bold**                 -> <strong>
     {g:key|shown text}       -> glossary term (definition in CONTENT.glossary)
     {goto:7|shown text}      -> link to a page of the book

   DRAFT v0.1, built from Text_v0.docx (text trimmed for the page format,
   footnotes left out). Wording is not final.
   ========================================================================== */

window.CONTENT = {
  meta: {
    title: 'AMOC in Focus',
    subtitle: 'Key findings of the AMOC in Focus Report',
    deck: 'Observations, projections, challenges and solutions',
    byline: 'A joint JPI Climate & JPI Oceans assessment',
    runningHead: 'AMOC in Focus · Key findings',
  },

  /* Chapter tabs in the top bar. `start` is the page the tab opens. */
  chapters: [
    { id: 'summary', label: 'Summary', start: 1, end: 6 },
    { id: 'what', n: 1, label: 'What is the AMOC?', title: 'What is the AMOC and why does it matter?', start: 7, end: 8, art: '50% 34%' },
    { id: 'obs', n: 2, label: 'Observations', title: 'Observations and measurements', start: 9, end: 12, art: '38% 46%' },
    { id: 'past', n: 3, label: 'The past', title: 'How has the AMOC changed during Earth’s history?', start: 13, end: 16, art: '62% 63%' },
    { id: 'future', n: 4, label: 'The future', title: 'Future of the AMOC', start: 17, end: 22, art: '30% 22%' },
    { id: 'risks', n: 5, label: 'Risks and impacts', title: 'Risks and impacts of a weakening AMOC', start: 23, end: 26, art: '56% 78%' },
    { id: 'adapt', n: 6, label: 'Adaptation', title: 'Adaptation and governance', start: 27, end: 32, art: '44% 54%' },
  ],

  glossary: {
    sverdrup: {
      term: 'Sverdrup (Sv)',
      text: 'The unit of AMOC strength. One Sverdrup is the movement of one million cubic metres of water per second. For comparison, the Amazon, the river with the greatest flow in the world, discharges on average 0.2 million cubic metres per second into the Atlantic.',
    },
    deepwater: {
      term: 'Deep-water formation',
      text: 'The cooling, sinking and turning of water masses in the North Atlantic and Nordic Seas, which feeds the deep, southward-flowing branch of the AMOC.',
    },
    benthic: {
      term: 'Benthic carbon isotope records',
      text: 'Foraminifera and other calcifying marine organisms store information about ocean circulation, biological productivity and the carbon cycle as carbon isotope ratios in their shells. Preserved in seafloor sediments, these shells let scientists reconstruct past ocean conditions.',
    },
    tipping: {
      term: 'Tipping point',
      text: 'A threshold beyond which change in part of a system, such as the AMOC, becomes self-perpetuating, leading to substantial, widespread, frequently abrupt and often irreversible change.',
    },
    ipcc: {
      term: 'IPCC',
      text: 'The Intergovernmental Panel on Climate Change, the United Nations body for assessing the science related to climate change, its impacts and future risks, and options for adaptation and mitigation.',
    },
    storyline: {
      term: 'Storyline',
      text: 'A self-consistent and plausible unfolding of AMOC weakening over decades to centuries. Storylines are not forecasts or predictions; they help to understand risk and to assess responses despite deep uncertainty.',
    },
    itcz: {
      term: 'Intertropical Convergence Zone (ITCZ)',
      text: 'The belt of maximum rainfall in the Tropics. Its position steers the monsoons and the rainy seasons of many tropical regions.',
    },
    dsl: {
      term: 'Dynamic sea-level rise',
      text: 'Regional sea-level change caused by shifts in ocean circulation, winds and local water density, rather than by the total gain in ocean mass alone.',
    },
    maladaptation: {
      term: 'Maladaptation',
      text: 'Poorly planned adaptation actions through which people become even more vulnerable to the risks and impacts of climate change.',
    },
  },

  /* Figures: rendered from the report's figure masters (see the export script). */
  figures: {
    'amoc-system':       { src: 'assets/figures/amoc-system.webp', w: 1600, h: 1156, alt: 'Map of the Atlantic with the AMOC drawn as a system of regional currents: warm water flowing north near the surface, sinking in the subpolar North Atlantic and Nordic Seas, and returning south at depth.' },
    'observing-arrays':  { src: 'assets/figures/observing-arrays.webp', w: 1600, h: 960, alt: 'Globe of the Atlantic with the lines of the AMOC observing arrays, from OSNAP in the north to SAMBA in the South Atlantic, and the year each began.' },
    'variability':       { src: 'assets/figures/variability.webp', w: 1600, h: 1280, alt: 'Two time series of Atlantic sea surface temperature since 1860 showing year-to-year, multidecadal and long-term variability.' },
    'storylines-past':   { src: 'assets/figures/storylines-past.webp', w: 1600, h: 803, alt: 'Distributions of a deep-ocean tracer during five warm periods over the last 400,000 years. Past warm periods were much more variable than the last 8,000 years.' },
    'mechanisms':        { src: 'assets/figures/mechanisms.webp', w: 1600, h: 1200, alt: 'Diagram of the feedbacks that stabilise or destabilise the AMOC: heat loss, freshwater input and sea-ice processes acting on surface density and deep-water formation.' },
    'rapid-models':      { src: 'assets/figures/rapid-models.webp', w: 1600, h: 880, alt: 'Line chart of AMOC strength at 26.5° N from 1900 to 2100: grey model runs, their mean declining through the 21st century, and the RAPID observations since 2004 following the decline.' },
    'cold-patch':        { src: 'assets/figures/cold-patch.webp', w: 1600, h: 1093, alt: 'World map of sea surface temperature trends from 1900 to 2024. Almost all of the ocean warmed; a patch south of Greenland did not.' },
    'storylines-future': { src: 'assets/figures/storylines-future.webp', w: 1600, h: 656, alt: 'Projected change in AMOC strength from 1950 to 2300 for many climate models, with the moderate weakening storyline reaching minus 30 percent by 2100 and the substantial storyline minus 60 percent by 2100 and minus 80 percent by 2300.' },
    'causal-network':    { src: 'assets/figures/causal-network.webp', w: 1600, h: 1280, alt: 'Flow diagram linking global warming and AMOC weakening to impact drivers such as sea level, rainfall belts and nutrient supply, and on to impacts on ecosystems and people.' },
    'ecosystems':        { src: 'assets/figures/ecosystems.webp', w: 1600, h: 1504, alt: 'Globe with icons marking where AMOC weakening is expected to change marine and land ecosystems, from fisheries in the North Atlantic to forests in Amazonia.' },
    'cascading-risks':   { src: 'assets/figures/cascading-risks.webp', w: 1600, h: 1046, alt: 'World map of regional impacts under substantial AMOC weakening, such as shorter growing seasons in Europe and weaker monsoons in Africa and Asia, connected by arrows to a hub of simultaneous harvest failures.' },
  },

  /* ------------------------------------------------------------------------
     PAGES. Index 0 is the front cover; the last page is the back cover.
     type: 'cover' | 'back' | 'page'
     cols: 1 or 2 text columns (default 2). opener: chapter id for the band.
     blocks: h2 | h3 | p | lead | list | fig | facts | quote | takeaways |
             words | contents | compare | explorer | howto | imprint
     ------------------------------------------------------------------------ */
  pages: [
    /* 0 */ { type: 'cover' },

    /* 1 */ { chapter: 'summary', cols: 1, blocks: [
      { t: 'h2', text: 'How to read this book' },
      { t: 'howto', items: [
        ['Turn the page', 'with the arrows beside the book, the arrow keys, or a swipe.'],
        ['Jump to a chapter', 'with the tabs at the top, or open all pages with the grid button.'],
        ['Tap an underlined term', 'for a short definition, like {g:sverdrup|Sverdrup}.'],
        ['Click a figure', 'to see it larger.'],
        ['Use the explorers', 'to choose a region, a storyline or a sector.'],
      ] },
      { t: 'h3', text: 'About the AMOC in Focus Assessment Initiative' },
      { t: 'p', text: 'The AMOC Assessment Initiative brings together scientists, research funders and policy-oriented stakeholders from across Europe and Canada to evaluate the stability and trajectory of the Atlantic Meridional Overturning Circulation, a central engine of Earth’s climate system. Launched in 2025 and conducted jointly by JPI Climate and JPI Oceans, it summarises the latest knowledge on the AMOC from observations, palaeo-records, model simulations and expert judgement.' },
      { t: 'p', text: 'By providing a balanced, transparent and up-to-date assessment, the initiative seeks to support evidence-based policy and foster informed public debate, enabling decision-makers to anticipate and prepare for a range of plausible climate futures. It is supported by the MAGICA project, funded by the European Union’s Horizon Europe Programme.' },
      { t: 'imprint', rows: [
        ['Text', 'Sina Löschke & Elvira Poloczanska'],
        ['Graphics & layout', 'Andrés Alegría'],
        ['Review', 'Scientific Steering Committee of the AMOC in Focus Report: Gerard D. McCarthy, Hans-Otto Pörtner, Katinka Bellomo, Frédéric Cyr, Steven Dauwe, Marion Devilliers, Siri Hallstrøm Eriksen, N. Penny Holliday, Gerrit Lohmann, Audrey Morley, Paul G. Myers, Camille Parmesan, Jon Robson, Tido Semmler, Didier Swingedouw, Zinta Zommers'],
        ['Suggested citation', 'To be added'],
      ] },
    ] },

    /* 2 */ { chapter: 'summary', cols: 1, blocks: [
      { t: 'h2', text: 'Contents' },
      { t: 'contents', items: [
        { label: 'In a nutshell', page: 3 },
        { label: 'Implications for policymakers', page: 4 },
        { label: 'About this report', page: 5 },
        { label: '1 · What is the AMOC and why does it matter?', page: 7, major: true },
        { label: '2 · Observations and measurements', page: 9, major: true },
        { label: 'Strong fluctuations and a first warning signal', page: 10 },
        { label: 'The challenge to detect long-term changes', page: 11 },
        { label: '3 · How has the AMOC changed during Earth’s history?', page: 13, major: true },
        { label: 'What is causing the AMOC’s instability?', page: 15 },
        { label: '4 · Future of the AMOC', page: 17, major: true },
        { label: 'Is the AMOC already weakening?', page: 18 },
        { label: 'Can the AMOC collapse or shut down?', page: 20 },
        { label: 'Two storylines of plausible AMOC futures', page: 22 },
        { label: '5 · Risks and impacts of a weakening AMOC', page: 23, major: true },
        { label: 'Explore: impacts in your region', page: 24 },
        { label: 'A slowdown of the Atlantic’s nutrient stream', page: 26 },
        { label: '6 · Adaptation and governance', page: 27, major: true },
        { label: 'Explore: cities under two storylines', page: 28 },
        { label: 'Food and fish', page: 29 },
        { label: 'Anticipating and preparing', page: 31 },
        { label: 'Explore: key actions and who takes them', page: 32 },
      ] },
    ] },

    /* 3 */ { chapter: 'summary', cols: 1, tone: 'tint', blocks: [
      { t: 'h2', text: 'In a nutshell' },
      { t: 'lead', text: 'Key takeaways from the AMOC in Focus Report' },
      { t: 'list', big: true, items: [
        'The many ocean currents that make up the Atlantic Meridional Overturning Circulation (AMOC) are a central regulator of Earth’s climate. For over 8,000 years they have helped keep northern Europe mild and rainfall patterns worldwide consistent. The AMOC is now expected to weaken over the coming decades in response to climate change.',
        'We know that the AMOC will change, but not how or when. Detecting its weakening conclusively needs a well-funded, coordinated, standardised observation system alongside improved climate models.',
        'As the AMOC weakens, impacts will differ across regions, ecosystems and social groups, in both degree and timing. These risks should be taken seriously in climate risk assessment and decision-making.',
        'Human actions now will determine how much the AMOC weakens and how strongly lives, societies, infrastructure, ecosystems and food systems are affected. The key is to cut greenhouse gas emissions drastically and to adapt long before the changes begin.',
        'Current and planned climate action is often insufficient, and will also need to take the consequences of a weakening AMOC into account.',
      ] },
    ] },

    /* 4 */ { chapter: 'summary', cols: 1, blocks: [
      { t: 'h2', text: 'Implications for policymakers' },
      { t: 'list', big: true, numbered: true, items: [
        '**Fight the cause.** Reducing greenhouse gas emissions must be our number one priority. Deep emission cuts can stabilise the AMOC and even allow it to recover in the future. But we must act now.',
        '**Fund an early-warning system.** Invest jointly in a standardised, coordinated and basin-wide AMOC observation system and in improving climate models.',
        '**Anticipate and act.** The weakening of the AMOC will create additional challenges for nature and society, on top of those posed by climate change. This must be taken into account in all decisions.',
        '**Think ahead.** Planning for adaptation must start now. Infrastructure investment, spatial planning, food system transformation, coastal protection and the energy transition all need long planning horizons.',
        '**Commit and collaborate.** Robust adaptation considers a wide range of futures, choosing actions that remain effective across most of them while limiting the costs of being wrong.',
      ] },
    ] },

    /* 5 */ { chapter: 'summary', blocks: [
      { t: 'h2', text: 'About this report' },
      { t: 'lead', text: 'Focusing on the AMOC' },
      { t: 'p', text: 'The Atlantic Meridional Overturning Circulation, in short AMOC, is a central regulator of Earth’s climate. It moves heat, freshwater and nutrients throughout the Atlantic, contributes to the mild climate in northern Europe, and influences regional sea levels as well as snow and rainfall patterns worldwide.' },
      { t: 'p', text: 'For years, scientists have debated by how much the AMOC will weaken due to climate change, whether this has already started, what its impacts are and what we can do about it. The list of studies, and of their sometimes contradictory findings, keeps growing.' },
      { t: 'p', text: 'The AMOC in Focus Report aims to establish a consensus through a balanced and comprehensive assessment of the current state of knowledge. Its authors drew together multiple lines of evidence, coupled with new analyses of observational and climate simulation datasets, and expressed their conclusions in the uncertainty language of the {g:ipcc|IPCC}.' },
      { t: 'p', text: 'The 73 authors, from JPI member states and Canada, range from oceanographers, Earth system modellers and palaeoclimate experts to ecologists and social scientists. The work took 18 months, with two in-person author meetings and many online discussions.' },
      { t: 'p', text: 'This summary presents the key concepts and major findings of the report, with explanatory figures and short texts that guide the reader through the underlying evidence.' },
    ] },

    /* 6 */ { chapter: 'summary', cols: 1, tone: 'night', blocks: [
      { t: 'h2', text: 'The AMOC, translated' },
      { t: 'lead', text: 'Its full name is a real tongue-twister. Here is what it means.' },
      { t: 'words', items: [
        ['Atlantic', 'It is a phenomenon of the Atlantic Ocean.'],
        ['Meridional', 'It spans the whole Atlantic, from the south up to the north and back again.'],
        ['Overturning', 'Water turns over vertically: a huge amount of surface water flows north, then sinks and returns south as a deep flow.'],
        ['Circulation', 'A large-scale, continuous pattern of moving water. Over long timescales, the water travels a circuit stretching from the Southern Ocean to the Arctic.'],
      ] },
    ] },

    /* 7 */ { chapter: 'what', opener: 'what', blocks: [
      { t: 'h2', text: 'The Atlantic’s key engine for a stable climate' },
      { t: 'p', text: 'The AMOC is a complex system of interconnected surface and deep-water currents in the Atlantic, reaching from the tip of South Africa up to the Arctic Ocean. These currents carry warm, salty, nutrient-rich surface waters from the tropics to Greenland and the Nordic Seas, then send them back south as cold, deep-flowing water masses.' },
      { t: 'p', text: 'On their way north, the surface waters release heat and water vapour to the atmosphere, turning colder and denser. In the Labrador and Irminger Seas this water sinks in stages to 1,000 to 2,000 metres before flowing south, a process called {g:deepwater|deep-water formation}.' },
      { t: 'fig', id: 'amoc-system' },
    ] },

    /* 8 */ { chapter: 'what', blocks: [
      { t: 'h3', text: 'Warming northwestern Europe, shaping rainfall around the globe' },
      { t: 'p', text: 'Much of the heat carried by the AMOC is released over the mid-latitudes and carried east by the westerly winds, keeping northwestern Europe several degrees warmer than other regions at the same latitude, especially in winter. The AMOC also shapes snow and rainfall patterns worldwide, including tropical monsoons.' },
      { t: 'h3', text: 'A weakening AMOC would change life as we know it' },
      { t: 'p', text: 'A weakening induced by human-made climate change would affect temperature, rainfall and weather on land, redistribute heat, carbon and nutrients in the ocean, and accelerate coastal sea-level rise around the Atlantic and Arctic. Leaving the stable baseline of the last 8,000 years would push the climate into a regime never experienced by human societies.' },
      { t: 'h3', text: 'Not just one, but many ocean currents' },
      { t: 'p', text: 'The AMOC comprises a multitude of currents, from the surface to 5,000 metres depth, from small eddies to currents that travel thousands of kilometres. Some form circular gyres with strong western boundary currents, such as the Gulf Stream. Surface currents are mostly wind-driven; deeper currents are driven by differences in seawater density, caused by temperature and salinity.' },
      { t: 'p', text: 'Individual components, such as the subpolar gyre, can respond in their own way, over days to centuries. Keeping this in mind helps to tell abrupt changes in one component from changes in the AMOC as a whole.' },
      { t: 'facts', items: [
        { value: '20–30 %', text: 'of the global heat transport from the tropics to the Arctic is carried by the AMOC.' },
        { value: 'None', text: 'There is no equivalent of the AMOC in the Pacific Ocean.' },
      ] },
      { t: 'h3', text: 'Locking CO₂ away in the deep ocean' },
      { t: 'p', text: 'The more surface water the AMOC turns into deep water, the more carbon dioxide absorbed from the atmosphere is stored in the deep ocean, for decades to millennia. A functioning AMOC thereby reduces atmospheric CO₂ and mitigates global warming.' },
      { t: 'takeaways', items: [
        'The AMOC is the combined motion of many upper and lower ocean currents, transporting water and heat between the South Atlantic and the Arctic.',
        'For the climates of North America and Europe, its most important aspect is the northward heat transport and the heat released to the atmosphere.',
        'Individual components of the AMOC can change in their own way, and respond faster to global warming than the whole system.',
      ] },
    ] },

    /* 9 */ { chapter: 'obs', opener: 'obs', blocks: [
      { t: 'h2', text: 'Observing an entire ocean' },
      { t: 'p', text: 'The AMOC spans an entire ocean, so measuring its strength everywhere is impossible. Instead, experts combine sparse direct measurements with indirect approaches, including ocean and climate models.' },
      { t: 'p', text: 'An international observing system of ships, satellites, autonomous instruments and mooring arrays collects the direct measurements. The arrays, developed since 2004, have provided the first direct, continuous estimates of the AMOC’s basin-wide transport of water, heat and salt.' },
      { t: 'fig', id: 'observing-arrays', caption: 'Only four of the arrays are still deployed: OSNAP (including SCOTIA), RAPID, TRACOS and SAMBA. Recent funding cuts affect OSNAP the most, but the array is surviving for now.' },
      { t: 'p', text: 'These arrays are at risk from cuts in national funding. Our report highlights the urgent need to keep high-accuracy, ocean-wide observing systems running for multiple decades, in order to detect the expected weakening.' },
    ] },

    /* 10 */ { chapter: 'obs', blocks: [
      { t: 'facts', wide: true, items: [
        { value: '16–18 million m³', text: 'of water per second flow north in the AMOC’s upper limb, on average. The flow is so large that it has its own unit, the {g:sverdrup|Sverdrup}. The Amazon, the world’s largest river, delivers 0.2 million m³ per second.' },
      ] },
      { t: 'h3', text: 'Strong fluctuations and a first warning signal' },
      { t: 'p', text: 'The observing arrays show, first, that the strength of local currents varies over days to years. Second, the modern AMOC is a complex, continually adjusting system whose regional components do not vary as one synchronous unit. Third, measurements from different regions agree remarkably well on a mean strength of about 16 to 18 Sverdrups.' },
      { t: 'p', text: 'Climate models project that it is very likely the AMOC will weaken over the 21st century. With observations this short, however, that trend is hard to detect.' },
      { t: 'h3', text: 'The longest array shows a decline' },
      { t: 'p', text: 'RAPID, the longest-running system, in the subtropical North Atlantic, has measured a significant weakening since 2004, in line with the rate projected by climate models. Other arrays, running for fewer years, show no change or a slight strengthening.' },
      { t: 'p', text: 'The weakening observed and simulated for the first quarter of this century still lies within the range of natural variability. We can neither rule in nor rule out a weakening caused by human-made climate change yet.' },
    ] },

    /* 11 */ { chapter: 'obs', blocks: [
      { t: 'h3', text: 'The challenge to detect long-term changes' },
      { t: 'p', text: 'Twenty years of monitoring have transformed our understanding of the AMOC. We now know that its components can change independently of the whole.' },
      { t: 'p', text: 'The strength of the AMOC also varies naturally over days to decades and beyond. These natural variations can mask or amplify the signal of global warming, which makes the two hard to tell apart in short records.' },
      { t: 'fig', id: 'variability' },
      { t: 'p', text: 'The figure uses Atlantic sea surface temperature, which has a long record, to show how fluctuations of different lengths overlap. The same mix of timescales runs through records of AMOC strength.' },
    ] },

    /* 12 */ { chapter: 'obs', blocks: [
      { t: 'h3', text: 'When natural fluctuations mask the signal' },
      { t: 'p', text: 'The AMOC’s decadal variability is about ±2 Sverdrups. Climate models project a decline of 0.7 to 0.9 Sverdrups per decade due to global warming, only half the size of the natural swings.' },
      { t: 'p', text: 'Twenty-year records are not long enough to separate the two. Continuous observations over 30 to 40 years or more are needed, so a human-made trend is unlikely to emerge from natural variability before the 2040s to 2060s.' },
      { t: 'p', text: 'The lack of a weakening signal at all arrays does not rule out an underlying weakening, consistent across latitudes, that is temporarily masked by short-term fluctuations.' },
      { t: 'quote', text: 'To conclusively detect AMOC weakening, a well-funded, coordinated, standardised AMOC observation system must be established alongside improved climate models.', source: 'AMOC in Focus Report' },
      { t: 'takeaways', items: [
        'Our records remain too short to tell whether the weakening detected at the RAPID array is a response to climate change, natural variability, or both.',
        'Detecting clear signals needs sustained observations over the coming decades, coupled with improved ocean and climate models.',
        'Continued funding for observing systems at multiple latitudes is essential: data lost through funding gaps can never be recovered.',
      ] },
    ] },

    /* 13 */ { chapter: 'past', opener: 'past', blocks: [
      { t: 'h2', text: 'Major shifts from strong to very weak' },
      { t: 'p', text: 'Over the last million years, Earth’s climate has swung between glacial and interglacial conditions roughly every 100,000 years, driven mainly by changes in Earth’s orbit and modulated by greenhouse gases, ice volume and ocean circulation.' },
      { t: 'p', text: 'On top of these slow swings came abrupt changes over centuries to millennia, with temperature shifts of up to 16 °C. These were essentially the result of changes in AMOC flow, and climate models can reproduce them.' },
      { t: 'fig', id: 'storylines-past', title: 'Deep ocean circulation across five warm periods', caption: 'Based on {g:benthic|benthic carbon isotope (δ¹³C) records}, scientists can track the origin and spread of deep-water masses. High values are a fingerprint of newly formed North Atlantic Deep Water, and so of a strong AMOC.' },
    ] },

    /* 14 */ { chapter: 'past', blocks: [
      { t: 'h3', text: 'Major changes in the past, but stable for the last 8,000 years' },
      { t: 'p', text: 'Evidence from the geological past and climate models strongly indicates that major AMOC changes had a huge impact on ocean and climate before the Holocene, the relatively stable warm period that began about 11,750 years ago. The last 8,000 years, during which human civilisation developed and spread, had a remarkably strong and stable AMOC.' },
      { t: 'p', text: 'Geological records also show that regional components of the AMOC can reorganise abruptly while the system as a whole stays stable, because the other components compensate.' },
      { t: 'h3', text: 'What can we learn from past changes?' },
      { t: 'p', text: 'Past AMOC changes happened under conditions markedly different from today: other greenhouse gas levels, ice sheets and sea-ice cover. They are not analogues of the future, but they prove that AMOC instabilities are physically plausible, and show their impacts on water cycles and ecosystems.' },
      { t: 'compare', caption: 'Two examples of palaeoclimate evidence used to understand future AMOC changes', cols: [
        { head: 'Little Ice Age', sub: '1250–1860 CE · North Atlantic region', items: [
          'Surface cooling in the subpolar gyre and Nordic Seas',
          'A weakened AMOC',
          'Major cooling in central and northern Europe',
          'Glacier advances in Iceland and Europe, out of step with each other',
        ] },
        { head: 'Younger Dryas', sub: '12,900–11,700 years ago · global', items: [
          'A weakened AMOC with a shallower overturning cell',
          'Cooling and extensive sea ice in the North Atlantic, heat stored in the South Atlantic',
          'A southward shift of the jet stream and of the {g:itcz|tropical rain belt}, changing monsoons',
          'Changes to ecosystems on land and in the ocean',
        ] },
      ] },
    ] },

    /* 15 */ { chapter: 'past', blocks: [
      { t: 'h3', text: 'What is causing the AMOC’s instability?' },
      { t: 'p', text: 'AMOC stability is not governed by one mechanism, but by a competition between stabilising and destabilising feedbacks, linked to the ocean-wide transport of heat and salt.' },
      { t: 'p', text: '**The heat feedback stabilises.** If the AMOC weakens, less warm water reaches the subpolar North Atlantic, which cools, becomes denser and sinks more readily, restoring the AMOC.' },
      { t: 'p', text: '**The salt feedback destabilises.** If the AMOC weakens, less salty water reaches the subpolar North Atlantic, which freshens, becomes lighter and sinks less, amplifying the weakening.' },
      { t: 'fig', id: 'mechanisms' },
    ] },

    /* 16 */ { chapter: 'past', blocks: [
      { t: 'facts', wide: true, items: [
        { value: '−30 % for 14 months', text: 'In 2009–2010 the overturning at 26.5° N weakened by about 30 percent for 14 months, then recovered just as fast: an example of the AMOC’s high internal variability.' },
      ] },
      { t: 'quote', text: 'Geological evidence demonstrates that AMOC strength and components can, and have, changed abruptly during periods both warmer and colder than present over the past 450,000 years, with major consequences for climate and ecosystems.', source: 'AMOC in Focus Report, Chapter 2' },
      { t: 'takeaways', items: [
        'The last 8,000 years, during which human civilisation developed, had a remarkably stable AMOC.',
        'Large and rapid changes over the past 100,000 years and more show that the AMOC can shift from strong to very weak in the real world.',
        'Such abrupt past changes, and the tipping behaviour seen in some climate models, raise concern because the same processes are expected to play out under current climate change.',
      ] },
    ] },

    /* 17 */ { chapter: 'future', opener: 'future', blocks: [
      { t: 'h2', text: 'The expected weakening and missing pieces' },
      { t: 'p', text: 'In a warming climate, the AMOC is expected to weaken over the 21st century because less deep water forms. Rising surface temperatures make the surface ocean lighter. More rain, melting sea ice and meltwater from Greenland freshen it, making it lighter still.' },
      { t: 'p', text: 'In the subpolar North Atlantic this reduces the ocean’s heat loss and increases the layering of the upper ocean, which hinders the sinking of surface water. Less dense water forms, the deep branch of the circulation weakens, and the AMOC declines.' },
      { t: 'p', text: 'This chain of processes appears consistently across climate models and experiments, providing robust evidence for a future decline. Confidence is low, however, in the timing, size and rate of the weakening and in whether it can be reversed. We know it will change, but not how or when.' },
      { t: 'quote', text: 'The scientific community is in broad agreement that continued global warming due to human emissions of greenhouse gases will weaken the Atlantic Meridional Overturning Circulation within this century.', source: 'AMOC in Focus Report, Chapter 1' },
    ] },

    /* 18 */ { chapter: 'future', blocks: [
      { t: 'h3', text: 'Is the AMOC already weakening?' },
      { t: 'p', text: 'A reason for concern comes from the RAPID array, one of the most accurate datasets for estimating AMOC strength. It has documented a significant weakening over the past two decades.' },
      { t: 'p', text: 'The record is too short to tell whether this is part of a continuing long-term weakening. Still, it is concerning that the observed trend closely follows the weakening expected from climate models driven by human-made climate change.' },
      { t: 'fig', id: 'rapid-models' },
    ] },

    /* 19 */ { chapter: 'future', blocks: [
      { t: 'h3', text: 'The uncertain origin of the cooling patch' },
      { t: 'p', text: 'Adding to the concern, a patch of the subpolar North Atlantic has failed to warm since the early 1970s. It may be related to a weakening AMOC carrying less heat north, raising legitimate concerns that the weakening may already be under way.' },
      { t: 'p', text: 'The patch could also be partly or entirely driven by other processes: changes in surface heat exchange linked to a northward shift of the jet stream, variations in aerosol pollution, or changes in cloud cover and regional currents.' },
      { t: 'fig', id: 'cold-patch', caption: 'Sea surface temperature change over 1900–2024, with the cooling patch in the subpolar North Atlantic.' },
    ] },

    /* 20 */ { chapter: 'future', blocks: [
      { t: 'h3', text: 'Can the AMOC collapse or shut down?' },
      { t: 'p', text: 'Human-made climate change affects the AMOC directly, through heat exchange, layering and density, and indirectly, by altering the winds that drive these processes. The decline will likely begin in the subpolar North Atlantic before spreading into the subtropics, while overturning in the Nordic Seas and Arctic will likely increase.' },
      { t: 'h3', text: 'A century-long slowdown instead of a sudden halt' },
      { t: 'p', text: 'If the AMOC crossed a {g:tipping|tipping point}, the transition would likely unfold over centuries, not as a sudden collapse. Afterwards the AMOC could stay in a much weaker state for a long time, even if the forcing that triggered it were reversed.' },
      { t: 'p', text: 'A substantial weakening would mean a loss of 60 percent of its strength by 2100, rather than the currents stopping completely.' },
      { t: 'h3', text: 'A near-term collapse is unlikely but not negligible' },
      { t: 'p', text: 'Some components, such as the subpolar gyre, can change abruptly without the whole system tipping. Deep-water formation in the North Atlantic could weaken before 2100 and cool the subpolar gyre by 2 to 3 °C within a decade, with major impacts on societies and ecosystems.' },
      { t: 'p', text: 'Because past emissions have already changed the climate, a substantial weakening remains possible beyond 2100 even under low emissions, and even a moderate weakening will require adaptation.' },
    ] },

    /* 21 */ { chapter: 'future', blocks: [
      { t: 'h3', text: 'Key factors of scientific uncertainty' },
      { t: 'p', text: 'Many aspects of the AMOC are understood and quantified; others, such as its evolution over past centuries and into the future, remain highly uncertain. This uncertainty is often wrongly read as disagreement within the scientific community.' },
      { t: 'h3', text: 'Models still disagree on the size of the weakening' },
      { t: 'p', text: 'Climate models are computer programs that simulate the ocean, sea ice, atmosphere and land and their interactions from the laws of physics and chemistry. They are the only tool available to project the AMOC’s future.' },
      { t: 'p', text: 'They broadly agree on a stable or slightly strengthening AMOC over the 20th century and a weakening over the 21st, a serious, scientifically strong reason for concern. How much it weakens varies considerably among models.' },
      { t: 'h3', text: 'Future emissions will make a difference' },
      { t: 'p', text: 'Future greenhouse gas emissions are another major unknown, which is why projections use several emission scenarios. Differences among models still cause up to 70 percent of the uncertainty in AMOC strength by the end of the century.' },
      { t: 'p', text: 'Up to 2050, the uncertainty comes largely from natural variability. Decadal predictions, restarted every year from the latest observations, could one day give early warning of a strong weakening or an abrupt cooling, but they are not yet reliable enough.' },
    ] },

    /* 22 */ { chapter: 'future', blocks: [
      { t: 'h3', text: 'Two storylines of plausible AMOC futures' },
      { t: 'p', text: 'Given the deep uncertainty about the AMOC’s future, the report uses two {g:storyline|storylines}, contrasting narratives of how a weakening could unfold over decades to centuries:' },
      { t: 'p', text: '**Moderate weakening:** 30 percent weaker by 2100. **Substantial weakening:** 60 percent weaker by 2100 and 80 percent by 2300, the worst plausible case and close to what is usually called a “collapse” or “shutdown”.' },
      { t: 'fig', id: 'storylines-future', title: 'Projected change in AMOC strength defines the two storylines' },
      { t: 'p', text: 'The storylines bring together multiple lines of evidence and expert judgement. They are not predictions, but they help to understand risk and to weigh responses despite deep uncertainty.' },
    ] },

    /* 23 */ { chapter: 'risks', opener: 'risks', blocks: [
      { t: 'h2', text: 'Chain reactions in Earth’s climate system' },
      { t: 'p', text: 'A weaker AMOC carries less heat north. This means less warming and, under a strong weakening, regional cooling over the subpolar North Atlantic, Greenland and northwestern Europe, while parts of the Southern Hemisphere warm and Antarctic sea ice shrinks.' },
      { t: 'p', text: 'It also changes the circulation of the atmosphere, shifting the {g:itcz|tropical rain belt} south and moving monsoons and storm tracks, with changes in rainfall and extremes in West Africa, the Mediterranean, India, Asia and the Americas.' },
      { t: 'fig', id: 'causal-network' },
    ] },

    /* 24 */ { chapter: 'risks', cols: 1, blocks: [
      { t: 'explorer', id: 'regions' },
    ] },

    /* 25 */ { chapter: 'risks', blocks: [
      { t: 'h3', text: 'Rising sea levels along the North Atlantic’s coasts' },
      { t: 'p', text: 'By changing the distribution of heat and salt and the strength of currents, a substantial weakening adds {g:dsl|regional sea-level rise} on top of global sea-level rise, particularly along North Atlantic and Arctic coasts. A weaker Gulf Stream would further accelerate rising seas along the east coast of North America; in Europe, the largest increases are projected along Atlantic-facing coasts and the North Sea.' },
      { t: 'h3', text: 'Accelerating risks and impacts of climate change' },
      { t: 'p', text: 'Climate change already has widespread, mostly negative impacts on people and nature. AMOC weakening is expected to worsen them. How much, and sometimes in which direction, depends on the degree, rate and timing of the weakening and on the rate of global warming.' },
      { t: 'p', text: 'A weakening may reduce warming over southern Europe. But a weakening of more than 60 percent by 2100 may cool northern Europe, bringing more storminess, more extreme seasons and more variable weather. In the past, North Atlantic cooling reached as far as Asia and the Indian and Pacific Oceans through the atmosphere.' },
      { t: 'quote', text: 'A substantial weakening of the AMOC would have widespread consequences, from northern European climate to Atlantic coast sea levels to African and Asian monsoon systems, with far-reaching impacts for ecosystems and societies globally.', source: 'AMOC in Focus Report, Chapter 1' },
    ] },

    /* 26 */ { chapter: 'risks', blocks: [
      { t: 'h3', text: 'A slowdown of the Atlantic’s nutrient stream' },
      { t: 'p', text: 'The waters off Greenland, Iceland and Norway are very productive: microalgae and zooplankton feed fish, whales, seabirds and millions of people. Much of this growth runs on nutrients brought from the subtropics by the AMOC, the “nutrient stream”.' },
      { t: 'p', text: 'A weaker AMOC would deliver fewer nutrients. Our report expects widespread recruitment failures and biomass collapses in commercial fish such as Atlantic cod, herring and blue whiting. Further south, altered upwelling threatens coastal fisheries off Congo and Angola.' },
      { t: 'fig', id: 'ecosystems', narrow: true },
      { t: 'takeaways', items: [
        'AMOC weakening does not cool the planet uniformly: it redistributes heat, water and nutrients, with regional impacts that grow with the degree of weakening.',
        'The clearest impacts include cooling and storminess over the North Atlantic and Europe, shifting monsoons, contrasting rainfall in Amazonia and higher seas along North Atlantic coasts.',
        'Even a moderate weakening would be felt worldwide; the most extreme impacts come with substantial weakening.',
      ] },
    ] },

    /* 27 */ { chapter: 'adapt', opener: 'adapt', blocks: [
      { t: 'h2', text: 'A growing number of challenges' },
      { t: 'p', text: 'Evidence on many specifics of AMOC weakening, including those most relevant to policy, is still lacking or confounding. Policymakers face complex decisions under deep uncertainty.' },
      { t: 'p', text: 'The key to robust planning is to consider a wide range of futures and choose action pathways that minimise regret if the unexpected happens: actions that remain effective across most futures, while limiting the costs of being wrong.' },
      { t: 'p', text: 'Whether or not the AMOC reaches a tipping point, risks from cascading, complex and cross-border processes will increase as it weakens. Adaptation takes years to decades to plan and implement, so flexible, transformational planning is needed now.' },
      { t: 'h3', text: 'Impacting the cornerstones of human life' },
      { t: 'p', text: 'By altering temperature, rainfall, seasons and sea level, a weakening AMOC changes the conditions under which societies produce food and energy, build settlements and trade. Impacts of a substantial weakening are projected to be distinctly uneven across regions and social groups. Adaptation alone cannot minimise the risks; strong emission cuts are also required.' },
      { t: 'quote', text: 'Local impacts of AMOC weakening may trigger chain reactions across sectors and regions, posing systemic risks to food security, infrastructure, settlements, health, mobility, global trade and overall security.', source: 'AMOC in Focus Report, Chapter 6' },
    ] },

    /* 28 */ { chapter: 'adapt', cols: 1, blocks: [
      { t: 'explorer', id: 'cities' },
    ] },

    /* 29 */ { chapter: 'adapt', blocks: [
      { t: 'h3', text: 'A reduced availability of food' },
      { t: 'p', text: 'Farms are among the systems most directly exposed, because crop yields depend on temperature, rainfall and the seasonal availability of water. Under moderate weakening, impacts are expected to remain modest and concentrated, mainly in northern Europe.' },
      { t: 'p', text: 'Under substantial weakening, impacts could become widespread and cascade through the global food system. Less rainfall in Central and South America, caused by a shift of the {g:itcz|tropical rain belt}, threatens coffee, maize, bananas and sugar cane. Import-dependent countries could face higher food costs, constraining what low-income households can buy.' },
      { t: 'h3', text: 'Fewer fish to catch in the ocean' },
      { t: 'p', text: 'Seafood is an essential source of protein for billions of people. AMOC weakening is projected to reduce mixing and deep-water formation in the North Atlantic, changing temperature and oxygen and limiting the nutrients that reach surface waters. Less phytoplankton growth cascades through food webs, affecting seabirds, fish and marine mammals.' },
      { t: 'p', text: 'Shifting fishing grounds and fluctuating stocks can make existing fisheries management ineffective. The consequences range from food insecurity and lost income to higher import bills, from fisheries-dependent economies like Iceland to small-scale fisheries in the tropics.' },
    ] },

    /* 30 */ { chapter: 'adapt', blocks: [
      { t: 'fig', id: 'cascading-risks' },
      { t: 'h3', text: 'The risks are real, even if they are uncertain' },
      { t: 'p', text: 'Risks from AMOC weakening can spread across sectors and regions through connected food, energy, trade, financial and ecological systems. Their size, timing and regional expression remain deeply uncertain. But uncertain risk is not absent risk: where the consequences are high, early action is needed before the risk is fully known.' },
      { t: 'p', text: 'By altering regional climate and raising the likelihood of abrupt change, AMOC weakening can undermine progress on the Paris Agreement, the Sustainable Development Goals and the Kunming–Montreal Global Biodiversity Framework at once.' },
      { t: 'takeaways', items: [
        'A substantial weakening can reverse the regional direction of climate change. Measures built for continued warming, such as energy systems planned for ever milder winters in northwestern Europe, may become {g:maladaptation|maladaptive} where winters cool instead.',
        'Impacts and vulnerability will differ strongly across regions and social groups.',
        'Planning must stay flexible enough to cope with changes in the direction and size of impacts.',
      ] },
    ] },

    /* 31 */ { chapter: 'adapt', blocks: [
      { t: 'h2', text: 'Anticipating and preparing' },
      { t: 'h3', text: 'Fight the cause: cut emissions drastically now' },
      { t: 'p', text: 'The size and likelihood of risks from a weakening AMOC rise with greenhouse gas levels. Strong reductions towards net-zero CO₂ are crucial to reduce the risk of severe and potentially irreversible impacts. A worst-case trajectory is avoidable: rapid, deep emission cuts can stabilise the AMOC and even allow it to recover.' },
      { t: 'h3', text: 'Anticipate and act: adapt to AMOC-specific changes now' },
      { t: 'p', text: 'Actions taken now shape urban, energy and social systems for decades. Adaptation should reduce social and economic vulnerability, reduce the risk of disasters from specific hazards, and strengthen ecosystems. It must hold up across plausible AMOC futures, including the possibility of both warming and cooling in northern Europe.' },
      { t: 'h3', text: 'Governing under deep uncertainty' },
      { t: 'p', text: 'Two approaches go together: precautionary governance to avoid dangerous climate change, and adaptive governance to manage impacts. Decisions to reduce the risk of substantial weakening must be taken before the future of the circulation is known.' },
      { t: 'quote', text: 'It is essential to use precautionary and anticipatory principles because early warning signals may not exist, be too weak or may be unreliable.', source: 'AMOC in Focus Report, Chapter 6' },
    ] },

    /* 32 */ { chapter: 'adapt', cols: 1, blocks: [
      { t: 'explorer', id: 'actions' },
    ] },

    /* 33 */ { type: 'back' },
  ],

  /* ------------------------------------------------------------------------
     EXPLORERS: one component, three uses. Each has tabs; each tab has rows.
     A row may carry a tag (e.g. reinforces / opposes) shown as a label.
     ------------------------------------------------------------------------ */
  explorers: {
    regions: {
      title: 'What would a weakening AMOC mean for your region?',
      intro: 'The report’s authors assessed how AMOC weakening changes the climate that global warming alone would bring. Choose a region.',
      tabLabel: 'Region',
      tags: {
        opposes: { label: 'Opposes', text: 'works against the change expected from global warming' },
        reinforces: { label: 'Reinforces', text: 'adds to the change expected from global warming' },
      },
      note: 'Confidence: medium for temperature and sea ice; low to medium for rainfall; medium for the direction of sea-level change, low for its size. Draft table, numbers under review.',
      tabs: [
        { label: 'Arctic', rows: [
          { label: 'Temperature', tag: 'opposes', text: 'Reduced warming where more sea ice survives.' },
          { label: 'Sea level', tag: 'reinforces', text: 'Additional rise in the Arctic and North Atlantic.' },
          { label: 'Ice and snow', tag: 'opposes', text: 'Slower sea-ice loss and delayed ice-free summers; slower permafrost thaw and loss of organic carbon.' },
        ] },
        { label: 'Subpolar North Atlantic', rows: [
          { label: 'Temperature', tag: 'opposes', text: 'Winter cooling (−0.24 °C per °C of global warming) cancels the warming trend; reduced warming in summer.' },
          { label: 'Sea level', tag: 'reinforces', text: 'Small additional rise by 2100, larger beyond 2100.' },
          { label: 'Ice and snow', tag: 'opposes', text: 'More sea ice and slower loss of winter sea ice in the Labrador and Nordic Seas.' },
        ] },
        { label: 'Northern Europe', rows: [
          { label: 'Temperature', tag: 'opposes', text: 'Less winter warming in northern and northwestern Europe, and less summer warming in northwestern Europe.' },
          { label: 'Sea level', tag: 'reinforces', text: 'Additional rise along the North Sea and the English east coast, with higher storm surges on the UK west coast.' },
          { label: 'Ice and snow', tag: 'opposes', text: 'Longer snow cover, more frost days.' },
        ] },
        { label: 'Central and southern Europe', rows: [
          { label: 'Temperature', tag: 'opposes', text: 'Less winter warming.' },
        ] },
        { label: 'North America', rows: [
          { label: 'Temperature', tag: 'reinforces', text: 'Stronger summer warming in northern North America.' },
          { label: 'Sea level', tag: 'reinforces', text: 'US East Coast: additional rise and more frequent coastal flooding.' },
        ] },
        { label: 'West and Central Africa', rows: [
          { label: 'Temperature', tag: 'reinforces', text: 'Stronger warming in Central Africa year-round and in West Africa in summer.' },
          { label: 'Rainfall', tag: 'opposes', text: 'A drier summer monsoon (−0.14 mm per day per °C): projected wetting turns to drying, with a shorter wet season.' },
        ] },
        { label: 'South Asia', rows: [
          { label: 'Temperature', tag: 'reinforces', text: 'Stronger summer warming in India.' },
          { label: 'Rainfall', tag: 'opposes', text: 'A drier summer monsoon (−0.08 mm per day per °C), with a shorter wet season.' },
        ] },
        { label: 'South America', rows: [
          { label: 'Rainfall', tag: 'opposes', text: 'A wetter monsoon and wetter northern South America; a less severe dry season over much of the Amazon, with mixed changes in the north.' },
        ] },
        { label: 'Southern Ocean', rows: [
          { label: 'Temperature', tag: 'reinforces', text: 'Stronger winter warming in the eastern Southern Ocean.' },
          { label: 'Ice and snow', tag: 'reinforces', text: 'Faster loss of Antarctic sea ice.' },
        ] },
      ],
    },

    cities: {
      title: 'How would a weakening AMOC affect life in cities?',
      intro: 'Cities and their infrastructure are central to human life, health and well-being, and exposed to a changing climate. Choose a function of the city to compare the two storylines.',
      tabLabel: 'City function',
      columns: true,
      note: 'Plausible directions of change, not quantitative projections.',
      tabs: [
        { label: 'Flood safety and coastal protection', rows: [
          { label: 'Moderate weakening', text: 'Sea-level rise, storm surges and extreme rain raise flood risk in many cities, broadly in line with climate change projections. Some additional regional sea-level rise along parts of the North Atlantic coast adds demands on coastal protection and drainage.' },
          { label: 'Substantial weakening', text: 'Additional regional sea-level rise, especially on the US East Coast and North Sea coast, could challenge existing protection standards. Changing storm tracks and surges, combined with river and rain floods, could disrupt essential urban functions in low-lying cities.' },
        ] },
        { label: 'Buildings and housing', rows: [
          { label: 'Moderate weakening', text: 'Buildings face more extreme heat and rain from climate change. In northern Europe, less winter warming may keep heating needs at today’s level.' },
          { label: 'Substantial weakening', text: 'Less winter warming, possibly regional cooling, more frost days and longer snow cover could increase cold-related stress on buildings. Storms and coastal flooding may require changes to building standards.' },
        ] },
        { label: 'Transport', rows: [
          { label: 'Moderate weakening', text: 'Roads, railways and public transport remain vulnerable to climate extremes. In northern Europe, cold and snow disruptions become more likely than in a warmer future.' },
          { label: 'Substantial weakening', text: 'More frost, snow and winter storms, plus coastal flooding, could disrupt roads, railways and ports, cutting access to hospitals, schools and emergency services.' },
        ] },
        { label: 'Drainage and sewage', rows: [
          { label: 'Moderate weakening', text: 'Extreme rain episodes stress drainage and sewage systems; regional dry spells strain water management.' },
          { label: 'Substantial weakening', text: 'Drier summers in northern Europe, higher regional seas and storm surges change drainage needs and raise the risk of sewer flooding in coastal settlements. Frost threatens poorly insulated pipes.' },
        ] },
        { label: 'Drinking water', rows: [
          { label: 'Moderate weakening', text: 'Changing rainfall and longer dry spells affect the supply of clean freshwater; AMOC weakening may shift these risks regionally.' },
          { label: 'Substantial weakening', text: 'Less summer rain in northern Europe and weaker monsoons in West Africa and South Asia increase competition for water between cities, farms, energy and ecosystems. Higher seas push salt water into aquifers.' },
        ] },
        { label: 'Energy demand', rows: [
          { label: 'Moderate weakening', text: 'Climate change lowers heating demand and raises cooling demand. In northern Europe a smaller warming keeps heating demand higher for longer.' },
          { label: 'Substantial weakening', text: 'Much less winter warming, or regional cooling, in northern Europe could raise heating demand and the risk of cold-related failures. Elsewhere, stronger warming raises cooling demand.' },
        ] },
        { label: 'Health, livelihoods and equity', rows: [
          { label: 'Moderate weakening', text: 'Poor housing, limited access to infrastructure and low adaptive capacity make low-income households and marginalised groups vulnerable to climate-driven disruptions.' },
          { label: 'Substantial weakening', text: 'Changes in temperature, drought and flooding could deepen urban inequalities through higher heating or cooling costs, water insecurity and disrupted services, falling hardest on low-income households.' },
        ] },
        { label: 'Access to services', rows: [
          { label: 'Moderate weakening', text: 'Climate disruptions to urban services are increasing and can spread across systems; moderate weakening might change how often and where hazards strike.' },
          { label: 'Substantial weakening', text: 'Repeated or prolonged extremes could cause cascading failures, through water rationing or power cuts that burden households unevenly, compromising access to healthcare and emergency services.' },
        ] },
      ],
    },

    actions: {
      title: 'Key actions, and who takes them',
      intro: 'Reducing AMOC risks needs coordinated action by actors with different mandates, resources and capacities. Choose an area of action.',
      tabLabel: 'Area of action',
      note: 'Illustrative, not exhaustive: plausible responses discussed in the report, not validated or prescriptive recommendations.',
      tabs: [
        { label: 'Climate mitigation', rows: [
          { label: 'Mitigation', text: 'Rapid, sustained and deep cuts in greenhouse gas emissions with high-integrity carbon removal, to limit peak warming and overshoot of 1.5 °C. Integrate AMOC risk in national climate strategies.' },
          { label: 'Adaptation', text: 'Prepare for residual and unavoidable AMOC impacts.' },
          { label: 'Who', text: 'Parties to the UNFCCC, national governments, climate finance institutions, private sector, civil society, international organisations.' },
          { label: 'Where', text: 'A global responsibility. High-income countries carry a particular responsibility given their historical and current emissions.' },
        ] },
        { label: 'Monitoring and early warning', rows: [
          { label: 'Mitigation', text: 'Expand observation of the AMOC and subpolar gyre to detect changes in time; include AMOC indicators in Earth system monitoring.' },
          { label: 'Adaptation', text: 'Set signposts for regional adaptation; improve early warning for food and fisheries, drought, floods and extreme temperatures.' },
          { label: 'Who', text: 'Marine science institutes, meteorological services, academics and expert bodies, Indigenous and local knowledge holders.' },
          { label: 'Where', text: 'Regional knowledge of AMOC indicators should inform risks to local farming, fisheries, cities, energy, transport and coasts.' },
        ] },
        { label: 'Risk management', rows: [
          { label: 'Mitigation', text: 'Include systemic and cascading AMOC risks in national strategies, long-term planning and risk management.' },
          { label: 'Adaptation', text: 'Adaptive policy pathways, stress tests and robust decision-making under deep uncertainty; keep long-term plans flexible.' },
          { label: 'Who', text: 'National and regional governments, science institutes, infrastructure developers, finance sector.' },
          { label: 'Where', text: 'Northwestern Europe is especially sensitive, as AMOC-driven changes there oppose projected climate trends.' },
        ] },
        { label: 'Food systems', rows: [
          { label: 'Mitigation', text: 'Protect the productivity and resilience of farmland; reduce dependence on concentrated production; diversify consumption.' },
          { label: 'Adaptation', text: 'Diversify crops, irrigate and store water sustainably, build strategic food reserves, develop strong regional trade agreements.' },
          { label: 'Who', text: 'Agriculture ministries, the Common Agricultural Policy, FAO, farmers and food traders, agricultural research.' },
          { label: 'Where', text: 'Northwestern Europe: cooler, drier summers and shorter seasons call for hardier varieties. West Africa and South Asia: shifting monsoons call for drought-resilient crops and water storage.' },
        ] },
        { label: 'Fisheries', rows: [
          { label: 'Mitigation', text: 'Ecosystem-based stock management, less pressure on ecosystems, no-take areas, refuges and more marine protected areas.' },
          { label: 'Adaptation', text: 'Adaptive quotas, dynamic closures, shorter stock assessment cycles, fleet diversification, alternative livelihoods and social protection.' },
          { label: 'Who', text: 'National fisheries authorities, the Common Fisheries Policy, ICES, NEAFC, ICCAT, fishers and coastal communities, marine institutes.' },
          { label: 'Where', text: 'Iceland, Greenland and the subpolar North Atlantic face strong productivity losses affecting cod and blue whiting; the Caribbean and tropics raise equity concerns for small-scale fisheries.' },
        ] },
        { label: 'Coasts and sea level', rows: [
          { label: 'Mitigation', text: 'Include AMOC weakening scenarios in local sea-level projections that inform coastal protection.' },
          { label: 'Adaptation', text: 'Coastal protection and adaptation pathways, flood and surge monitoring, nature-based solutions, salinisation management, relocation where protection becomes untenable.' },
          { label: 'Who', text: 'National, regional and local governments, coastal communities and developers, port authorities, ecosystem managers.' },
          { label: 'Where', text: 'US East Coast: substantially higher regional sea-level rise. North Sea and East Atlantic: higher seas and storm surges.' },
        ] },
        { label: 'Cities and infrastructure', rows: [
          { label: 'Mitigation', text: 'Revise design and building requirements for AMOC extremes; stress-test long-lived infrastructure against different AMOC futures.' },
          { label: 'Adaptation', text: 'Climate-resilient standards with flexible margins, preparation for temperature extremes, floods and storm surges.' },
          { label: 'Who', text: 'National governments, municipalities, developers, insurers and financial institutions, civil engineers.' },
          { label: 'Where', text: 'The subpolar North Atlantic may see net cooling and severe, variable storms; the Northeast Atlantic more sea-level rise and surges.' },
        ] },
        { label: 'Energy', rows: [
          { label: 'Mitigation', text: 'Accelerate the transition to renewable energy; avoid reliance on a single source; decentralise.' },
          { label: 'Adaptation', text: 'Prepare for higher winter demand, better insulation, flexible production and storage, grid interconnection, strategic reserves.' },
          { label: 'Who', text: 'DG CLIMA, DG ENER, national energy ministries, regulators, municipalities, owners.' },
          { label: 'Where', text: 'Northwestern Europe: higher winter heating demand; regions relying on hydropower affected by changing rainfall.' },
        ] },
        { label: 'Shipping and ports', rows: [
          { label: 'Mitigation', text: 'Include AMOC scenarios in port and shipping development; avoid concentrating critical trade infrastructure in exposed regions.' },
          { label: 'Adaptation', text: 'Revised routes, resilient ports, logistic redundancy, preparation for icier conditions.' },
          { label: 'Who', text: 'International Maritime Organization, port authorities, shipping and transport companies, insurers, national governments.' },
          { label: 'Where', text: 'Scandinavia, Scotland, eastern Canada and the northeastern US: possibly more ice and icebergs; North Atlantic storm tracks shift.' },
        ] },
        { label: 'Industry and supply chains', rows: [
          { label: 'Mitigation', text: 'Stress-test critical production and supply chains; diversify them geographically.' },
          { label: 'Adaptation', text: 'Redundant infrastructure and logistics, diverse suppliers, strategic reserves of critical resources, insurance.' },
          { label: 'Who', text: 'Industry and multinationals, governments, insurers, financial institutions, trade authorities.' },
          { label: 'Where', text: 'Supply chains that depend on North Atlantic shipping, food, fisheries and energy production are most vulnerable.' },
        ] },
        { label: 'Economy and finance', rows: [
          { label: 'Mitigation', text: 'Include AMOC risks in financial projections, infrastructure investment and asset valuation; avoid high-exposure projects.' },
          { label: 'Adaptation', text: 'Stress-test financial systems and insurers; targeted adaptation finance, social safety nets and fiscal buffers.' },
          { label: 'Who', text: 'Central banks, regulators, finance ministries, insurers, investors, businesses, development banks.' },
          { label: 'Where', text: 'Developing or highly exposed countries may face financing constraints that limit adaptation.' },
        ] },
        { label: 'Health and livelihoods', rows: [
          { label: 'Mitigation', text: 'Ensure equal access to essential services; reduce poverty to reduce vulnerability.' },
          { label: 'Adaptation', text: 'Disaster preparedness, dynamic social protection, food, water and energy security plans, support for vulnerable groups.' },
          { label: 'Who', text: 'Governments, municipalities, health and social protection agencies, humanitarian and civil society organisations.' },
          { label: 'Where', text: 'Northern Europe: cold extremes plus high food and energy prices. Sahel, West Africa, South Asia: food and water shortages hit vulnerable people hardest.' },
        ] },
        { label: 'Equity', rows: [
          { label: 'Mitigation', text: 'Build AMOC risks into climate-resilient development pathways; keep future options open; share burdens fairly.' },
          { label: 'Adaptation', text: 'Inclusive, participatory decisions, co-produced knowledge including Indigenous and local knowledge, fair access to adaptation finance.' },
          { label: 'Who', text: 'Governments, Indigenous and local communities, society at large, private sector, scientists, NGOs.' },
          { label: 'Where', text: 'Impacts and the capacity to adapt are unevenly distributed, as is the responsibility for the drivers of AMOC weakening.' },
        ] },
        { label: 'Research', rows: [
          { label: 'Mitigation', text: 'Reduce uncertainty on weakening pathways and tipping points, regional risks, cascading impacts and their socio-economic effects.' },
          { label: 'Adaptation', text: 'Improve regional knowledge of AMOC impacts on food, fisheries, energy, infrastructure, health, finance and equity.' },
          { label: 'Who', text: 'Research institutes and universities, governments, private sector, funding agencies.' },
          { label: 'Where', text: 'Prioritise regions and systems with high impact and low evidence.' },
        ] },
      ],
    },
  },
};
