/**
 * Design-outcome renders for the /research page.
 *
 * To add a render:
 *   1. Export the image at 1536 px wide (or the largest useful size).
 *   2. Run
 *      `node scripts/optimize-photo.cjs "<file>" <slug> research/figures 84`
 *      to write the three responsive WebP widths.
 *   3. Add one entry below with its real intrinsic width and height.
 */

export type ThesisFigure = {
  id: string;
  /** Figure number as printed in the thesis. */
  figure: string;
  title: string;
  /** What the render shows and which survey finding it answers. */
  caption: string;
  /** Describes the image itself, for screen readers. */
  alt: string;
  /** Path stem inside /research/figures, without the width or extension. */
  image: string;
  width: number;
  height: number;
};

/** Responsive widths generated for every render. */
export const thesisFigureWidths = [640, 1024, 1536] as const;

export const spatialFigures: ThesisFigure[] = [
  {
    id: 'birds-eye-view',
    figure: 'Figure 6.21',
    title: "Bird's-eye view",
    caption:
      'The whole 8.59-acre scheme in one view: four shallow blocks around a shaded courtyard and retention pond, so no desk sits deep inside a sealed floor plate.',
    alt: 'Aerial render of the Rangpur Hi-Tech Park campus: four white-roofed blocks around a central pond and planted courtyard, ringed by trees and roads.',
    image: '/research/figures/birds-eye-view',
    width: 615,
    height: 345,
  },
  {
    id: 'proposed-masterplan',
    figure: 'Figure 6.6',
    title: 'Proposed masterplan',
    caption:
      'The drawn plan, not a render: four blocks around a central landscape and retention pond, with a numbered legend, location context and key design features — oriented on the east–west axis to lift the daylight factor above 2.5% while cutting direct solar glare, a direct response to the baseline light and ventilation rating of 2.93 / 5.',
    alt: 'Watercolour masterplan of the Rangpur Hi-Tech Park: four white blocks around a central teal pond and green courtyard, ringed by roads and trees, with a numbered legend, location context map, scale bar and north arrow.',
    image: '/research/figures/proposed-masterplan',
    width: 1536,
    height: 1024,
  },
  {
    id: 'longitudinal-section',
    figure: 'Figure 6.16',
    title: 'Longitudinal section',
    caption:
      'Cut through the blocks: deep overhangs, planted terraces and a shaded courtyard section pull daylight and cross-breezes through every floor — the section is where the 2.93 / 5 light and ventilation score gets answered.',
    alt: 'Longitudinal section render of the Hi-Tech Park blocks showing open workspaces, social gathering spaces, exhibition gallery and auditorium under planted roofs, with the ground cut away below.',
    image: '/research/figures/longitudinal-section-v2',
    width: 1536,
    height: 768,
  },
  {
    id: 'ground-floor-plan',
    figure: 'Figure 6.7',
    title: 'Ground floor plan',
    caption:
      'The plan is the argument in drawn form: the courtyard at the centre, four blocks around it, and workstations kept shallow so daylight and views reach every desk.',
    alt: 'Rendered ground floor plan of the Hi-Tech Park: four building blocks arranged around a central courtyard and teal retention pond, with roads and mature trees around the site.',
    image: '/research/figures/ground-floor-plan',
    width: 849,
    height: 530,
  },
  {
    id: 'courtyard-gathering-space',
    figure: 'Figure 6.26',
    title: 'Courtyard as common gathering space',
    caption:
      'The courtyard answers the 12.2% of selections that named breakout and rest space, acting as a thermal buffer and a social core for cross-firm interaction.',
    alt: 'Sunlit campus courtyard with palm planting and benches, where people gather beneath glazed office wings and timber roof trusses.',
    image: '/research/figures/courtyard-gathering-space',
    width: 1672,
    height: 941,
  },
  {
    id: 'entry-plaza',
    figure: 'Figure 6.23',
    title: 'Entry plaza',
    caption:
      'Arrival at human scale: a shaded pergola walkway, planting beds and water at the front door slow people down before they enter — the public face of a campus designed around gathering, not just floor area.',
    alt: 'Entry plaza render with a shaded pergola walkway, planting beds and people arriving between glazed office wings.',
    image: '/research/figures/entry-plaza',
    width: 1672,
    height: 941,
  },
  {
    id: 'biophilic-environment',
    figure: 'Figure 6.30',
    title: 'Biophilic environment',
    caption:
      'Interior planting and daylight deliver the views of greenery that 26.7% of the 30 respondents named as their first priority, a response to the work stress that 76.7% of the 30 respondents reported at least sometimes.',
    alt: 'Exterior render of a biophilic office building with planted terraces, cascading greenery and deep shaded balconies overlooking a landscaped courtyard.',
    image: '/research/figures/biophilic-environment',
    width: 1672,
    height: 941,
  },
  {
    id: 'natural-view-green-lens',
    figure: 'Figure 6.32',
    title: 'Natural view as a green lens',
    caption:
      'Deep interior sightlines of 20 feet or more terminate in planting, making the 20-20-20 visual rest rule part of everyday desk work, a response to the eye strain that 80% of the 30 respondents reported.',
    alt: 'Open-plan office with floor-to-ceiling glazing framing trees and campus greenery, with planting between desk clusters.',
    image: '/research/figures/natural-view-green-lens',
    width: 1541,
    height: 1020,
  },
];
