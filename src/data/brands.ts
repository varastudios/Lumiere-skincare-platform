import { PartnerBrand } from '../types';

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: 'lumiere-paris',
    name: 'LUMIÈRE PARIS',
    origin: 'Paris, France',
    specialty: 'Radiance & Bio-Fermented Serums',
    ritualStep: 'Step 03 · Targeted Concentrates',
    tagline: 'Flagship Parisian cellular luminosity & antioxidant concentrates.',
    description:
      'Founded on Rue Saint-Honoré, LUMIÈRE Paris leads our house with cold bio-fermented Vitamin C Esters and alpine extracts designed to brighten without sensitization.',
    pairsWithBrandId: 'valais-labs',
    pairsNote: 'Designed to layer directly underneath Valais Labs Ceramide NP-3 creams.',
  },
  {
    id: 'valais-labs',
    name: 'VALAIS LABS',
    origin: 'Valais Alps, Switzerland',
    specialty: 'Barrier Repair & Ceramide Creams',
    ritualStep: 'Step 04 · Lipid Seal & Cleansers',
    tagline: 'Swiss dermatological barrier repair and pH-balanced amino cleansing.',
    description:
      'Formulated in high-altitude Swiss clinical labs, Valais Labs restores depleted stratum corneum lipids using skin-identical 3:1:1 ceramide matrices and soothing oat amino acids.',
    pairsWithBrandId: 'lumiere-paris',
    pairsNote: 'Locks in LUMIÈRE Paris Vitamin C and hyaluronic actives for 24-hour resilience.',
  },
  {
    id: 'aura-botanica',
    name: 'AURA BOTANICA',
    origin: 'Grasse, France',
    specialty: 'Floral Essences & Melting Balms',
    ritualStep: 'Step 01 & 02 · Prep & Hydrating Mist',
    tagline: 'Cold-distilled botanical hydrosols and cushioned prep essences.',
    description:
      'Harvesting Damask rose and Roman chamomile in Grasse, Aura Botanica prepares freshly cleansed skin to absorb downstream clinical serums up to three times more effectively.',
    pairsWithBrandId: 'epure-clinical',
    pairsNote: 'Primes damp skin ahead of Épure Clinical hyaluronic and PHA treatments.',
  },
  {
    id: 'cellule-09',
    name: 'CELLULE 09',
    origin: 'Geneva, Switzerland',
    specialty: 'Peptide Eye & Bakuchiol Renewal',
    ritualStep: 'Step 03B · Eye & Nocturnal Renewal',
    tagline: 'Targeted signal peptides and cryo-extracted botanical retinoids.',
    description:
      'Dedicated exclusively to structural firmness and delicate periorbital contours, Cellule 09 pairs madecassoside tripeptides with 99% pure Bakuchiol for zero-peeling cellular renewal.',
    pairsWithBrandId: 'valais-labs',
    pairsNote: 'Pair nightly with Valais Labs overnight recovery balm for calmer firming.',
  },
  {
    id: 'solaire-haute',
    name: 'SOLAIRE HAUTE',
    origin: 'Biarritz, France',
    specialty: 'Invisible Mineral Photoprotection',
    ritualStep: 'Step 05 · Broad-Spectrum UV Veil',
    tagline: 'Zero-cast non-nano zinc mineral sunscreens fortified with coastal ectoin.',
    description:
      'Engineered on the Atlantic coast of Biarritz, Solaire Haute elevates daily UV defense into a breathable satin skincare finish that protects collagen without chalky residue.',
    pairsWithBrandId: 'lumiere-paris',
    pairsNote: 'Completes the LUMIÈRE Paris morning Vitamin C defense protocol.',
  },
  {
    id: 'epure-clinical',
    name: 'ÉPURE CLINICAL',
    origin: 'Lyon, France',
    specialty: 'Hydration & Gentle PHA Resurfacing',
    ritualStep: 'Step 02B · Clarifying & Plumping',
    tagline: 'Tri-molecular hyaluronic hydration and gentle polyhydroxy clarity.',
    description:
      'Born in Lyon’s dermatological corridor, Épure Clinical calibrates multi-weight hyaluronic oligomers, 5% Niacinamide, and non-stinging 6% PHA for glass-smooth skin texture.',
    pairsWithBrandId: 'solaire-haute',
    pairsNote: 'Always follow morning PHA or cloud hydration with Solaire Haute SPF.',
  },
];
