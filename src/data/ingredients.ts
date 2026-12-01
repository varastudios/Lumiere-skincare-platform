import { Ingredient } from '../types';

export const INGREDIENTS: Ingredient[] = [
  {
    id: 'edelweiss-ferment',
    name: 'Swiss Alpine Edelweiss Ferment',
    scientificName: 'Leontopodium Alpinum Bio-Ferment',
    origin: 'Valais Alps, Switzerland (1,800m Altitude)',
    category: 'Bio-Ferment',
    concentrationRange: '4.0% – 8.5%',
    summary:
      'Cold-fermented alpine botanical rich in leontopodic acid that defends dermal collagen and restores luminous skin resilience.',
    mechanism:
      'Through a 21-day cold bio-fermentation process, high-altitude edelweiss polyphenols are broken into low-dalton bioavailable fractions that neutralize oxidative urban stressors and support elastin architecture.',
    benefits: [
      'Protects extracellular matrix against photo-oxidative degradation',
      'Visibly lifts and firms facial contours over 28 days',
      'Reinforces natural moisture retention in dry climates',
    ],
    compatibleSkinTypes: ['Dry', 'Balanced', 'Combination', 'Sensitive'],
  },
  {
    id: 'tri-hyaluronic',
    name: 'Tri-Molecular Hyaluronic Complex',
    scientificName: 'Sodium Hyaluronate Cross-Weight Matrix',
    origin: 'Parisian Biotechnology Lab, France',
    category: 'Barrier Lipid',
    concentrationRange: '1.8% – 3.2%',
    summary:
      'Three calibrated molecular weights engineered to hydrate simultaneously at the stratum corneum surface and deeper epidermal layers.',
    mechanism:
      'High-weight chains form a breathable silk hydration veil on the surface while micro-fragmented 50 kDa and 10 kDa oligomers bind intra-epidermal water reserves without surface tackiness.',
    benefits: [
      'Delivers immediate surface plumping and softens dehydration lines',
      'Sustains 72-hour deep moisture equilibrium',
      'Enhances absorption of companion peptides and botanicals',
    ],
    compatibleSkinTypes: ['Dry', 'Balanced', 'Combination', 'Oily', 'Sensitive'],
  },
  {
    id: 'bakuchiol-pure',
    name: 'Cryo-Extracted Bakuchiol',
    scientificName: 'Psoralea Corylifolia Meroterpene (99% Pure)',
    origin: 'Rajasthan Sustainable Botanical Cooperative',
    category: 'Botanical Active',
    concentrationRange: '1.0% – 1.5%',
    summary:
      'A photostable, non-irritating botanical retinol alternative that stimulates cellular turnover without peeling or barrier disruption.',
    mechanism:
      'Upregulates Type I, III, and IV collagen synthesis via retinoid-like gene expression pathways while remaining gentle enough for daytime application and reactive skin.',
    benefits: [
      'Refines skin texture and softens fine expression lines',
      'Safe for morning and evening use without photosensitivity',
      'Calms redness while visibly improving firmness',
    ],
    compatibleSkinTypes: ['Dry', 'Balanced', 'Combination', 'Sensitive'],
  },
  {
    id: 'niacinamide-b3',
    name: 'Ultra-Pure Niacinamide B3',
    scientificName: 'Pharmaceutical-Grade Nicotinamide',
    origin: 'Zurich Clinical Synthesis, Switzerland',
    category: 'Antioxidant',
    concentrationRange: '4.0% – 5.0%',
    summary:
      'Low-nicotinic-acid B3 isomer calibrated at optimal 5% clinical threshold to clarify pores, even skin tone, and boost ceramide synthesis.',
    mechanism:
      'Inhibits melanosome transfer to keratinocytes to fade uneven hyperpigmentation while elevating endogenous ceramide and free fatty acid production.',
    benefits: [
      'Visibly minimizes enlarged pores and regulates sebum balance',
      'Brightens dull, uneven complexion within 2–4 weeks',
      'Strengthens compromised lipid barriers against sensitivity',
    ],
    compatibleSkinTypes: ['Balanced', 'Combination', 'Oily', 'Sensitive'],
  },
  {
    id: 'ceramide-np3',
    name: 'Biomimetic Ceramide NP-3 Matrix',
    scientificName: 'Ceramide NP / AP / EOP + Phytosphingosine',
    origin: 'Lyon Lipid Research Atelier, France',
    category: 'Barrier Lipid',
    concentrationRange: '2.5% – 5.0%',
    summary:
      'A 3:1:1 skin-identical lamellar lipid complex that repairs micro-fissures in the moisture barrier and locks in hydration.',
    mechanism:
      'Mirrors the exact orthorhombic lipid packing of healthy human stratum corneum, sealing transepidermal water loss and shielding reactive nerve endings.',
    benefits: [
      'Restores comfort to tight, sensitized, or over-exfoliated skin',
      'Reduces transepidermal water loss by up to 44% in 14 days',
      'Leaves a velvety, breathable satin cushion without heaviness',
    ],
    compatibleSkinTypes: ['Dry', 'Balanced', 'Sensitive'],
  },
  {
    id: 'vitamin-c-ester',
    name: 'Lipid-Soluble Vitamin C Ester',
    scientificName: 'Tetrahexyldecyl Ascorbate (THD)',
    origin: 'Kyoto Stabilized Ester Lab, Japan',
    category: 'Antioxidant',
    concentrationRange: '5.0% – 10.0%',
    summary:
      'Non-acidic, deeply penetrating Vitamin C derivative offering high stability and zero stinging for luminous clarity.',
    mechanism:
      'Unlike water-soluble L-ascorbic acid that oxidizes rapidly at low pH, lipid-soluble THD penetrates the lipid bilayer effortlessly and converts enzymatically to pure Vitamin C inside the dermis.',
    benefits: [
      'Illuminates dull skin and visibly fades sun-induced dark spots',
      'Boosts natural collagen synthesis without acid irritation',
      'Remains active and crystal-clear inside frosted glass packaging',
    ],
    compatibleSkinTypes: ['Dry', 'Balanced', 'Combination', 'Oily', 'Sensitive'],
  },
  {
    id: 'marine-ectoin',
    name: 'Extremolyte Marine Ectoin',
    scientificName: '1,4,5,6-Tetrahydro-2-Methyl-4-Pyrimidinecarboxylic Acid',
    origin: 'Brittany Coastal Bio-Reserve, France',
    category: 'Bio-Ferment',
    concentrationRange: '1.5% – 2.5%',
    summary:
      'A protective stress-response molecule derived from marine halophiles that wraps skin cells in structured hydration shells.',
    mechanism:
      'Binds surrounding water molecules through kosmotropic hydro-complexes, shielding cellular membranes from thermal shifts, blue light, and urban particulate stress.',
    benefits: [
      'Calms visible erythema and environmental redness on contact',
      'Prevents pollution and blue-light induced oxidative dullness',
      'Amplifies tolerance for active treatments and retinoid alternatives',
    ],
    compatibleSkinTypes: ['Dry', 'Balanced', 'Combination', 'Sensitive'],
  },
  {
    id: 'centella-peptide',
    name: 'Madecassoside Cica-Peptide',
    scientificName: 'Centella Asiatica Triterpenes + Palmitoyl Tripeptide-1',
    origin: 'Jeju Botanical Sanctuary & Paris Peptide Lab',
    category: 'Peptide Complex',
    concentrationRange: '3.0% – 6.0%',
    summary:
      'Targeted botanical-peptide synergy engineered to soothe delicate eye contours and accelerate nightly cellular recovery.',
    mechanism:
      'Combines purified madecassoside with signal tripeptides to quiet micro-inflammatory cytokines while encouraging dense dermal matrix renewal.',
    benefits: [
      'Visibly softens crow’s feet and de-puffs morning eye contours',
      'Accelerates overnight recovery after sun or travel exposure',
      'Improves skin bounce and delicate under-eye elasticity',
    ],
    compatibleSkinTypes: ['Dry', 'Balanced', 'Combination', 'Sensitive'],
  },
];
