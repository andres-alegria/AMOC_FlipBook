/* ==========================================================================
   AMOC in Focus, interactive summary: CONTENT
   All editorial text, figure references and explorer data live here.
   The layout engine (book.js) only reads this object.

   Inline markup inside strings:
     **bold**                 -> <strong>
     {g:key|shown text}       -> glossary term (definition in CONTENT.glossary)
     {goto:7|shown text}      -> link to a page of the book

   PROOF OF CONCEPT v0.2: only the cover, the figures and the boxes (key
   messages, quotes, takeaways, tables) that Page_Structure_v0.pptx places
   on each spread. Running text is left out for now. Box text comes from
   Text_v0.docx, trimmed, footnotes left out. Wording is not final.
   ========================================================================== */

window.CONTENT = {
  meta: {
    title: 'AMOC in Focus',
    subtitle: 'Key findings of the AMOC in Focus Report',
    deck: 'Observations, projections, challenges and solutions',
    byline: 'A joint JPI Climate & JPI Oceans assessment',
    runningHead: 'AMOC in Focus · Key findings',
  },

  /* Chapter tabs in the top bar. `start`–`end` are the chapter's pages;
     the tab opens `go` if given, otherwise `start`. */
  chapters: [
    { id: 'summary', label: 'Summary', start: 1, end: 6, go: 3 },
    { id: 'what', n: 1, label: 'What is the AMOC?', title: 'What is the AMOC and why does it matter?', start: 7, end: 8, art: '50% 34%' },
    { id: 'obs', n: 2, label: 'Observations', title: 'Observations and measurements', start: 9, end: 10, art: '38% 46%' },
    { id: 'past', n: 3, label: 'The past', title: 'How has the AMOC changed during Earth’s history?', start: 11, end: 12, art: '62% 63%' },
    { id: 'future', n: 4, label: 'The future', title: 'Future of the AMOC', start: 13, end: 16, art: '30% 22%' },
    { id: 'risks', n: 5, label: 'Risks and impacts', title: 'Risks and impacts of a weakening AMOC', start: 17, end: 20, art: '56% 78%' },
    { id: 'adapt', n: 6, label: 'Adaptation', title: 'Adaptation and governance', start: 21, end: 24, art: '44% 54%' },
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
     Spreads pair pages 1+2, 3+4, 5+6 ... (left page odd, right page even),
     following the spreads of Page_Structure_v0.pptx.
     type: 'cover' | 'back' | 'page'
     cols: 1 or 2 text columns (default 1). opener: chapter id for the band.
     blank: true leaves the page empty (hidden in the phone reading view).
     blocks: h2 | h3 | p | lead | list | fig | facts | quote | takeaways |
             words | contents | compare | explorer | howto | imprint |
             logos | box | placeholder
     A block with bottom: true (and a closing takeaways box) sits at the
     foot of the page.
     ------------------------------------------------------------------------ */
  pages: [
    /* 0 */ { type: 'cover' },

    /* 1: inside cover */ { chapter: 'summary', blocks: [
      { t: 'logos' },
      { t: 'imprint', rows: [
        ['Text', 'Sina Löschke & Elvira Poloczanska'],
        ['Graphics & layout', 'Andrés Alegría'],
        ['Review', 'Scientific Steering Committee of the AMOC in Focus Report: Gerard D. McCarthy, Hans-Otto Pörtner, Katinka Bellomo, Frédéric Cyr, Steven Dauwe, Marion Devilliers, Siri Hallstrøm Eriksen, N. Penny Holliday, Gerrit Lohmann, Audrey Morley, Paul G. Myers, Camille Parmesan, Jon Robson, Tido Semmler, Didier Swingedouw, Zinta Zommers'],
        ['Copyright and disclaimer', 'To be added'],
        ['Suggested citation', 'To be added'],
        ['Acknowledgements', 'To be added'],
      ] },
    ] },

    /* 2 */ { chapter: 'summary', blocks: [
      { t: 'h2', text: 'Contents' },
      { t: 'contents', items: [
        { label: 'Key messages', page: 3 },
        { label: 'Implications for policymakers', page: 4 },
        { label: 'About this report', page: 5 },
        { label: 'The report at a glance', page: 6 },
        { label: '1 · What is the AMOC and why does it matter?', page: 7, major: true },
        { label: 'Not just one, but many ocean currents', page: 8 },
        { label: '2 · Observations and measurements', page: 9, major: true },
        { label: 'The challenge to detect long-term changes', page: 10 },
        { label: '3 · How has the AMOC changed during Earth’s history?', page: 11, major: true },
        { label: 'What is causing the AMOC’s instability?', page: 12 },
        { label: '4 · Future of the AMOC', page: 13, major: true },
        { label: 'Is the AMOC already weakening?', page: 14 },
        { label: 'The uncertain origin of the cooling patch', page: 15 },
        { label: 'Two storylines of plausible AMOC futures', page: 16 },
        { label: '5 · Risks and impacts of a weakening AMOC', page: 17, major: true },
        { label: 'Explore: impacts in your region', page: 18 },
        { label: 'A slowdown of the Atlantic’s nutrient stream', page: 19 },
        { label: '6 · Adaptation and governance', page: 21, major: true },
        { label: 'The risks are real, even if they are uncertain', page: 23 },
      ] },
    ] },

    /* 3 */ { chapter: 'summary', tone: 'tint', blocks: [
      { t: 'h2', text: 'Key messages' },
      { t: 'list', big: true, items: [
        'The many ocean currents that make up the Atlantic Meridional Overturning Circulation (AMOC) are a central regulator of Earth’s climate. For over 8,000 years they have helped keep northern Europe mild and rainfall patterns worldwide consistent. The AMOC is now expected to weaken over the coming decades in response to climate change.',
        'We know that the AMOC will change, but not how or when. Detecting its weakening conclusively needs a well-funded, coordinated, standardised observation system alongside improved climate models.',
        'As the AMOC weakens, impacts will differ across regions, ecosystems and social groups, in both degree and timing. These risks should be taken seriously in climate risk assessment and decision-making.',
        'Human actions now will determine how much the AMOC weakens and how strongly lives, societies, infrastructure, ecosystems and food systems are affected. The key is to cut greenhouse gas emissions drastically and to adapt long before the changes begin.',
        'Current and planned climate action is often insufficient, and will also need to take the consequences of a weakening AMOC into account.',
      ] },
    ] },

    /* 4 */ { chapter: 'summary', blocks: [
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
      { t: 'box', title: 'The AMOC, translated', bottom: true, blocks: [
        { t: 'p', text: 'Its full name is a real tongue-twister. Here is what it means.' },
        { t: 'words', items: [
          ['Atlantic', 'It is a phenomenon of the Atlantic Ocean.'],
          ['Meridional', 'It spans the whole Atlantic, from the south up to the north and back again.'],
          ['Overturning', 'Water turns over vertically: surface water flows north, then sinks and returns south as a deep flow.'],
          ['Circulation', 'A large-scale, continuous pattern of moving water, travelling a circuit from the Southern Ocean to the Arctic.'],
        ] },
      ] },
    ] },

    /* 6 */ { chapter: 'summary', blocks: [
      { t: 'explorer', id: 'report' },
    ] },

    /* 7 */ { chapter: 'what', opener: 'what', blocks: [
      { t: 'fig', id: 'amoc-system' },
    ] },

    /* 8 */ { chapter: 'what', blocks: [
      { t: 'box', title: 'Not just one, but many ocean currents', inset: { t: 'placeholder', text: 'Inset figure, to be decided' }, blocks: [
        { t: 'p', text: 'The AMOC comprises a multitude of currents, from the surface to 5,000 metres depth, from small eddies to currents that travel thousands of kilometres. Some form circular gyres with strong western boundary currents, such as the Gulf Stream. Surface currents are mostly wind-driven; deeper currents are driven by differences in seawater density, caused by temperature and salinity.' },
        { t: 'p', text: 'Individual components, such as the subpolar gyre, can respond in their own way, over days to centuries. Keeping this in mind helps to tell abrupt changes in one component from changes in the AMOC as a whole.' },
      ] },
      { t: 'takeaways', items: [
        'The AMOC is the combined motion of many upper and lower ocean currents, transporting water and heat between the South Atlantic and the Arctic.',
        'For the climates of North America and Europe, its most important aspect is the northward heat transport and the heat released to the atmosphere.',
        'Individual components of the AMOC can change in their own way, and respond faster to global warming than the whole system.',
      ] },
    ] },

    /* 9 */ { chapter: 'obs', opener: 'obs', blocks: [
      { t: 'fig', id: 'observing-arrays' },
    ] },

    /* 10 */ { chapter: 'obs', blocks: [
      { t: 'h2', text: 'The challenge to detect long-term changes' },
      { t: 'quote', text: 'To conclusively detect AMOC weakening, a well-funded, coordinated, standardised AMOC observation system must be established alongside improved climate models.', source: 'AMOC in Focus Report' },
      { t: 'fig', id: 'variability', narrow: true },
      { t: 'takeaways', items: [
        'Our records remain too short to tell whether the weakening detected at the RAPID array is a response to climate change, natural variability, or both.',
        'Detecting clear signals needs sustained observations over the coming decades, coupled with improved ocean and climate models.',
        'Continued funding for observing systems at multiple latitudes is essential: data lost through funding gaps can never be recovered.',
      ] },
    ] },

    /* 11 */ { chapter: 'past', opener: 'past', blocks: [
      { t: 'fig', id: 'storylines-past', title: 'Deep ocean circulation across five warm periods' },
    ] },

    /* 12 */ { chapter: 'past', blocks: [
      { t: 'h2', text: 'What is causing the AMOC’s instability?' },
      { t: 'quote', text: 'Geological evidence demonstrates that AMOC strength and components can, and have, changed abruptly during periods both warmer and colder than present over the past 450,000 years.', source: 'AMOC in Focus Report, Chapter 2' },
      { t: 'fig', id: 'mechanisms', narrow: true },
      { t: 'takeaways', items: [
        'The last 8,000 years, during which human civilisation developed, had a remarkably stable AMOC.',
        'Large and rapid changes over the past 100,000 years and more show that the AMOC can shift from strong to very weak in the real world.',
        'Such abrupt past changes, and the tipping behaviour seen in some climate models, raise concern because the same processes are expected to play out under current climate change.',
      ] },
    ] },

    /* 13 */ { chapter: 'future', opener: 'future', blocks: [] },

    /* 14 */ { chapter: 'future', blocks: [
      { t: 'h2', text: 'Is the AMOC already weakening?' },
      { t: 'fig', id: 'rapid-models' },
      { t: 'quote', text: 'The scientific community is in broad agreement that continued global warming due to human emissions of greenhouse gases will weaken the Atlantic Meridional Overturning Circulation within this century.', source: 'AMOC in Focus Report, Chapter 1' },
    ] },

    /* 15 */ { chapter: 'future', blocks: [
      { t: 'h2', text: 'The uncertain origin of the cooling patch' },
      { t: 'fig', id: 'cold-patch' },
    ] },

    /* 16 */ { chapter: 'future', blocks: [
      { t: 'h2', text: 'Two storylines of plausible AMOC futures' },
      { t: 'fig', id: 'storylines-future', title: 'Projected change in AMOC strength defines the two storylines' },
      { t: 'takeaways', items: [], pending: 'Not written yet: Text_v0 has no takeaways for this chapter.' },
    ] },

    /* 17 */ { chapter: 'risks', opener: 'risks', blocks: [
      { t: 'fig', id: 'causal-network' },
    ] },

    /* 18 */ { chapter: 'risks', blocks: [
      { t: 'quote', text: 'A substantial weakening of the AMOC would have widespread consequences, from northern European climate to Atlantic coast sea levels to African and Asian monsoon systems.', source: 'AMOC in Focus Report, Chapter 1' },
      { t: 'explorer', id: 'regions' },
    ] },

    /* 19 */ { chapter: 'risks', blocks: [
      { t: 'h2', text: 'A slowdown of the Atlantic’s nutrient stream' },
      { t: 'fig', id: 'ecosystems' },
    ] },

    /* 20 */ { chapter: 'risks', blocks: [
      { t: 'takeaways', items: [
        'AMOC weakening does not cool the planet uniformly: it redistributes heat, water and nutrients, with regional impacts that grow with the degree of weakening.',
        'The clearest impacts include cooling and storminess over the North Atlantic and Europe, shifting monsoons, contrasting rainfall in Amazonia and higher seas along North Atlantic coasts.',
        'Even a moderate weakening would be felt worldwide; the most extreme impacts come with substantial weakening.',
      ] },
    ] },

    /* 21 */ { chapter: 'adapt', opener: 'adapt', blocks: [
      { t: 'explorer', id: 'cities' },
    ] },

    /* 22 */ { chapter: 'adapt', blank: true, blocks: [] },

    /* 23 */ { chapter: 'adapt', blocks: [
      { t: 'h2', text: 'The risks are real, even if they are uncertain' },
      { t: 'fig', id: 'cascading-risks' },
    ] },

    /* 24 */ { chapter: 'adapt', blocks: [
      { t: 'quote', text: 'Local impacts of AMOC weakening may trigger chain reactions across sectors and regions, posing systemic risks to food security, infrastructure, settlements, health, mobility, global trade and overall security.', source: 'AMOC in Focus Report, Chapter 6' },
      { t: 'takeaways', items: [
        'A substantial weakening can reverse the regional direction of climate change. Measures built for continued warming, such as energy systems planned for ever milder winters in northwestern Europe, may become {g:maladaptation|maladaptive} where winters cool instead.',
        'Impacts and vulnerability will differ strongly across regions and social groups.',
        'Planning must stay flexible enough to cope with changes in the direction and size of impacts.',
      ] },
    ] },

    /* 25 */ { type: 'back' },
  ],

  /* ------------------------------------------------------------------------
     EXPLORERS: one component, three uses (report, regions, cities). Each has tabs; each tab has rows.
     A row may carry a tag (e.g. reinforces / opposes) shown as a label,
     and `items` (a list) instead of `text`. A tab's `title` replaces its
     label as the panel heading.
     ------------------------------------------------------------------------ */
  explorers: {
    /* the full report's six chapters (from the overview chart in Page_Structure_v0.pptx) */
    report: {
      title: 'The report at a glance',
      intro: 'The full AMOC in Focus Report has six chapters. Choose one to see what it covers and what it assesses for the first time.',
      tabLabel: 'Chapter',
      tabs: [
        { label: 'Chapter 1', title: 'The future of the Atlantic Ocean circulation matters to all of us', rows: [
          { label: 'Key content', items: ['What is the AMOC?', 'Definitions and concepts', 'Myths about the Gulf Stream and the AMOC', 'Reasons for concern that the AMOC may become unstable', 'Known unknowns'] },
          { label: 'New in this assessment', text: 'First assessment of how a moderately and a substantially weakened AMOC may affect the world.' },
        ] },
        { label: 'Chapter 2', title: 'State of the AMOC', rows: [
          { label: 'Key content', items: ['AMOC drivers', 'AMOC observations', 'Measured fluctuations', 'Causes and impacts of AMOC variability', 'Uncertainty and observational gaps', 'The AMOC in the past (reconstructions)'] },
          { label: 'New in this assessment', text: 'Authors quantify natural AMOC variability across interannual to millennial timescales, based on evidence from observations, reanalyses and climate models, and evaluate whether a weakening signal in response to climate change is emerging.' },
        ] },
        { label: 'Chapter 3', title: 'The future of the AMOC', rows: [
          { label: 'Key content', items: ['IPCC analysis and projections', 'Climate model projections', 'Expected regional AMOC changes', 'Confidence and uncertainty in AMOC projections and predictions', 'AMOC storylines'] },
          { label: 'New in this assessment', text: 'Authors synthesise evidence from the climate model projections of the Sixth Coupled Model Intercomparison Project (CMIP6), process studies and observational constraints, to provide an updated assessment of how the AMOC may evolve in the future.' },
        ] },
        { label: 'Chapter 4', title: 'Are we approaching an AMOC tipping point?', rows: [
          { label: 'Key content', items: ['What is a tipping point?', 'The AMOC and tipping point risks', 'A risk-based assessment'] },
          { label: 'New in this assessment', text: 'This chapter assesses AMOC tipping risk by integrating conceptual theory, climate model simulations, palaeoclimate evidence and observations.' },
        ] },
        { label: 'Chapter 5', title: 'Global impacts and risks of a weakened AMOC in projections of future anthropogenic climate change', rows: [
          { label: 'Key content', items: ['Lines of evidence and new analysis', 'Impacts and risks of AMOC weakening on the atmosphere, the cryosphere, the ocean and ecosystems', 'Implications for humans'] },
          { label: 'New in this assessment', text: 'This chapter assesses the impacts and risks of an AMOC weakening using multiple lines of evidence: idealised freshwater forcing experiments, climate model projections, geological climate data and a new analysis of CMIP6 simulations. Authors frame their assessment around physically plausible storylines, from moderate to substantial AMOC weakening during the 21st century.' },
        ] },
        { label: 'Chapter 6', title: 'AMOC weakening: societal risks and responses under uncertainty', rows: [
          { label: 'Key content', items: ['Societal impacts of AMOC weakening', 'Implications of cascading AMOC risks', 'Prospects for climate-resilient development under different AMOC futures', 'Key response options and the way forward'] },
          { label: 'New in this assessment', text: 'This chapter considers what AMOC-related risks mean for mitigation, adaptation, equity and governance across regions and systems. Authors pay particular attention to decision-making under deep uncertainty, adaptation limits and the need to preserve future response options.' },
        ] },
      ],
    },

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
  },
};
