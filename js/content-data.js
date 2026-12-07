/* ==========================================================================
   AMOC in Focus, interactive summary: CONTENT
   All editorial text, figure references and explorer data live here.
   The layout engine (book.js) only reads this object.

   Inline markup inside strings:
     **bold**                 -> <strong>
     {g:key|shown text}       -> glossary term (definition in CONTENT.glossary)
     {goto:7|shown text}      -> link to a page of the book

   PROOF OF CONCEPT v0.3: only the cover, the figures and the boxes (key
   messages, quotes, takeaways, tables) that Page_Structure_v0.pptx places
   on each spread. Running text is left out for now.
   Every visible line is verbatim from its source: Text_v0.docx (footnotes
   left out), the cover artwork (AMOC_Cover_v1.ai) or the report overview
   chart in Page_Structure_v0.pptx. "xxxxx" marks text the source has not
   written yet, as Text_v0.docx itself does.
   ========================================================================== */

window.CONTENT = {
  meta: {
    title: 'AMOC in Focus',
    subtitle: 'Key Findings of the AMOC in Focus-Report',
    deck: 'Observations, Projections, Challenges and Solutions',
    byline: 'A Joint JPI Climate & JPI Oceans Assessment',
    runningHead: 'AMOC in Focus',
    // back cover paragraphs
    back: [
      'This summary is based on the AMOC in Focus-Report, written by the 73 authors of the AMOC Assessment Initiative, who devoted their knowledge, expertise and time to the production of the AMOC in Focus Report. We thank everybody involved for their commitment.',
      'Read the full AMOC in Focus Report here: www.xxxxx',
      'The AMOC in Focus initiative is supported by the MAGICA project, funded by the European Union’s Horizon Europe Programme.',
    ],
  },

  /* Chapter tabs in the top bar, named as in the contents of Text_v0.docx.
     `title` is the chapter heading on the pages where the document's body
     words it differently from its contents; `start`–`end` are the
     chapter's pages. */
  chapters: [
    { id: 'nutshell', label: 'In a nutshell', start: 3, end: 4 },
    { id: 'about', label: 'About the Report', start: 5, end: 6 },
    { id: 'what', n: 1, label: 'What is the AMOC and why does it matter?', start: 7, end: 8, art: '50% 34%' },
    { id: 'obs', n: 2, label: 'Observations and measurements', start: 9, end: 10, art: '38% 46%' },
    { id: 'past', n: 3, label: 'Lessons from the Past', title: 'How has the AMOC changed during Earth’s history?', start: 11, end: 12, art: '62% 63%' },
    { id: 'future', n: 4, label: 'Future of the AMOC', start: 13, end: 16, art: '30% 22%' },
    { id: 'risks', n: 5, label: 'Risks and Impacts of a weakening AMOC', title: 'Assessed risks and impacts of a weakening AMOC', start: 17, end: 20, art: '56% 78%' },
    { id: 'adapt', n: 6, label: 'Adaptation and Governance', start: 21, end: 24, art: '44% 54%' },
  ],

  /* The glossary boxes of Text_v0.docx */
  glossary: {
    benthic: {
      term: 'Benthic carbon isotope records',
      text: 'Foraminifera and other calcifying marine organisms preserve environmental information, such as changes in ocean circulation and biological productivity, as well as the state of the global carbon cycle, in the form of carbon isotope ratios in their calcite shells. As these shells are preserved in soft ocean sediments, the information they contain can be used to reconstruct past ocean conditions.',
    },
    tipping: {
      term: 'Tipping point',
      text: 'A tipping point occurs when change in part of a system such as the AMOC becomes self-perpetuating beyond a threshold, leading to substantial, widespread, frequently abrupt and often irreversible impact or change.',
    },
    ipcc: {
      term: 'IPCC',
      text: 'Acronym for the Intergovernmental Panel on Climate Change. The panel is the United Nations body for assessing the science related to climate change. It provides regular assessments of the scientific basis of climate change, its impacts and future risks, and options for adaptation and mitigation.',
    },
    dsl: {
      term: 'dynamic sea-level rise',
      text: 'is regional sea-level change caused by shifts in ocean circulation, winds, and local water density rather than total ocean mass gain alone.',
    },
    maladaptation: {
      term: 'maladaptative',
      text: 'poorly planned adaptation actions through which people become even more vulnerable to the risks and impacts of climate change.',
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
     foot of the page. A takeaways box takes its heading from `title`.
     ------------------------------------------------------------------------ */
  pages: [
    /* 0 */ { type: 'cover' },

    /* 1: inside cover (Text_v0: "Page U1 - Formalities") */ { blocks: [
      { t: 'logos' },
      { t: 'imprint', rows: [
        ['Copyright and Disclaimer', '© xxxx Final Content is the responsibility of the Scientific Steering Committee of the AMOC in Focus Report'],
        ['Text', 'Sina Löschke & Elvira Poloczanska'],
        ['Graphics & Layout', 'Andrés Alegría'],
        ['Review', 'Scientific Steering Committee of the AMOC in Focus Report – Gerard D. McCarthy, Hans-Otto Pörtner, Katinka Bellomo, Frédéric Cyr, Steven Dauwe, Marion Devilliers, Siri Hallstrøm Eriksen, N. Penny Holliday, Gerrit Lohmann, Audrey Morley, Paul G. Myers, Camille Parmesan, Jon Robson, Tido Semmler, Didier Swingedouw, Zinta Zommers'],
        ['Suggested citations', 'xxxxx'],
      ] },
    ] },

    /* 2: the contents list of Text_v0.docx, word for word. Page numbers only
       for sections this version of the book shows. */
    /* 2 */ { cols: 2, blocks: [
      { t: 'h2', text: 'Contents' },
      { t: 'contents', items: [
        { label: 'In a nutshell', page: 3, major: true },
        { label: 'Key Messages of the AMOC in Focus Report', page: 3 },
        { label: 'Implications for Policy Makers', page: 4 },
        { label: 'About the Report', page: 5, major: true },
        { label: 'Focusing on the AMOC' },
        { label: 'The AMOC translated', page: 5 },
        { label: 'What is the AMOC and why does it matter?', page: 7, major: true },
        { label: 'The Atlantic’s key engine for a stable climate' },
        { label: 'Not just one, but many ocean currents', page: 8 },
        { label: 'Locking CO2 away in the deep Atlantic Ocean' },
        { label: 'Observations and measurements', page: 9, major: true },
        { label: 'Observing an entire ocean' },
        { label: 'Strong fluctuations and a first warning signal' },
        { label: 'The challenge to detect long-term changes of the AMOC', page: 10 },
        { label: 'Lessons from the Past', page: 11, major: true },
        { label: 'Major shifts from strong to very weak' },
        { label: 'What is causing the AMOC’s instability?', page: 12 },
        { label: 'Future of the AMOC', page: 13, major: true },
        { label: 'The expected weakening and missing pieces' },
        { label: 'Is the AMOC already weakening?', page: 14 },
        { label: 'Can the AMOC collapse or shut down?' },
        { label: 'Key factors of scientific uncertainty' },
        { label: 'Two storylines to explain plausible AMOC futures', page: 16 },
        { label: 'Risks and Impacts of a weakening AMOC', page: 17, major: true },
        { label: 'Chain reactions in the Earth’s climate systems' },
        { label: 'Accelerating risks and impacts of climate change' },
        { label: 'A slowdown of the Atlantic’s nutrient stream', page: 19 },
        { label: 'Adaptation and Governance', page: 21, major: true },
        { label: 'A growing number of challenges' },
        { label: 'Impacting the cornerstones of human life' },
        { label: 'A reduced availability of food' },
        { label: 'Fewer fish to catch in the ocean' },
        { label: 'The risks are real, even if they are uncertain', page: 23 },
        { label: 'Anticipating and preparing for impacts of an AMOC weakening' },
        { label: 'Assessing Risks of AMOC weakening' },
        { label: 'Governing under deep uncertainty' },
        { label: 'Joint coordinated key actions' },
      ] },
    ] },

    /* 3 */ { chapter: 'nutshell', tone: 'tint', blocks: [
      { t: 'h2', text: 'Key Takeaways from the AMOC in Focus-Report' },
      { t: 'list', items: [
        'The large number of ocean currents that constitute the Atlantic Meridional Overturning Circulation (AMOC) are a central regulator of the Earth’s climate system. For over 8,000 years, they have contributed to the mild climate in northern Europe and to consistent snow and rainfall patterns worldwide, shaping life as we know it in many parts of the globe. However, the AMOC overall is now expected to weaken over the next decades in response to global climate change, which will have major consequences for climate and for ecosystems on land and in the ocean.',
        'We know that the AMOC will change, but we don’t know how or when. To conclusively detect AMOC weakening, a well-funded, coordinated, standardised AMOC observation system must be established alongside improved climate models. These will enable the development of an early warning system and inform targeted adaptation and mitigation action.',
        'As the AMOC weakens, impacts will be felt more acutely across regions, ecosystems and social groups, with different regions experiencing varying degrees and timings of change. Any risks associated with future changes should be taken seriously, making the fate of the AMOC and its consequences for ecosystems and societies a major concern for climate risk assessment and decision-making.',
        'Current human actions will determine how much the AMOC will weaken and how strongly our lives, societies and infrastructures, and ecosystems and food systems will be impacted. The key to minimising risks and impacts is to drastically reduce our greenhouse gas emissions and adapt life sustaining infrastructure and processes to the expected changes long before these begin.',
        'Current and planned climate action for adaptation and mitigation are often insufficient and will also need to take the consequences of a weakening AMOC into account.',
      ] },
    ] },

    /* 4 */ { chapter: 'nutshell', blocks: [
      { t: 'h2', text: 'Implications for policy makers' },
      { t: 'list', numbered: true, items: [
        '**Fight the cause:** Reducing greenhouse gas emissions must be our number one priority. Deep emission cuts can stabilize the AMOC and even allow it to recover in the future. But we must act now.',
        '**Fund an early-warning system:** Invest jointly in a standardised, coordinated and basin-wide AMOC observation system and in improving climate models.',
        '**Anticipate and act:** The weakening of the AMOC will create additional challenges for nature and society, on top of the challenges posed by climate change. This must be taken into account in all decisions.',
        '**Think ahead:** Planning for adaptation actions must start now in order to reduce AMOC risks. This is particularly important given that infrastructure investment, spatial planning, food system transformation, coastal protection, energy transformation and building resilience typically require long planning horizons.',
        '**Commit and collaborate:** The key to developing robust adaptation planning is to consider a wide range of futures. The goal is to develop “robust” actions that remain effective across most possible futures, while limiting the costs of being wrong if unexpected changes occur.',
      ] },
    ] },

    /* 5 */ { chapter: 'about', blocks: [
      { t: 'h2', text: 'About this report' },
      { t: 'box', title: 'The AMOC translated', bottom: true, blocks: [
        { t: 'p', text: 'The AMOC’s full name, Atlantic Meridional Overturning Circulation, is difficult to understand and a real tongue-twister. Here’s what it really means:' },
        { t: 'words', items: [
          ['Atlantic', 'It’s a phenomenon based in the Atlantic Ocean.'],
          ['Meridional', 'It spans the entire Atlantic Ocean from the south up to the north and back again.'],
          ['Overturning', 'Something is turned over. This refers to the vertical turning over of ocean water, a huge amount of ocean surface water flows north and then sinks to return south as deep-water flow.'],
          ['Circulation', 'The large-scale continuous pattern of movement of ocean water. The AMOC flow is complex, but over long timescales, the water does move through a circuit stretching from the Southern Ocean to the Arctic.'],
        ] },
      ] },
    ] },

    /* 6 */ { chapter: 'about', blocks: [
      { t: 'explorer', id: 'report' },
    ] },

    /* 7 */ { chapter: 'what', opener: 'what', blocks: [
      { t: 'fig', id: 'amoc-system' },
    ] },

    /* 8 */ { chapter: 'what', blocks: [
      // the inset is the figure the box text calls "figure x"
      { t: 'box', title: 'Not just one, but many ocean currents', inset: { t: 'placeholder', text: 'figure x' }, blocks: [
        { t: 'p', text: 'The AMOC comprises a multitude of oceanic currents in the Atlantic. These currents operate at different depths, from the ocean surface to 5000 metres depth, and range in size from small swirls and eddies to large currents that travel thousands of kilometres.' },
        { t: 'p', text: 'Some of these currents form circular ‘gyres’ with strong western boundary currents, such as the Gulf Stream, which is a prominent component of the AMOC. Other currents are slower and deeper return flows. Surface currents in the AMOC are predominantly wind-driven, whereas deeper currents are driven by seawater density differences caused by variations in water temperature and salinity.' },
        { t: 'p', text: 'Individual AMOC components, such as the subpolar gyre (see figure x), may respond uniquely to changes in wind, air temperature, freshwater input, and ocean stratification. The many components of the AMOC may therefore evolve differently over timescales ranging from days to decades and centuries.' },
        { t: 'p', text: 'Keeping this regional structure and complexity in mind is essential for understanding the mechanisms and impacts of a changing AMOC. It also helps distinguish abrupt changes in regional components from changes in the AMOC system as a whole.' },
      ] },
      { t: 'takeaways', title: 'Key Takeaways', items: [
        'The AMOC is the collective motion of a large number of upper and lower ocean currents in the Atlantic, forming an ocean scale circulation system that transports water and heat between the South Atlantic and the Arctic Ocean.',
        'For regional climates across North America and Europe, the most important aspect of the AMOC is its northward heat transport and resulting heat release to the atmosphere.',
        'Individual components of the AMOC can change in their own way and respond faster to global warming than the whole AMOC.',
      ] },
    ] },

    /* 9 */ { chapter: 'obs', opener: 'obs', blocks: [
      { t: 'fig', id: 'observing-arrays' },
    ] },

    /* 10 */ { chapter: 'obs', blocks: [
      { t: 'h2', text: 'The challenge to detect long-term changes of the AMOC' },
      { t: 'quote', text: 'To conclusively detect AMOC weakening, a well-funded, coordinated, standardised AMOC observation system must be established alongside improved climate models. These will enable the development of an early warning system and inform targeted adaptation and mitigation action.', source: 'AMOC in Focus Report' },
      { t: 'fig', id: 'variability', width: '58%' },
      { t: 'takeaways', title: 'Key Takeaways', items: [
        'Despite major investments in AMOC observations, our records remain too short to determine whether the small but significant AMOC weakening already detected at the RAPID array reflects a weakening as response to climate change, natural variability, or a combination of both.',
        'In order to detect clear signals of AMOC change, sustained observations are required over the coming decades, coupled with improved ocean and climate models. This will help to build a better understanding of the processes that stabilise or destabilise the AMOC in the past, present and future.',
        'Continued and expanded funding for Atlantic observing systems at multiple latitudes, and research cruises in key deep-water formation regions is therefore essential, as data lost through funding gaps can never be recovered.',
      ] },
    ] },

    /* 11 */ { chapter: 'past', opener: 'past', blocks: [
      { t: 'fig', id: 'storylines-past' },
    ] },

    /* 12 */ { chapter: 'past', blocks: [
      { t: 'h2', text: 'What is causing the AMOC’s instability?' },
      { t: 'quote', text: 'Geological evidence demonstrates that AMOC strength and components can, and have, changed abruptly during periods both warmer and colder than present over the past 450,000 years with major consequences for climate and ecosystems.', source: 'AMOC in Focus Report, Chapter 2' },
      { t: 'fig', id: 'mechanisms', narrow: true },
      { t: 'takeaways', title: 'Our Key Takeaways', items: [
        'The last 8000 years during which human civilization developed and spread across the world were characterized by a remarkably stable AMOC.',
        'Large and rapid changes over the past 100,000+ years demonstrate that the AMOC can undergo substantial shifts from strong to very weak in the real world.',
        'The identification of such abrupt changes in the AMOC as well as the risk of tipping-point behaviour as seen in some climate models, has raised concerns about the possibility of future weakening and instability of the AMOC. This is because the processes and mechanisms we have seen in the past are expected to play out under current climate change.',
      ] },
    ] },

    /* 13 */ { chapter: 'future', opener: 'future', blocks: [] },

    /* 14 */ { chapter: 'future', blocks: [
      { t: 'h2', text: 'Is the AMOC already weakening?' },
      { t: 'fig', id: 'rapid-models' },
      { t: 'quote', text: 'The scientific community is in broad agreement that continued global warming due to human emissions of greenhouse gases will weaken the Atlantic Meridional Overturning Circulation within this century', source: 'AMOC in Focus Report, Chapter 1' },
    ] },

    /* 15 */ { chapter: 'future', blocks: [
      { t: 'h2', text: 'The uncertain origin of the cooling patch' },
      { t: 'fig', id: 'cold-patch' },
    ] },

    /* 16 */ { chapter: 'future', blocks: [
      { t: 'h2', text: 'Two storylines to explain plausible AMOC futures' },
      { t: 'fig', id: 'storylines-future' },
      // Text_v0 has no takeaways for this chapter yet
      { t: 'takeaways', title: 'Key Takeaways', items: [], pending: 'xxxxx' },
    ] },

    /* 17 */ { chapter: 'risks', opener: 'risks', blocks: [
      { t: 'fig', id: 'causal-network' },
    ] },

    /* 18 */ { chapter: 'risks', blocks: [
      { t: 'quote', text: 'A substantial weakening of the AMOC would have widespread consequences - from northern European climate, to Atlantic coast sea levels, to African and Asian monsoon systems - with far-reaching impacts for ecosystems and societies globally. Thus, the evolution of the AMOC is a major concern for climate risk assessment and decision-making.', source: 'AMOC in Focus Report, Chapter 1' },
      { t: 'explorer', id: 'regions' },
    ] },

    /* 19 */ { chapter: 'risks', blocks: [
      { t: 'h2', text: 'A slowdown of the Atlantic’s nutrient stream' },
      { t: 'fig', id: 'ecosystems' },
    ] },

    /* 20 */ { chapter: 'risks', blocks: [
      { t: 'takeaways', title: 'Our Key Takeaways', items: [
        'Our report reinforces that AMOC weakening does not produce a uniform cooling signal, but rather redistributes heat, water and biogeochemical properties across the climate system, generating geographically differentiated impacts whose magnitude generally increases with the degree of AMOC weakening.',
        'The strongest and most consistently identified regional impacts include cooling and altered storminess over the North Atlantic and Europe, shifts in tropical rainfall affecting the Sahel and Asian monsoon regions, contrasting precipitation responses across Amazonia, and dynamic sea-level increases along North Atlantic coastlines.',
        'If the AMOC weakens even moderately, the impacts would be felt not only around the North Atlantic, but also worldwide. The larger the AMOC weakening, the stronger the impacts will be, with most extreme impacts under a substantially weakening AMOC',
        'A substantial weakening of the AMOC would alter the spatial and temporal expression of climate change in the Atlantic Region and beyond.',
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
      { t: 'quote', text: 'Local impacts of AMOC weakening may trigger chain reactions across sectors and regions, posing systemic risks to food security, industrial and critical infrastructure, settlements, health, mobility, global trade and overall security. This will challenge sustainable development worldwide.', source: 'AMOC in Focus Report, Chapter 6' },
      { t: 'takeaways', title: 'Our Key Takeaways', items: [
        'AMOC weakening can alter the magnitude, direction, seasonality and regional distribution of climate change, potentially enhancing or opposing projected changes in temperature, precipitation and other climate components.',
        'We have developed a better understanding of how a weakening of the AMOC will affect our climate. However, we do not fully understand the societal consequences of these climate changes and how they will limit our capacity to adapt.',
        'Impacts and vulnerabilities are expected to be highly differentiated across regions and social groups.',
        'A substantial AMOC weakening can reverse the regional direction of climate change. Measures calibrated to a continuing warming trend, such as cooling-oriented building standards or energy systems planned for declining winter heating demand in Northwestern Europe, may become {g:maladaptation|maladaptive} where winters cool instead.',
        'AMOC weakening requires that the inclusive, integrated, long term planning approaches for climate change increasingly accommodate flexible approaches able to cope with the changes in direction and magnitude of climate impacts, compounding and cascading risks, as well as inequity and socially differentiated vulnerability patterns.',
      ] },
    ] },

    /* 25 */ { type: 'back' },
  ],

  /* ------------------------------------------------------------------------
     EXPLORERS: one component, three uses (report, regions, cities). Each has tabs; each tab has rows.
     A row may carry a tag (e.g. reinforces / opposes) shown as a label,
     and `items` (a list) instead of `text`. A tab's `title` replaces its
     label as the panel heading. A legend shows only if the tags have `text`.
     ------------------------------------------------------------------------ */
  explorers: {
    /* the report overview chart in Page_Structure_v0.pptx, word for word */
    report: {
      title: 'Summary for Policy Maker',
      tabLabel: 'Chapter',
      tabs: [
        { label: 'Chapter 1', title: 'The Future of the Atlantic Ocean Circulation Matters to All of Us', rows: [
          { label: 'Key Content', items: ['What is the AMOC?', 'Definitions and concepts', 'Myths about the Gulf Stream & the AMOC', 'Reasons for concern that AMOC may become unstable', 'Known unknowns'] },
          { label: 'What has been done for the first time?', text: 'First assessment of how a moderately and substantially weakened AMOC future may affect the world.' },
        ] },
        { label: 'Chapter 2', title: 'State of the AMOC', rows: [
          { label: 'Key Content', items: ['AMOC drivers', 'AMOC observations', 'Measured fluctuations', 'Causes and Impacts of AMOC Variability', 'Uncertainty and observational gaps', 'AMOC in the past (Reconstructions)'] },
          { label: 'What has been done for the first time?', text: 'Authors quantify natural AMOC variability across interannual to millennial timescales based on evidence from observations, reanalyses, and climate models and evaluate whether a weakening signal as response to climate change is emerging.' },
        ] },
        { label: 'Chapter 3', title: 'The Future of the AMOC', rows: [
          { label: 'Key Content', items: ['IPCC analysis and projections', 'Climate model projections', 'Expected regional AMOC changes', 'Confidence and uncertainty in AMOC projections and predictions', 'AMOC storylines'] },
          { label: 'What has been done for the first time?', text: 'Authors synthesise evidence from climate model projections from the Sixth Coupled Model Intercomparison Project (CMIP6), process studies, and observational constraints, to provide an updated assessment of how AMOC may evolve in the future.' },
        ] },
        { label: 'Chapter 4', title: 'Are we approaching an AMOC tipping point?', rows: [
          { label: 'Key Content', items: ['What is a tipping point?', 'AMOC and tipping point risks', 'A risk-based assessment'] },
          { label: 'What has been done for the first time?', text: 'This chapter assesses AMOC tipping risk by integrating conceptual theory, climate-model simulations, paleoclimate evidence, and observations.' },
        ] },
        { label: 'Chapter 5', title: 'Global impacts and risks of a weakened AMOC in projections of future anthropogenic climate change', rows: [
          { label: 'Key Content', items: ['Lines of evidence & new analysis', 'Impacts & risks of AMOC weakening on the atmosphere, the cryosphere, the ocean & ecosystems', 'implications for humans'] },
          { label: 'What has been done for the first time?', text: 'This chapter assesses the impacts and risks of an AMOC weakening using multiple lines of evidence, including idealized freshwater forcing experiments, climate model projections, geological climate data, and a new analysis of Coupled Model Intercomparison Project Phase 6 (CMIP6) simulations. Authors frame their assessment around physically plausible storylines spanning moderate to substantial AMOC weakening during the 21st century.' },
        ] },
        { label: 'Chapter 6', title: 'AMOC weakening: Societal risks and responses under uncertainty', rows: [
          { label: 'Key Content', items: ['Societal impacts of AMOC weakening', 'Implications of cascading AMOC risks', 'Prospects for climate resilient development under different AMOC futures', 'Key response options and the way forward'] },
          { label: 'What has been done for the first time?', text: 'This chapter considers the implications of AMOC-related risks for regions and systems for mitigation, adaptation, equity and governance. Authors pay particular attention to decision-making under deep uncertainty, adaptation limits and the need to preserve future response options.' },
        ] },
      ],
    },

    /* the regions table of Text_v0.docx ("Elviras new table"), word for word */
    regions: {
      title: 'What impact will an AMOC weakening have on your home region?',
      intro: 'Our author teams have assessed impacts of a weakening AMOC across regions, time periods and our two storylines – moderate versus substantial weakening.',
      tabLabel: 'Region',
      tags: {
        opposes: { label: 'OPPOSES' },
        reinforces: { label: 'REINFORCES' },
      },
      note: 'Temperature rates as °C per °C of global warming compared to baseline 1950-2000 (Medium confidence). Rainfall (Low to Medium confidence): mm day⁻¹ per °C of global warming compared to baseline of 1950-2000. Sea level rise (Medium confidence for direction, Low confidence for magnitude). Sea ice, snow, frost and permafrost (Medium confidence).',
      tabs: [
        { label: 'Arctic', rows: [
          { label: 'Temperature', tag: 'opposes', text: 'Reduced warming rate where more sea ice survives' },
          { label: 'Sea level rise', tag: 'reinforces', text: 'Additional rise in the Arctic and North Atlantic' },
          { label: 'Sea ice, snow, frost and permafrost', tag: 'opposes', text: 'Slower sea-ice loss; delayed ice-free summers; slower permafrost thaw and organic carbon loss' },
        ] },
        { label: 'Subpolar North Atlantic', rows: [
          { label: 'Temperature', tag: 'opposes', text: 'Cooling rate (-0.24°C) in winter (D,J,F) cancels global warming trend resulting in net winter cooling. Reduced warming rate (0.04°C) in summer (J,J,A)' },
          { label: 'Sea level rise', tag: 'reinforces', text: 'Small additional rise by 2100 but larger beyond 2100' },
          { label: 'Sea ice, snow, frost and permafrost', tag: 'opposes', text: 'Expansion of (winter?) sea ice extent and slower loss of winter sea ice in the Labrador and Nordic Seas' },
        ] },
        { label: 'Northern and northwestern Europe', rows: [
          { label: 'Temperature', tag: 'opposes', text: 'Reduced rates of warming during winter (D,J,F) in N (0.62°C) and NW Europe and in summer (J,J,A) in NW Europe' },
          { label: 'Sea level rise', tag: 'reinforces', text: 'Additional rise along the North Sea, English east coast with higher storm surges on UK West coast' },
          { label: 'Sea ice, snow, frost and permafrost', tag: 'opposes', text: 'Longer snow cover, more frost days' },
        ] },
        { label: 'Central and southern Europe', rows: [
          { label: 'Temperature', tag: 'opposes', text: 'Reduced winter (D,J,F) warming rate' },
        ] },
        { label: 'North America', rows: [
          { label: 'Temperature', tag: 'reinforces', text: 'Enhanced summer (J,J,A) warming rate in Northern North America' },
          { label: 'Sea level rise', tag: 'reinforces', text: 'US East Coast: additional rise and more frequent coastal flooding' },
        ] },
        { label: 'West and Central Africa', rows: [
          { label: 'Temperature', tag: 'reinforces', text: 'Enhanced D,J,F and J,J,A warming rates in C Africa and enhanced J,J,A warming rate in W Africa' },
          { label: 'Rainfall', tag: 'opposes', text: 'Drier monsoon J,J,A (−0.14 mm day⁻¹). Projected wetting turns to drying; shorter wet season' },
        ] },
        { label: 'South Asia', rows: [
          { label: 'Temperature', tag: 'reinforces', text: 'Enhanced J,J,A warming rates in India' },
          { label: 'Rainfall', tag: 'opposes', text: 'Drier monsoon J,J,A (−0.08 mm day⁻¹)\nshorter wet season' },
        ] },
        { label: 'South America', rows: [
          { label: 'Rainfall', tag: 'opposes', text: 'J,J,A Wetter monsoon (+0.05 mm day⁻¹) and N. South America (+0.05 mm day⁻¹)\nLess severe dry season over much of the Amazon, mixed changes in northern Amazon' },
        ] },
        { label: 'Southern Ocean', rows: [
          { label: 'Temperature', tag: 'reinforces', text: 'E. Southern Ocean enhanced winter (J,J,A) warming rate' },
          { label: 'Sea ice, snow, frost and permafrost', tag: 'reinforces', text: 'Enhanced Antarctic sea ice loss' },
        ] },
      ],
    },

    /* Table 2 of Text_v0.docx, under the heading and first sentences of its box */
    cities: {
      title: 'How will a weakening AMOC affect life in urban areas?',
      intro: 'Cities and settlements, along with their associated infrastructure networks (transport, energy, water, etc.), are central to human life, health, and well-being. However, they are also vulnerable to changing climate components.',
      tabLabel: 'System function',
      columns: true,
      note: 'Projected impacts should be viewed as plausible directional impacts, instead of quantitative projections on how urban systems and the built environment will be affected by AMOC weakening.',
      tabs: [
        { label: 'Flood safety and coastal protection', rows: [
          { label: 'Moderate weakening', text: 'sea-level rise, storm surges and extreme precipitation increase the flooding risk in many urban areas, broadly in line with climate change projections. AMOC weakening may moderately contribute to additional dynamic sea level rise along parts of the North Atlantic coast, thereby putting increasing demands on coastal protection and water drainage capacity.' },
          { label: 'Substantial weakening', text: 'Additional dynamic sea-level rise along parts of the North Atlantic, particularly the US East Coast and North Sea coast, could challenge existing protection standards. Changes in Euro-Atlantic storm tracks and storm surges may further modify coastal flood hazards, while interactions with riverine and pluvial flooding could compound risk to infrastructure and disrupt essential urban functions, particularly in densely populated low-lying areas.' },
        ] },
        { label: 'Buildings and housing', rows: [
          { label: 'Moderate weakening', text: 'Buildings are exposed to increasing temperature and precipitation extremes associated with ongoing climate change. In northern Europe, reduced winter warming (Chapter 5; Table 6.1), may require maintaining cold weather and heating requirements.' },
          { label: 'Substantial weakening', text: 'Reduced winter warming and, under some projections, regional cooling in northern and northwestern Europe, together with more frost days and longer snow cover, could increase cold-related stress on buildings and infrastructure. Changes in winter storminess and coastal flooding may further increase damage risks, potentially requiring adjustments to building standards and maintenance.' },
        ] },
        { label: 'Connection to transport networks', rows: [
          { label: 'Moderate weakening', text: 'Roads, public transport and railways remain vulnerable to climate extremes linked to climate change. In northern Europe, reduced warming increases the risk for cold or snow-related disruptions relative to a warmer future.' },
          { label: 'Substantial weakening', text: 'Reduced winter warming, more frost days and longer snow cover in northern and northwestern Europe could increase cold- and snow-related transport disruptions relative to a warmer future. Changes in winter storm tracks and additional coastal flooding could further affect roads, railways, ports and other critical transport networks, potentially disrupting access to hospitals, schools and emergency services.' },
        ] },
        { label: 'Water drainage and sewage systems', rows: [
          { label: 'Moderate weakening', text: 'Extreme rain episodes may stress drainage and sewage systems. Regional dry spells stresses sustainable water management' },
          { label: 'Substantial weakening', text: 'Regionally differentiated precipitation patterns, including drier summers in northern and northwestern Europe, could alter drainage and wastewater management requirements. Additional dynamic sea-level rise and storm surges may increase drainage constraints and the risk of sewer flooding in vulnerable coastal settlements. Frequent frost conditions could also increase risks to water and sewage infrastructure where systems are insufficiently isolated.' },
        ] },
        { label: 'Drinking water supply', rows: [
          { label: 'Moderate weakening', text: 'Changes in precipitation and prolonged dry spells affect the availability of clean and freshwater. AMOC weakening may cause regional shifts in these risks to sustainable water management.' },
          { label: 'Substantial weakening', text: 'Reduced summer precipitation and increased seasonal drought in parts of northern and northwestern Europe, together with weakened monsoon rainfall in West Africa and South Asia, could increase pressure on freshwater availability and competition between urban, agricultural, energy and ecosystem water demands. Additional dynamic sea-level rise may increase saltwater intrusion risks, while more frequent frost conditions could affect water supply infrastructure in northern regions.' },
        ] },
        { label: 'Energy demand', rows: [
          { label: 'Moderate weakening', text: 'Conventional climate change will reduce heating demand and increase cooling demand. In north/northwestern Europe, a moderate offset of this warming trend results in a prolonged heating demand during the cold months.' },
          { label: 'Substantial weakening', text: 'Substantial AMOC weakening could strongly reduce winter warming in northern and northwestern Europe and, under some conditions, produce regional cooling and more frequent cold extremes. This could increase winter heating demand and require greater protection against cold-related infrastructure failures. Elsewhere, temperature responses differ, with enhanced warming in parts of North America and tropical regions, potentially increasing cooling demand.' },
        ] },
        { label: 'Health, livelihoods and equity', rows: [
          { label: 'Moderate weakening', text: 'Inequalities in housing standards, access to infrastructure, and poor adaptive capacity makes low-income households and marginalised social groups vulnerable to climate driven disruptions to critical urban infrastructure and services' },
          { label: 'Substantial weakening', text: 'Regionally differentiated changes in temperature, drought and coastal flooding could exacerbate existing urban inequalities through increased heating or cooling costs, water insecurity, infrastructure damage and disruptions to essential services. Low-income households and marginalised groups may face disproportionate impacts because of inadequate housing, limited financial resources and dependence on shared infrastructure.' },
        ] },
        { label: 'Accessibility to urban services', rows: [
          { label: 'Moderate weakening', text: 'Climate change related disruptions to urban services are increasing and have the capacity to propagate across systems. Moderate weakening might alter the frequency or regional expression of climate hazards.' },
          { label: 'Substantial weakening', text: 'Simultaneous, repeated or prolonged climate extremes could result in cascading failures across interconnected systems, including through responses such as water rationing or load-shedding whose burdens fall unevenly across households. Such disruptions could compromise access to healthcare, emergency services and other essential urban functions, particularly where infrastructure redundancy and adaptive capacity are limited.' },
        ] },
      ],
    },
  },
};
