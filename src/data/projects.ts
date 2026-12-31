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
  seoTitle?: string;
  seoDescription?: string;
  galleryImages?: { group?: string; src: string; caption: string; alt: string; width: number; height: number }[];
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
      { label: 'Programme', value: '28,147 m² · 200 employees' },
      { label: 'DOI', value: '10.5281/zenodo.23915357' },
    ],
    context:
      'Located at Khalishakuri, Topodhan in Rangpur, the site holds mature jackfruit, mango, lemon and banana trees and meets pre-monsoon heat, monsoon rain and cool northern winter winds. A survey of 30 IT/ITES employees from 9 companies reported back or neck pain (86.7%), eye strain (80.0%) and stress (76.7%). Light, ventilation and greenery in existing offices rated lowest, 2.93 out of 5.',
    concept:
      'Guided by an 18-attribute human-centred design framework, the massing breaks the programme into shallow floor plates along an east-west axis so workstations remain close to daylight, natural views and cross-ventilation routes.',
    process:
      'Translated employee survey priorities (26.7% ventilation and thermal comfort; 26.7% green views) into a criteria matrix, testing solar orientation, vertical west louvers, deep horizontal overhangs and courtyard microclimate zoning.',
    finalDesign:
      'Interconnected blocks frame a shaded central courtyard and stormwater pond, linked by semi-outdoor verandahs, a skybridge and planted terraces, with quiet focus zones beside collaborative studios. Eighteen design attributes cover the physical, social and psychological needs of employees.',
    impact:
      'The thesis offers a reusable human-centred framework for workplace and Hi-Tech Park design in Bangladesh, paired with a post-occupancy evaluation protocol. Its limit: the survey is small and not representative, and ratings of the proposal measure expectation, not experience.',
    seoTitle: 'Rangpur Hi-Tech Park: Human-Centred Design Thesis',
    seoDescription: 'B.Arch thesis for a human-centred Hi-Tech Park in Rangpur, Bangladesh: masterplan, sections and biophilic, daylit workspaces. DOI published.',
    tags: ['Workplace Architecture', 'Biophilic Design', 'Thesis Research'],
    galleryImages: [
      {
        group: 'Site and concept',
        src: '/hi-tech-park/rangpur-site-sun-path-wind-diagram-1536.webp',
        width: 1536,
        height: 955,
        caption: 'Site analysis: sun path and south-west summer wind at Khalishakuri, Rangpur',
        alt: 'Sun path and wind flow diagram of the proposed Hi-Tech Park site in Rangpur with roads, water bodies and existing vegetation',
      },
      {
        group: 'Site and concept',
        src: '/hi-tech-park/hi-tech-park-form-generation-1536.webp',
        width: 1536,
        height: 1024,
        caption: 'Form generation: from three functions to one campus around water',
        alt: 'Seven-step form generation sketches: administration, public and core blocks arranged around landscape and water',
      },
      {
        group: 'Plans',
        src: '/research/figures/proposed-masterplan-1536.webp',
        width: 1536,
        height: 1024,
        caption: 'Proposed masterplan: building blocks around the central landscape and retention pond',
        alt: 'Masterplan drawing showing four building blocks around a central planted courtyard at Rangpur Hi-Tech Park',
      },
      {
        group: 'Plans',
        src: '/hi-tech-park/hi-tech-park-ground-floor-plan-1536.webp',
        width: 1536,
        height: 959,
        caption: 'Ground floor plan: courtyards at the centre and shallow plates for daylight',
        alt: 'Rendered ground floor plan of the Rangpur Hi-Tech Park with building blocks around a central courtyard and pond',
      },
      {
        group: 'Sections and elevations',
        src: '/research/figures/longitudinal-section-v2-1536.webp',
        width: 1536,
        height: 768,
        caption: 'Longitudinal section: daylight and cross-ventilation through every floor',
        alt: 'Longitudinal section render of the Hi-Tech Park blocks showing workspaces, gathering spaces and planted roofs',
      },
      {
        group: 'Sections and elevations',
        src: '/hi-tech-park/hi-tech-park-rentable-workspace-section-1536.webp',
        width: 1536,
        height: 768,
        caption: 'Rentable workspace section: gathering spaces, planted voids and offices',
        alt: 'Section through the rentable workspace block showing social gathering space, biophilic voids and office floors',
      },
      {
        group: 'Sections and elevations',
        src: '/hi-tech-park/hi-tech-park-north-elevation-drawing-1536.webp',
        width: 1536,
        height: 394,
        caption: 'North elevation',
        alt: 'North elevation drawing of Rangpur Hi-Tech Park: a tall central block with planted terraces between two lower blocks joined by a covered walkway',
      },
      {
        group: 'Sections and elevations',
        src: '/hi-tech-park/hi-tech-park-south-elevation-drawing-1536.webp',
        width: 1536,
        height: 409,
        caption: 'South elevation',
        alt: 'South elevation drawing of Rangpur Hi-Tech Park: a central block with deep planted terraces and vertical louvre slots between lower buildings',
      },
      {
        group: 'Sections and elevations',
        src: '/hi-tech-park/hi-tech-park-east-elevation-drawing-1536.webp',
        width: 1536,
        height: 448,
        caption: 'East elevation',
        alt: 'East elevation drawing of Rangpur Hi-Tech Park: stepped blocks with balconies and planting beside a low wing with a louvred tower',
      },
      {
        group: 'Sections and elevations',
        src: '/hi-tech-park/hi-tech-park-west-elevation-drawing-1536.webp',
        width: 1536,
        height: 524,
        caption: 'West elevation',
        alt: 'West elevation drawing of Rangpur Hi-Tech Park: a screened block, a glazed link with triangular bracing and a tall block with hanging planting',
      },
      {
        group: 'Campus experience',
        src: '/hi-tech-park/hi-tech-park-entry-plaza-1536.webp',
        width: 1536,
        height: 864,
        caption: 'Entry plaza',
        alt: 'Entry plaza of the Hi-Tech Park with brick paving, planting, shaded frames and people walking',
      },
      {
        group: 'Campus experience',
        src: '/hi-tech-park/hi-tech-park-floating-deck-1536.webp',
        width: 1536,
        height: 864,
        caption: 'Floating deck beside the water',
        alt: 'Floating deck walkway beside the pond leading to the Hi-Tech Park buildings',
      },
      {
        group: 'Campus experience',
        src: '/research/figures/courtyard-gathering-space-1536.webp',
        width: 1536,
        height: 864,
        caption: 'Courtyard as a common gathering space',
        alt: 'Courtyard gathering space rendering with mature trees, water edge and shaded walkways',
      },
      {
        group: 'Campus experience',
        src: '/hi-tech-park/hi-tech-park-daylight-ventilation-form-1536.webp',
        width: 1536,
        height: 864,
        caption: 'Form that promotes natural light and air ventilation',
        alt: 'Office block with deep planted terraces and open voids that let daylight and air through the building',
      },
      {
        group: 'Campus experience',
        src: '/hi-tech-park-administrative-block-view-1536.webp',
        width: 1536,
        height: 864,
        caption: 'View from the administrative block',
        alt: 'Rendered view from the administrative block: a concrete and glass office building with a deep roof, planted terraces, a bridge walkway and a courtyard with trees',
      },
      {
        group: 'Campus experience',
        src: '/hi-tech-park-interconnected-spaces-1536.webp',
        width: 1536,
        height: 865,
        caption: 'Visually interconnected spaces',
        alt: 'Rendered view of stacked office floors opening onto planted terraces, with people working and meeting in spaces visible to one another',
      },
      {
        group: 'Healthy workplace',
        src: '/research/figures/natural-view-green-lens-1536.webp',
        width: 1536,
        height: 1018,
        caption: 'Natural view as a green lens for eye relaxation',
        alt: 'Open office with a full-height window looking out to trees, giving employees a distant green view',
      },
      {
        group: 'Healthy workplace',
        src: '/hi-tech-park/hi-tech-park-18-design-attributes-1536.webp',
        width: 1536,
        height: 1024,
        caption: 'The 18 design attributes (physical, social and psychological) mapped to workspaces',
        alt: 'Board mapping 18 physical, social and psychological design attributes to open workspace, lounge, meeting, terrace, focus and courtyard spaces',
      },
    ],
  },
  {
    slug: '500-bed-hospital-design',
    title: '500 Bed Medical College & Hospital',
    seoDescription: 'A 500-bed medical college and hospital proposal in Manikganj, organised around courtyards, with cross-ventilated wards and daylight-oriented rooms.',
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
        group: 'Plans and section',
        src: '/work/500-bed-hospital-design/ground-floor-plan-1536.webp',
        width: 2048,
        height: 1880,
        caption: 'Ground floor plan around the water courtyard',
        alt: 'Ground floor plan of the 500-bed hospital with wards and services around a circular planted water courtyard',
      },
      {
        group: 'Plans and section',
        src: '/work/500-bed-hospital-design/second-floor-plan-1536.webp',
        width: 2048,
        height: 1816,
        caption: 'Second floor plan: intensive care, delivery and wards',
        alt: 'Second floor plan of the hospital with wings for intensive care, delivery and wards linked by a circulation loop',
      },
      {
        group: 'Plans and section',
        src: '/work/500-bed-hospital-design/section-1536.webp',
        width: 2048,
        height: 385,
        caption: 'Section A–A′',
        alt: 'Section through the hospital showing floors, stair cores and ground-level services',
      },
      {
        group: 'Elevations',
        src: '/hospital-500-bed-north-elevation.webp',
        caption: 'North elevation, Manikganj Medical College & Hospital',
        alt: 'North elevation drawing of the 500 bed medical college and hospital in Manikganj: five-storey blocks with glazed stair towers, a tall central entrance opening and a lower two-storey building',
        width: 2048,
        height: 417,
      },
      {
        group: 'Elevations',
        src: '/hospital-500-bed-west-elevation.webp',
        caption: 'West elevation, Manikganj Medical College & Hospital',
        alt: 'West elevation drawing of the 500 bed medical college and hospital in Manikganj: blocks joined by open corridors above a drive-through, with brick towers and planted balconies',
        width: 2048,
        height: 421,
      },
      {
        group: 'Model and interiors',
        src: '/work/500-bed-hospital-design/physical-model-1536.webp',
        width: 1536,
        height: 864,
        caption: 'Physical study model',
        alt: 'Physical study model of the Manikganj medical college and hospital with courtyards and pergolas',
      },
      {
        group: 'Model and interiors',
        src: '/work/500-bed-hospital-design/waiting-corridor-1536.webp',
        width: 869,
        height: 652,
        caption: 'Waiting corridor facing planting: design intent. Illustrative, AI-assisted visualisation.',
        alt: 'Black and white view of a daylit hospital waiting corridor beside large windows with planting',
      },
      {
        group: 'Model and interiors',
        src: '/work/500-bed-hospital-design/ward-1536.webp',
        width: 1003,
        height: 565,
        caption: 'Ward with a green outlook: design intent. Illustrative, AI-assisted visualisation.',
        alt: 'Black and white view of a hospital ward with a row of beds and planted terraces outside',
      },
    ],
  },
  {
    slug: 'sundar-bari-climate-housing',
    title: 'Sundar Bari: A Courtyard House for the Coast',
    seoDescription: 'A competition entry for a courtyard house on the Bay of Bengal coast, set out as three yards: planted front, shaded central court, permeable back.',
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
    galleryImages: [
      {
        group: 'Views',
        src: '/work/sundar-bari-climate-housing/aerial-1536.webp',
        width: 1536,
        height: 864,
        caption: 'The courtyard house and its yards from above',
        alt: 'Aerial view of the Sundar Bari homestead with houses around yards, planting and water',
      },
      {
        group: 'Views',
        src: '/work/sundar-bari-climate-housing/courtyard-1536.webp',
        width: 1536,
        height: 864,
        caption: 'Courtyard: the home of daily activities, open to the sky',
        alt: 'View of the courtyard with bamboo walls, thatched roofs and people working',
      },
      {
        group: 'Views',
        src: '/work/sundar-bari-climate-housing/garden-pond-1536.webp',
        width: 1536,
        height: 864,
        caption: 'Garden and pond beside the house',
        alt: 'View from a bamboo shelter over a vegetable garden and pond with palm trees',
      },
      {
        group: 'Competition sheet',
        src: '/work/sundar-bari-climate-housing/competition-sheet-1536.webp',
        width: 2048,
        height: 2895,
        caption: 'SEARCH competition presentation sheet (group entry, 2020)',
        alt: 'Competition sheet for Sundar Bari with plans, sections, diagrams and a landscape view',
      },
    ],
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
      { label: 'Old building units identified', value: 'About 67 (17 documented)' },
      { label: 'Strategy', value: '13 design moves' },
      { label: 'Unused land', value: '32.4% existing, 24.6% proposed' },
      { label: 'Tools', value: 'Google Earth · AutoCAD · SketchUp' },
    ],
    context:
      'The Rajbari anchors the historic core to the north-east. A studio survey identified about 67 old building units and documented 17 of them one by one. Vehicles and vendors compete for street space, historic buildings are being altered, and neglected land often becomes a dumping ground.',
    concept:
      'How can the historic core remain a living neighbourhood while accommodating growth? By connecting heritage, shaded streets, local commerce, play spaces and the canal as one public-space network.',
    process:
      'Group studio work: visual survey, land-use mapping and a problem tree, then site study, urban zoning and streetscape design using Google Earth, AutoCAD and SketchUp.',
    finalDesign:
      'Thirteen moves form one network: low-income housing, community playgrounds, a redeveloped Chawk Bazar, parking, a tourist loop, support for street vendors, canal-side development, heritage restoration, revival of the old fabric, a bridge connection, re-use of old buildings, temporary community use and reconnecting the community. In the proposal, unused land falls from 32.4% to 24.6% of the area, while mixed use rises from 6.3% to 9.9%.',
    impact:
      'A studio proposal: the survey was visual, not structural, and nothing was built. Land-use shares come from the 2018 jury sheet, and some roadside shops and canal-side settlements were not surveyed.',
    tags: ['Urban Design', 'Heritage Conservation', 'Public Realm'],
    galleryImages: [
      {
        group: 'Study and proposal',
        src: '/old-dinajpur-land-use-map.webp',
        caption: 'Land use map of the historic core',
        alt: 'Land use map of Old Dinajpur showing residence, mixed use, commercial, shop, amenity and heritage plots, the road network and the canal',
        width: 1536,
        height: 1024,
      },
      {
        group: 'Study and proposal',
        src: '/old-dinajpur-problem-tree.webp',
        caption: 'Problem tree: why the historic core no longer works as a public place',
        alt: 'Problem tree for Old Dinajpur. Roots: no enforced heritage rules, rising land value, heavy vehicles and low awareness. Branches: lost old buildings, congested streets, fragmented fabric and neglected canal side',
        width: 1674,
        height: 512,
      },
      {
        group: 'Study and proposal',
        src: '/old-dinajpur-street-proposal.webp',
        caption: 'Proposal for the old core: old buildings preserved and heavy vehicles restricted. Illustrative, AI-assisted visualisation.',
        alt: 'Street view of the proposal for Old Dinajpur: restored brick and arcaded buildings, shaded footpaths and people walking on a street free of heavy vehicles',
        width: 1600,
        height: 900,
      },
      {
        group: 'Study and proposal',
        src: '/old-dinajpur-chawk-bazar.webp',
        caption: 'Chawk Bazar proposal: local materials and permanent space with facilities. Illustrative, AI-assisted visualisation.',
        alt: 'Proposed Chawk Bazar: brick and concrete market stalls with timber ceilings and perforated brick screens along a paved, tree-shaded walkway',
        width: 1600,
        height: 900,
      },
      {
        group: 'Master plan',
        src: '/work/renewal-of-public-realm-dinajpur/master-plan-13-moves-1536.webp',
        width: 2048,
        height: 1018,
        caption: 'Proposed master plan with the 13 design moves numbered (2018 studio proposal)',
        alt: 'Proposed master plan of the historic core of Dinajpur with thirteen numbered interventions, streets, buildings and the canal',
      },
      {
        group: 'Master plan',
        src: '/work/renewal-of-public-realm-dinajpur/existing-land-use-2017-1536.webp',
        width: 2048,
        height: 1088,
        caption: 'Existing land use, 2017 (from the RS map and field survey)',
        alt: 'Map of existing building land use in Old Dinajpur in 2017 along the street network and canal',
      },
      {
        group: 'Master plan',
        src: '/work/renewal-of-public-realm-dinajpur/detail-plans-1536.webp',
        width: 2048,
        height: 510,
        caption: 'Detail studies: community housing, Chawk Bazar, parking and the canal side',
        alt: 'Four enlarged plans showing community housing, rebuilt shop units, parking bays and a canal walkway',
      },
      {
        group: 'Model and views',
        src: '/work/renewal-of-public-realm-dinajpur/physical-model-1536.webp',
        width: 1536,
        height: 913,
        caption: 'Physical model of the study area',
        alt: 'Colour-coded physical model of the historic core of Dinajpur showing old buildings and land uses',
      },
      {
        group: 'Model and views',
        src: '/work/renewal-of-public-realm-dinajpur/canal-walkway-1536.webp',
        width: 1004,
        height: 565,
        caption: 'Canal-side walkway and vendor space, conceptual view. Illustrative, AI-assisted visualisation.',
        alt: 'Conceptual view of a paved canal-side walkway with vendors, trees and seating',
      },
      {
        group: 'Model and views',
        src: '/work/renewal-of-public-realm-dinajpur/playground-1536.webp',
        width: 1003,
        height: 565,
        caption: 'Community playground on leftover ground, conceptual view. Illustrative, AI-assisted visualisation.',
        alt: 'Conceptual view of a small playground with swings, a ball court and benches between walls',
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
      { label: 'Employees', value: '783' },
      { label: 'Families needing a home', value: '350' },
      { label: 'Home types', value: 'Four, 1,200 to 2,200 sq ft' },
      { label: 'Model', value: 'Member-funded co-operative' },
      { label: 'Site', value: 'About 5.5 ha · 24% built, 69% green' },
    ],
    context:
      'A survey of HSTU employees found that 60% live outside the campus and that quarters take 40% of salary. The university has 783 employees, and the scheme targets 350 families. Demand is highest for the 1,700 sq ft home (32%), then the 1,400 sq ft home (28%).',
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
        group: 'Model and site',
        src: '/work/hstu-residential-complex/physical-model-1536.webp',
        width: 1302,
        height: 878,
        caption: 'Physical model of the complex',
        alt: 'Physical model of the HSTU residential complex with branching towers, ponds and roads',
      },
      {
        group: 'Model and site',
        src: '/work/hstu-residential-complex/site-section-1536.webp',
        width: 1953,
        height: 653,
        caption: 'Section with micro-courtyards and terraces',
        alt: 'Elevation-section drawing of the residential towers and lower buildings among trees',
      },
      {
        group: 'Plans and section',
        src: '/hstu-ground-floor-plan.webp',
        caption: 'Ground floor plan of the residential complex',
        alt: 'Ground floor plan of the HSTU residential complex: six branching apartment clusters, shared green spaces, a pond, community buildings and a perimeter road',
        width: 1394,
        height: 1024,
      },
      {
        group: 'Plans and section',
        src: '/hstu-typical-floor-1200-sqft.webp',
        caption: 'Typical residential floor: units of about 1,200 sq ft',
        alt: 'Typical floor plan of the HSTU residential complex with eight units of about 1,200 sq ft linked by walkways around a central court',
        width: 1238,
        height: 783,
      },
      {
        group: 'Plans and section',
        src: '/hstu-typical-floor-1400-sqft.webp',
        caption: 'Typical residential floor: units of about 1,400 sq ft',
        alt: 'Typical floor plan of the HSTU residential complex with eight units of about 1,400 sq ft linked by walkways around a central court',
        width: 1386,
        height: 837,
      },
      {
        group: 'Plans and section',
        src: '/work/hstu-residential-complex/floor-1700-1536.webp',
        width: 971,
        height: 795,
        caption: 'Typical residential floor: units of about 1,700 sq ft',
        alt: 'Floor plan with eight units of about 1,700 sq ft linked by walkways around a green court',
      },
      {
        group: 'Plans and section',
        src: '/hstu-typical-floor-2200-sqft.webp',
        caption: 'Typical residential floor: units of about 2,200 sq ft',
        alt: 'Typical floor plan of the HSTU residential complex with eight units of about 2,200 sq ft linked by walkways around a central court',
        width: 1215,
        height: 847,
      },
      {
        group: 'Plans and section',
        src: '/hstu-block-cross-section.webp',
        caption: 'Cross section through a residential block, with shared walkways and stairs around the central court',
        alt: 'Cross section drawing of an eight-storey residential block with apartments on both sides, open walkways and stairs around a central court, and landscaped ground',
        width: 2048,
        height: 592,
      },
      {
        group: 'Unit layouts',
        src: '/work/hstu-residential-complex/unit-1200-1536.webp',
        width: 1003,
        height: 565,
        caption: '1,200 sq ft home, illustrative view',
        alt: 'Three-dimensional layout of the 1,200 sq ft home',
      },
      {
        group: 'Unit layouts',
        src: '/work/hstu-residential-complex/unit-1400-1536.webp',
        width: 1003,
        height: 565,
        caption: '1,400 sq ft home, illustrative view',
        alt: 'Three-dimensional layout of the 1,400 sq ft home',
      },
      {
        group: 'Unit layouts',
        src: '/work/hstu-residential-complex/unit-1700-1536.webp',
        width: 1004,
        height: 565,
        caption: '1,700 sq ft home, illustrative view',
        alt: 'Three-dimensional layout of the 1,700 sq ft home',
      },
      {
        group: 'Unit layouts',
        src: '/work/hstu-residential-complex/unit-2200-1536.webp',
        width: 869,
        height: 652,
        caption: '2,200 sq ft home, illustrative view',
        alt: 'Three-dimensional layout of the 2,200 sq ft home',
      },
    ],
  },
  {
    slug: 'internship-construction-drawings',
    title: 'Internship: Construction Drawings, Sthapotik',
    category: 'Architecture',
    categories: ['Architecture'],
    year: '2019',
    location: 'Dhaka, Bangladesh',
    role: 'Curricular internship (ARC 600)',
    status: 'Internship Drawings · Sthapotik',
    image: '/internship-construction-drawings.webp',
    imageAlt:
      'Ground floor and first floor construction drawings with grid lines and door and window tags',
    aspectRatio: '16/9',
    overview:
      'Construction drawings for one institutional building, from a seven-week curricular internship at Sthapotik in Dhaka: working plans with every door and window tagged, and the details behind the tags.',
    keyFacts: [
      { label: 'Studio', value: 'Sthapotik, Dhaka' },
      { label: 'Duration', value: '8 Sept – 26 Oct 2019 · 7 weeks' },
      { label: 'Supervisor', value: 'A. K. M. Rakibul Alam' },
      { label: 'Tool', value: 'AutoCAD' },
    ],
    context:
      'A curricular internship of about 30 hours a week, working on the drawing set of an institutional building.',
    concept:
      'Can the details be built as drawn? One tag per opening, one line in the schedule.',
    process:
      'The plans tag every door and window. Each tag leads to an elevation, a grille detail and a wall section with sizes and materials.',
    finalDesign:
      'Plans, door and window schedules and details are read together as one drawing set.',
    impact:
      'Internship drawings for one building. This was curricular training, not professional practice.',
    seoTitle: 'Construction Drawings: Sthapotik Internship',
    seoDescription: 'Working drawings from a 2019 internship at Sthapotik, Dhaka: floor plans with door and window tags and a full window detail.',
    tags: ['Construction Drawings', 'Detailing', 'Internship'],
    galleryImages: [
      {
        group: 'Plans',
        src: '/work/internship-construction-drawings/ground-floor-working-plan-1536.webp',
        width: 1728,
        height: 1436,
        caption: 'Ground floor working plan with door and window tags',
        alt: 'Construction drawing of a ground floor plan with grid lines, dimensions and door and window tags',
      },
      {
        group: 'Plans',
        src: '/work/internship-construction-drawings/first-floor-working-plan-1536.webp',
        width: 2036,
        height: 1965,
        caption: 'First floor working plan',
        alt: 'Construction drawing of a first floor plan with grid lines, room names and door and window tags',
      },
      {
        group: 'Details',
        src: '/work/internship-construction-drawings/window-ss-2-detail-1536.webp',
        width: 2048,
        height: 507,
        caption: 'Window SS-2: plan, elevation, section A-A and grille detail',
        alt: 'Window detail sheet with plan, elevation, section and grille drawing with sizes and materials',
      },
    ],
  },
  {
    slug: 'skf-commercial-office-visualization',
    title: 'SK+F Commercial Workplace Visualization',
    seoDescription: 'Architectural visualization of the SK+F office in Dhaka, made during an internship: timber acoustic ceilings, balanced lighting and shared work zones.',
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
