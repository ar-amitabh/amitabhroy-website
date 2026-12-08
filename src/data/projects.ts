export type ProjectCategory =
  | 'Architecture'
  | 'Urban Planning'
  | 'Landscape'
  | 'Research'
  | 'Competitions';

export interface PortfolioProject {
  slug: string;
  title: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  year: string;
  location: string;
  role: string;
  status: string;
  image: string;
  imageAlt: string;
  aspectRatio: '16/9' | '3/2';
  overview: string;
  keyFacts: { label: string; value: string }[];
  context: string;
  concept: string;
  process: string;
  finalDesign: string;
  impact: string;
  tags: string[];
  galleryImages?: { src: string; caption: string; alt: string; width: number; height: number }[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'rangpur-hi-tech-park',
    title: 'Human-Centred Hi-Tech Park, Rangpur',
    category: 'Architecture',
    categories: ['Architecture', 'Landscape', 'Research'],
    year: '2021 · Rev. 2026',
    location: 'Khalishakuri, Rangpur',
    role: 'B.Arch Thesis · Lead Designer & Researcher',
    status: 'Academic Proposal · Published on Zenodo',
    image: '/hi-tech-park-rangpur-aerial-masterplan.webp',
    imageAlt:
      'Aerial rendering of the proposed Rangpur Hi-Tech Park: building blocks linked by walkways beside a pond, with courtyards, perimeter roads and dense planting',
    aspectRatio: '16/9',
    overview:
      'An 8.59-acre technology campus proposal in northern Bangladesh that replaces the conventional deep-plan glass office tower with four narrower, climate-responsive building blocks arranged around a shaded central courtyard (uthan) and rainwater retention pond.',
    keyFacts: [
      { label: 'Site area', value: '8.59 Acres' },
      { label: 'Survey sample', value: 'n = 30 IT/ITES' },
      { label: 'Spatial strategy', value: '4 Blocks + Courtyard' },
      { label: 'DOI', value: '10.5281/zenodo.23915357' },
    ],
    context:
      'Located at Khalishakuri, Topodhan in Rangpur, the site contains existing mature jackfruit, mango, lemon and banana trees and experiences warm pre-monsoon heat, heavy monsoon rain and cool northern winter winds. A survey of 30 IT/ITES professionals revealed that light, ventilation and greenery scored lowest in existing offices (2.93 / 5.00).',
    concept:
      'Guided by an 18-attribute human-centred design framework, the massing breaks the programme into shallow floor plates along an east-west axis so workstations remain close to daylight, natural views and cross-ventilation routes.',
    process:
      'Translated employee survey priorities (26.7% ventilation and thermal comfort; 26.7% green views) into a criteria matrix, testing solar orientation, vertical west louvers, deep horizontal overhangs and courtyard microclimate zoning.',
    finalDesign:
      'Four interconnected blocks frame a shaded central courtyard and stormwater pond, linked by semi-outdoor verandahs, planted terraces and quiet focus zones alongside collaborative studios.',
    impact:
      'Demonstrates how user-survey evidence and traditional Bengali courtyard intelligence can shape contemporary technology infrastructure in Bangladesh, paired with a post-occupancy evaluation protocol.',
    tags: ['Workplace Architecture', 'Biophilic Design', 'Thesis Research'],
    galleryImages: [
      {
        src: '/research/figures/proposed-masterplan-1536.webp',
        width: 1536,
        height: 1024,
        caption: 'Masterplan · Four blocks around central courtyard and retention pond',
        alt: 'Masterplan drawing showing four building blocks around a central planted courtyard at Rangpur Hi-Tech Park',
      },
      {
        src: '/research/figures/ground-floor-plan-1024.webp',
        width: 849,
        height: 530,
        caption: 'Ground floor plan · Courtyard at the centre, shallow plates to daylight',
        alt: 'Rendered ground floor plan of the Hi-Tech Park with four blocks around a central courtyard and pond',
      },
      {
        src: '/research/figures/longitudinal-section-v2-1536.webp',
        width: 1536,
        height: 768,
        caption: 'Longitudinal section · Daylight and cross-ventilation through every floor',
        alt: 'Longitudinal section render of the Hi-Tech Park blocks showing workspaces, gathering spaces and planted roofs',
      },
      {
        src: '/hi-tech-park-north-elevation-1536.webp',
        caption: 'North elevation',
        alt: 'Campus buildings seen from the north: brick blocks, a white seven-storey block with planted terraces and a glazed pavilion',
        width: 1536,
        height: 330,
      },
      {
        src: '/hi-tech-park-south-elevation-1536.webp',
        caption: 'South elevation',
        alt: 'Campus buildings seen from the south: a white block with deep planted terraces between two lower brick-coloured blocks',
        width: 1536,
        height: 302,
      },
      {
        src: '/hi-tech-park-east-elevation-1536.webp',
        caption: 'East elevation',
        alt: 'Campus buildings seen from the east: brick blocks with balconies and louvres, planted terraces and street trees',
        width: 1536,
        height: 397,
      },
      {
        src: '/hi-tech-park-administrative-block-view-1536.webp',
        caption: 'View from the administrative block',
        alt: 'Rendered view from the administrative block: a concrete and glass office building with a deep roof, planted terraces, a bridge walkway and a courtyard with trees',
        width: 1536,
        height: 864,
      },
      {
        src: '/hi-tech-park-interconnected-spaces-1536.webp',
        caption: 'Visually interconnected spaces',
        alt: 'Rendered view of stacked office floors opening onto planted terraces, with people working and meeting in spaces visible to one another',
        width: 1536,
        height: 865,
      },
      {
        src: '/research/figures/courtyard-gathering-space-1536.webp',
        width: 1536,
        height: 864,
        caption: 'Courtyard section · Shared outdoor gathering and microclimate cooling',
        alt: 'Courtyard gathering space rendering with mature trees, water edge and shaded walkways',
      },
      {
        src: '/research/figures/biophilic-environment-1536.webp',
        width: 1440,
        height: 810,
        caption: 'Workstation environment · Daylight, planted terraces and visual relief',
        alt: 'Biophilic office interior and terrace with daylight and greenery views',
      },
      {
        src: '/research/figures/natural-view-green-lens-1536.webp',
        width: 1536,
        height: 1018,
        caption: 'Green lens · Framing existing site vegetation from interior circulation',
        alt: 'Architectural frame looking out onto mature trees and landscape',
      },
    ],
  },
  {
    slug: '500-bed-hospital-design',
    title: '500 Bed Medical College & Hospital',
    category: 'Architecture',
    categories: ['Architecture', 'Landscape'],
    year: '2019',
    location: 'Manikganj, Bangladesh',
    role: 'Zoning, courtyard design, sections',
    status: 'Studio Proposal · Level 5, Semester I',
    image: '/hospital-500-bed-manikganj-aerial.webp',
    imageAlt:
      'Aerial view of the 500-bed medical college and hospital proposal: brick and concrete blocks around a circular water court crossed by a bridge',
    aspectRatio: '16/9',
    overview:
      'A 500-bed medical college and hospital proposal in Manikganj, organised around courtyards instead of corridors, with cross-ventilated wards, daylight-oriented rooms and passive thermal design.',
    keyFacts: [
      { label: 'Capacity', value: '500 Beds' },
      { label: 'Core strategy', value: 'Courtyards, not corridors' },
      { label: 'Climate', value: 'Cross ventilation and daylight' },
      { label: 'Tools', value: 'AutoCAD · ArchiCAD · Lumion' },
    ],
    context:
      'The project starts from one question: if patients can see nature, do they recover better? Ulrich (Science, 1984) found that surgery patients with a view of trees stayed 7.96 days, against 8.70 days for matched patients facing a brick wall.',
    concept:
      'Courtyards, not corridors: every ward is arranged around a green outlook, organised on one site plan.',
    process:
      'Zoning, courtyard design and section studies, drawn in AutoCAD and ArchiCAD and visualised in Lumion.',
    finalDesign:
      'Cross-ventilated wards, daylight-oriented rooms and passive thermal design. Courtyards carry airflow and give filtered daylight to rooms and corridors, and local materials reduce cost and energy.',
    impact:
      'A studio scheme: the daylight and ventilation claims are uncalibrated, and no simulation was run.',
    tags: ['Healthcare', 'Healing Spaces', 'Passive Cooling'],
    galleryImages: [
      {
        src: '/hospital-500-bed-north-elevation.webp',
        caption: 'North elevation, Manikganj Medical College & Hospital',
        alt: 'North elevation drawing of the 500 bed medical college and hospital in Manikganj: five-storey blocks with glazed stair towers, a tall central entrance opening and a lower two-storey building',
        width: 2048,
        height: 417,
      },
      {
        src: '/hospital-500-bed-west-elevation.webp',
        caption: 'West elevation, Manikganj Medical College & Hospital',
        alt: 'West elevation drawing of the 500 bed medical college and hospital in Manikganj: blocks joined by open corridors above a drive-through, with brick towers and planted balconies',
        width: 2048,
        height: 421,
      },
    ],
  },
  {
    slug: 'sundar-bari-climate-housing',
    title: 'Sundar Bari: A Courtyard House for the Coast',
    category: 'Competitions',
    categories: ['Competitions', 'Architecture', 'Landscape'],
    year: '2020',
    location: 'Coastal Bangladesh',
    role: 'Concept, spatial zoning',
    status: 'Group Competition Entry · 2020',
    image: '/sundar-bari-climate-housing-competition.jpg',
    imageAlt:
      'View from a bamboo-framed space over the Sundar Bari homestead, with cattle shelter, pond and planting',
    aspectRatio: '3/2',
    overview:
      'A competition entry for a courtyard house on the coast of the Bay of Bengal, organised as three yards: a planted front, a shaded central courtyard and a permeable back.',
    keyFacts: [
      { label: 'Competition', value: 'SEARCH International Student Design Competition 2020' },
      { label: 'Typology', value: 'Coastal courtyard house' },
      { label: 'Strategy', value: 'Three yards' },
    ],
    context:
      'How can a house live with water, both a blessing and a curse, on the coast?',
    concept:
      'Village layouts blended with Vastu Shastra, with layered public, semi-public and private spaces.',
    process:
      'A group entry to the SEARCH International Student Design Competition 2020. My part was concept and spatial zoning.',
    finalDesign:
      'Three yards: a vegetated front, a shaded central courtyard open to the sky for daily activities, and a permeable back linking house, farmland and pond.',
    impact:
      'Received a mention for participation; no place was awarded.',
    tags: ['Competition', 'Courtyard House', 'Coastal Housing'],
  },
  {
    slug: 'renewal-of-public-realm-dinajpur',
    title: 'Renewal of Public Realm, Old Dinajpur',
    category: 'Urban Planning',
    categories: ['Urban Planning', 'Landscape'],
    year: '2018',
    location: 'Dinajpur, Bangladesh',
    role: 'Site study, urban zoning, streetscape',
    status: 'Group Studio Proposal · Level 4, Semester I',
    image: '/dinajpur-public-realm-urban-design.jpg',
    imageAlt:
      'Dinajpur urban study board: land-use map, land-use charts and proposed interventions plan',
    aspectRatio: '16/9',
    overview:
      'A studio proposal for the historic core of Dinajpur: heritage-first zoning, pedestrian circulation and active streets, plazas and riverfront.',
    keyFacts: [
      { label: 'Heritage buildings surveyed', value: '17' },
      { label: 'Old buildings', value: 'About 100 on the CS map, 38 in 2017' },
      { label: 'Strategy', value: 'Heritage-first zoning' },
      { label: 'Tools', value: 'ArcGIS Pro · AutoCAD · SketchUp' },
    ],
    context:
      'About 100 old buildings appear on the CS map; only 38 survived in 2017. Streets were congested with vehicles and vendors, and no heritage law was enforced.',
    concept:
      'How can a historic core support daily public life while protecting cultural heritage? Through heritage-first zoning, pedestrian circulation, waterfronts, shaded seating, markets and festivals.',
    process:
      'Group studio work: 17 heritage buildings were surveyed and the core was studied before designing, using ArcGIS Pro, AutoCAD and SketchUp.',
    finalDesign:
      'Streets, plazas and riverfront become active places, with a tourist loop, a canal-side market and a redeveloped Chawk Bazar. Old buildings are preserved and heavy vehicles are restricted in the old core. The bazar is developed with local materials, permanent space and facilities.',
    impact:
      'A studio proposal: the buildings were surveyed visually, not structurally, and nothing was built.',
    tags: ['Urban Design', 'Heritage Conservation', 'Public Realm'],
    galleryImages: [
      {
        src: '/old-dinajpur-land-use-map.webp',
        caption: 'Land use map of the historic core',
        alt: 'Land use map of Old Dinajpur showing residence, mixed use, commercial, shop, amenity and heritage plots, the road network and the canal',
        width: 1536,
        height: 1024,
      },
      {
        src: '/old-dinajpur-problem-tree.webp',
        caption: 'Problem tree: why the historic core no longer works as a public place',
        alt: 'Problem tree for Old Dinajpur. Roots: no enforced heritage rules, rising land value, heavy vehicles and low awareness. Branches: lost old buildings, congested streets, fragmented fabric and neglected canal side',
        width: 1674,
        height: 512,
      },
      {
        src: '/old-dinajpur-street-proposal.webp',
        caption: 'Proposal for the old core: old buildings preserved and heavy vehicles restricted',
        alt: 'Street view of the proposal for Old Dinajpur: restored brick and arcaded buildings, shaded footpaths and people walking on a street free of heavy vehicles',
        width: 1600,
        height: 900,
      },
      {
        src: '/old-dinajpur-chawk-bazar.webp',
        caption: 'Chawk Bazar proposal: local materials and permanent space with facilities',
        alt: 'Proposed Chawk Bazar: brick and concrete market stalls with timber ceilings and perforated brick screens along a paved, tree-shaded walkway',
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    slug: 'hstu-residential-complex',
    title: 'Residential Complex for HSTU Employee',
    category: 'Architecture',
    categories: ['Architecture', 'Landscape'],
    year: '2018',
    location: 'Dinajpur, Bangladesh',
    role: 'Massing, unit layouts, models',
    status: 'Group Studio Proposal · Level 4, Semester II',
    image: '/hstu-residential-complex-aerial.webp',
    imageAlt:
      'Aerial view of the HSTU residential complex: branching apartment clusters around a playing field, with planting, a pond and perimeter roads',
    aspectRatio: '16/9',
    overview:
      'A courtyard housing proposal for the employees of HSTU, Dinajpur: four home types of 1,200 to 2,200 sq ft, each arranged around a double-height courtyard.',
    keyFacts: [
      { label: 'Employees', value: '787' },
      { label: 'Families needing a home', value: '350' },
      { label: 'Home types', value: 'Four, 1,200 to 2,200 sq ft' },
      { label: 'Model', value: 'Member-funded co-operative' },
    ],
    context:
      'A survey of HSTU employees found that 60% live outside the campus and that quarters take 40% of salary. Of 787 employees, 350 families need a home. Demand is highest for the 1,700 sq ft home (32%), then the 1,400 sq ft home (28%).',
    concept:
      'How can the traditional Bangladeshi courtyard be reinvented for a multi-storey block? The courtyard is stacked vertically, so daylight and air reach each home while privacy and connection are kept.',
    process:
      'Group studio work moving from campus research to four homes. My part was massing, unit layouts and models, using AutoCAD, SketchUp and Lumion.',
    finalDesign:
      'Four home types around double-height courtyards, with shared terraces and green edges. A space shared and owned in common gives the smallest home the same social life as the largest.',
    impact:
      'A studio proposal: the co-operative was never formed, and the costs are student estimates, not a developer’s quotation.',
    tags: ['Housing', 'Courtyard Living', 'Co-operative'],
    galleryImages: [
      {
        src: '/hstu-ground-floor-plan.webp',
        caption: 'Ground floor plan of the residential complex',
        alt: 'Ground floor plan of the HSTU residential complex: six branching apartment clusters, shared green spaces, a pond, community buildings and a perimeter road',
        width: 1394,
        height: 1024,
      },
      {
        src: '/hstu-typical-floor-1200-sqft.webp',
        caption: 'Typical residential floor: units of about 1,200 sq ft',
        alt: 'Typical floor plan of the HSTU residential complex with eight units of about 1,200 sq ft linked by walkways around a central court',
        width: 1238,
        height: 783,
      },
      {
        src: '/hstu-typical-floor-1400-sqft.webp',
        caption: 'Typical residential floor: units of about 1,400 sq ft',
        alt: 'Typical floor plan of the HSTU residential complex with eight units of about 1,400 sq ft linked by walkways around a central court',
        width: 1386,
        height: 837,
      },
      {
        src: '/hstu-typical-floor-2200-sqft.webp',
        caption: 'Typical residential floor: units of about 2,200 sq ft',
        alt: 'Typical floor plan of the HSTU residential complex with eight units of about 2,200 sq ft linked by walkways around a central court',
        width: 1215,
        height: 847,
      },
      {
        src: '/hstu-block-cross-section.webp',
        caption: 'Cross section through a residential block, with shared walkways and stairs around the central court',
        alt: 'Cross section drawing of an eight-storey residential block with apartments on both sides, open walkways and stairs around a central court, and landscaped ground',
        width: 2048,
        height: 592,
      },
    ],
  },
  {
    slug: 'skf-commercial-office-visualization',
    title: 'SK+F Commercial Workplace Visualization',
    category: 'Architecture',
    categories: ['Architecture'],
    year: '2019',
    location: 'Dhaka, Bangladesh',
    role: 'Architectural Intern · Sthapotik',
    status: 'Professional Practice',
    image: '/skf-office-commercial-3d-rendering.jpg',
    imageAlt:
      'Interior architectural visualization of the SK+F office showing warm timber baffles, daylight integration and collaborative work zones',
    aspectRatio: '3/2',
    overview:
      'Architectural visualization and material study completed during professional internship at Sthapotik in Dhaka, exploring warm acoustic timber ceilings, balanced task lighting and collaborative workplace zoning.',
    keyFacts: [
      { label: 'Studio', value: 'Sthapotik, Dhaka' },
      { label: 'Role', value: 'Intern Architect' },
      { label: 'Focus', value: 'Interior Spatial Quality & Lighting' },
      { label: 'Year', value: '2019' },
    ],
    context:
      'Developed during professional training in Dhaka to test material palettes, ceiling acoustics and lighting distribution prior to construction documentation.',
    concept:
      'Uses warm natural textures and articulated ceiling planes to humanize a contemporary corporate floor plate.',
    process:
      'Built detailed 3D spatial models and physically based lighting studies to evaluate glare control and visual warmth.',
    finalDesign:
      'Delivered presentation renders and material schedules that guided client decision-making.',
    impact:
      'Strengthened practical fluency in translating architectural drawings into tactile spatial experiences.',
    tags: ['Workplace', 'Professional Practice', 'Spatial Visualization'],
  },
];
