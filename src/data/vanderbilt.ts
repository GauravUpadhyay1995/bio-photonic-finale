export interface GrantScheme {
  id: string;
  code: string;
  name: string;
  trlRange: string;
  duration: string;
  fundingCap: string;
  image: string;
  summary: string;
  supportPillars: string[];
  eligibility: string;
}

export interface FocusArea {
  slug: string;
  code: string;
  title: string;
  wavelength: string;
  summary: string;
  clinicalImpact: string;
  keyModalities: string[];
}

export interface OpticalLab {
  code: string;
  name: string;
  wavelengths: string;
  resolution: string;
  description: string;
}

export interface BiophotonicPublication {
  id: string;
  year: number;
  venue: string;
  title: string;
  authors: string;
  doi: string;
}

export interface TeamMember {
  name: string;
  role: string;
  division: string;
  affiliation: string;
  image: string;
  bio: string;
}

export interface CoEEvent {
  id: string;
  date: string;
  category: string;
  title: string;
  location: string;
  image: string;
  summary: string;
}

export const VANDERBILT_INFO = {
  shortName: "Vanderbilt • BioPhotonics",
  fullName: "Vanderbilt Centre of Excellence in Biophotonics & Optical Sciences",
  tagline:
    "Exploring Life Through Light — Advancing Super-Resolution Nanoscopy, Label-Free Raman Spectroscopy, OCT, and Quantum Bio-Imaging.",
  announcement:
    "Call for Proposals 2026: Biophotonics Accelerator (A-Grant) & Clinical Optical Translation (T-Grant) open through 30 September 2026.",
  address: "Biophotonics & Laser Sciences Block, Research & Innovation Park",
  email: "info@vanderbilt-biophotonics.demo",
  phone: "+1 (615) 000-0240 (Demo)",
  vision:
    "To pioneer non-invasive light-matter interactions—spanning 405 nm UV fluorescence to 1310 nm NIR-II tomography—that decode living cellular architecture and transform clinical diagnostics.",
  mission:
    "Unite ultrafast laser physics, adaptive optics, nanophotonic biosensors, and computational imaging to accelerate biophotonic discoveries from optical bench (TRL 3) to clinical bedside (TRL 7).",
  metrics: [
    { value: "12 nm", label: "MINFLUX Spatial Resolution" },
    { value: "405–1310 nm", label: "Optical Spectral Window" },
    { value: "08", label: "Biophotonics Divisions" },
    { value: "240+", label: "Peer-Reviewed Papers" },
  ],
  partners: [
    "Vanderbilt Biophotonics & Laser Consortium",
    "Department of Ophthalmic Optical Coherence Tomography",
    "Nanophotonics & Plasmonic Biosensor Cleanroom",
    "Translational Surgical Oncology Optics Alliance",
  ],
};

export const GRANT_SCHEMES: GrantScheme[] = [
  {
    id: "a-grant",
    code: "A-GRANT",
    name: "Biophotonics Accelerator Grant (Bench to Pre-Clinical)",
    trlRange: "TRL 4 → TRL 6",
    duration: "12 – 18 Months",
    fundingCap: "Up to $125,000 (Illustrative)",
    image: "/images/grants/a-grant-prototype.jpg",
    summary:
      "Supports faculty and postdoctoral teams building custom optical benches, fiber-coupled Raman probes, adaptive-optics two-photon rigs, and microfluidic plasmonic biosensors.",
    supportPillars: [
      "Ultrafast laser & super-resolution microscopy benchtime",
      "Optical phantom & tissue-mimicking calibration support",
      "Photonics IP filing & PCT patent strategy",
      "Optical engineering & clinical mentorship panel",
    ],
    eligibility: "Biophotonics PIs, optical physicists, and biomedical engineering spinouts.",
  },
  {
    id: "t-grant",
    code: "T-GRANT",
    name: "Clinical Optical Translation Grant (Validation to Deployment)",
    trlRange: "TRL 5 → TRL 7",
    duration: "18 – 24 Months",
    fundingCap: "Up to $350,000 (Illustrative)",
    image: "/images/grants/t-grant-clinical.jpg",
    summary:
      "Accelerates mature diagnostic platforms—including portable swept-source OCT, intraoperative Raman endoscopes, and NIR-II photoacoustic imagers—through Class 1M laser safety and hospital trials.",
    supportPillars: [
      "Multi-centre ophthalmic & oncology pilot coordination",
      "ISO-13485 & Class 1M eye-safe laser certification",
      "OEM optical assembly & waveguide foundry linkages",
      "Clinical commercialization & licensing pathway",
    ],
    eligibility: "TRL 5+ biophotonics prototypes with clinical co-investigators.",
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    slug: "super-resolution-nanoscopy",
    code: "BP-01",
    title: "Super-Resolution STED & MINFLUX Nanoscopy",
    wavelength: "488 – 640 nm",
    summary:
      "Breaking the Abbe diffraction limit down to 12 nm isotropic resolution using doughnut-shaped depletion beams and adaptive wavefront correction in live neurons.",
    clinicalImpact: "Visualizing synaptic protein dynamics & neurodegenerative aggregation.",
    keyModalities: ["MINFLUX 3D", "STED Nanoscopy", "Two-Photon FLIM"],
  },
  {
    slug: "optical-coherence-tomography",
    code: "BP-02",
    title: "Swept-Source Optical Coherence Tomography",
    wavelength: "1060 – 1310 nm",
    summary:
      "Phase-stabilized megahertz swept-source interferometry capturing label-free cross-sectional retinal, corneal, and intravascular microstructure in real time.",
    clinicalImpact: "Early diabetic retinopathy, glaucoma & coronary plaque screening.",
    keyModalities: ["Swept-Source OCT", "OCT Angiography", "Polarization-Sensitive"],
  },
  {
    slug: "raman-spectroscopy",
    code: "BP-03",
    title: "Label-Free Raman & SERS Pathology",
    wavelength: "785 nm Confocal",
    summary:
      "Inelastic photon scattering and distal-filtered fiber-optic Raman probes measuring vibrational lipid-to-protein fingerprints without exogenous fluorescent dyes.",
    clinicalImpact: "Real-time intraoperative tumor margin delineation.",
    keyModalities: ["CARS / SRS", "SERS Substrates", "Fiber Endoprobes"],
  },
  {
    slug: "nanophotonic-biosensors",
    code: "BP-04",
    title: "Nanophotonic & Plasmonic Biosensors",
    wavelength: "633 – 1550 nm",
    summary:
      "High-Q silicon nitride photonic crystal resonators and gold-nanodisk LSPR microfluidic chips for femtomolar biomarker detection from single-drop blood samples.",
    clinicalImpact: "12-minute point-of-care sepsis & liquid biopsy diagnostics.",
    keyModalities: ["Nanoplasmonic SPR", "SiN Waveguides", "Microfluidics"],
  },
  {
    slug: "photodynamic-therapy",
    code: "BP-05",
    title: "Photodynamic & Laser Therapeutics",
    wavelength: "660 – 808 nm",
    summary:
      "Two-photon activatable photosensitizers coupled with 1270 nm singlet-oxygen luminescence dosimetry for spatially confined oncology and antimicrobial ablation.",
    clinicalImpact: "Precision light-activated therapy sparing healthy tissue.",
    keyModalities: ["NIR Photosensitizers", "1270 nm Dosimetry", "Fiber Delivery"],
  },
  {
    slug: "quantum-biophotonics",
    code: "BP-06",
    title: "Quantum Entangled Photon Imaging",
    wavelength: "810 nm SPDC",
    summary:
      "Spontaneous parametric down-conversion (SPDC) entangled photon pairs and superconducting nanowire detectors enabling sub-picowatt optical coherence tomography.",
    clinicalImpact: "Ultra-low-dose imaging of photosensitive retinal & embryonic tissue.",
    keyModalities: ["Quantum OCT", "SPDC Photon Pairs", "SNSPD Arrays"],
  },
  {
    slug: "nir2-photoacoustics",
    code: "BP-07",
    title: "NIR-II Photoacoustic Tomography",
    wavelength: "1064 nm Pulsed",
    summary:
      "Combining nanosecond near-infrared II laser pulses with 512-element ultrasonic ring arrays to map deep hemoglobin oxygen saturation up to 4.2 mm beneath tissue.",
    clinicalImpact: "Non-invasive cerebral & peripheral microvascular oximetry.",
    keyModalities: ["Photoacoustic Ring", "Hemoglobin Oximetry", "Deep NIR-II"],
  },
  {
    slug: "optogenetics-biomechanics",
    code: "BP-08",
    title: "Holographic Optogenetics & Optical Tweezers",
    wavelength: "473 / 920 / 1064 nm",
    summary:
      "3D spatial light modulation for millisecond neural circuit stimulation alongside dual-beam optical trapping and Brillouin scattering cellular biomechanics.",
    clinicalImpact: "All-optical electrophysiology & single-cell mechanobiology.",
    keyModalities: ["2P Holography", "Optical Tweezers", "Brillouin Microscopy"],
  },
];

export const BIOPHOTONIC_LABS: OpticalLab[] = [
  {
    code: "LAB 01",
    name: "Ultrafast Multiphoton & MINFLUX Nanoscopy Suite",
    wavelengths: "488 / 561 / 640 / 920 nm",
    resolution: "12 nm Lateral",
    description:
      "Pneumatically isolated optical tables housing tunable femtosecond Ti:Sapphire lasers, 64-actuator adaptive-optics mirrors, and FLIM photon-counting modules.",
  },
  {
    code: "LAB 02",
    name: "Swept-Source OCT & Clinical Interferometry Bay",
    wavelengths: "840 / 1060 / 1310 nm",
    resolution: "1.8 µm Axial",
    description:
      "Megahertz MEMS-VCSEL swept-source OCT testbeds, balanced InGaAs photoreceivers, and Class 1M eye-safe ophthalmic imaging rigs.",
  },
  {
    code: "LAB 03",
    name: "Nanophotonics & Plasmonic Biosensor Cleanroom",
    wavelengths: "450 – 2400 nm Supercontinuum",
    resolution: "12 fg/mL LOD",
    description:
      "100 kV E-beam lithography, silicon-nitride waveguide etching, and angle-resolved SPR spectroscopy for lab-on-chip diagnostic cartridges.",
  },
  {
    code: "LAB 04",
    name: "Quantum Optics & NIR-II Photoacoustic Vault",
    wavelengths: "810 nm SPDC • 1064 nm OPO",
    resolution: "0.4 pW Quantum Dose",
    description:
      "Cryogenic 8-channel SNSPD single-photon detectors and 512-element ultrasonic transducer rings for ultra-low-dose and deep-tissue imaging.",
  },
];

export const RECENT_PUBLICATIONS: BiophotonicPublication[] = [
  {
    id: "pub-1",
    year: 2026,
    venue: "Nature Photonics (Illustrative)",
    title: "Sub-15 nm Live-Cell Synaptic Tracking via Wavefront-Corrected MINFLUX",
    authors: "Sen A., Deshmukh A., Kulkarni R.",
    doi: "10.1038/vanderbilt.nphot.2026.014",
  },
  {
    id: "pub-2",
    year: 2026,
    venue: "Optica (Illustrative)",
    title: "Dispersion-Cancelled Quantum Entangled OCT at Sub-Picowatt Illumination",
    authors: "Deshmukh A., Subramanian M.",
    doi: "10.1364/vanderbilt.optica.2026.082",
  },
  {
    id: "pub-3",
    year: 2025,
    venue: "Biomedical Optics Express (Illustrative)",
    title: "Distal-Filtered 785 nm Fiber Raman Endoprobe for Intraoperative Oncology Margins",
    authors: "Kulkarni R., Sen A.",
    doi: "10.1364/vanderbilt.boe.2025.119",
  },
  {
    id: "pub-4",
    year: 2025,
    venue: "Journal of Biomedical Optics (Illustrative)",
    title: "Label-Free 1064 nm NIR-II Photoacoustic Oximetry of Cerebral Microvasculature",
    authors: "Malhotra K., Deshmukh A.",
    doi: "10.1117/vanderbilt.jbo.2025.409",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Prof. (Dr.) Aarav Deshmukh",
    role: "Director & Chair of Interferometric Optics",
    division: "Optical Coherence Tomography",
    affiliation: "Biophotonics Governing Board",
    image: "/images/team/aarav-deshmukh.jpg",
    bio: "Leads megahertz swept-source OCT and sub-picowatt quantum interferometry for non-invasive ophthalmic diagnostics.",
  },
  {
    name: "Dr. Meera Subramanian",
    role: "Chief Executive Officer (Translation & Grants)",
    division: "Clinical Photonics Commercialization",
    affiliation: "Research & Innovation Park",
    image: "/images/team/meera-subramanian.jpg",
    bio: "Directs A-Grant and T-Grant biophotonics translation, Class 1M laser safety compliance, and hospital pilot trials.",
  },
  {
    name: "Dr. Rohan Kulkarni",
    role: "Principal Investigator",
    division: "Nanophotonic Biosensors & Raman Optics",
    affiliation: "Cleanroom & Microfluidics Core",
    image: "/images/team/rohan-kulkarni.jpg",
    bio: "Designs silicon-nitride metasurface biosensors and 785 nm confocal Raman endoprobes for rapid pathology.",
  },
  {
    name: "Dr. Ananya Sen",
    role: "Principal Investigator",
    division: "Super-Resolution STED & Adaptive FLIM",
    affiliation: "Multiphoton Microscopy Core",
    image: "/images/team/ananya-sen.jpg",
    bio: "Develops 12 nm MINFLUX nanoscopy and holographic two-photon optogenetics for live neural circuit mapping.",
  },
];

export const COE_EVENTS: CoEEvent[] = [
  {
    id: "evt-1",
    date: "18 FEB 2027",
    category: "Biophotonics Symposium",
    title: "Exploring Life Through Light: Super-Resolution, OCT & Raman Diagnostics",
    location: "Biophotonics Auditorium, Research Park",
    image: "/images/events/biophotonics-symposium.jpg",
    summary:
      "Keynote lectures on 12 nm MINFLUX nanoscopy, quantum-entangled OCT, and clinical translation of optical biosensors.",
  },
  {
    id: "evt-2",
    date: "15 MAR 2027",
    category: "Grant Review Call",
    title: "2027 Biophotonics A-Grant & T-Grant Technical Evaluation",
    location: "Vanderbilt CoE Boardroom & Hybrid",
    image: "/images/gallery/optical-bench-laser.jpg",
    summary:
      "Shortlisted optical engineering teams present prototype validation data for TRL 4→7 translational funding.",
  },
  {
    id: "evt-3",
    date: "22 APR 2027",
    category: "Hands-On Laser Workshop",
    title: "Winter School on Two-Photon FLIM & NIR-II Photoacoustic Tomography",
    location: "Multiphoton & Laser Diagnostics Wing",
    image: "/images/gallery/fluorescence-microscopy.jpg",
    summary:
      "Three-day laboratory training covering Ti:Sapphire alignment, TCSPC lifetime fitting, and acoustic reconstruction.",
  },
];

export const GALLERY_ITEMS = [
  {
    code: "OPTICS 01",
    title: "Multi-Channel STED & MINFLUX Fluorescence Micrograph",
    caption: "Resolving actin cytoskeletons (594 nm), mitochondria (488 nm), and nuclei (405 nm) below the diffraction limit.",
    image: "/images/gallery/fluorescence-microscopy.jpg",
    accent: "#EA580C",
  },
  {
    code: "OPTICS 02",
    title: "Vibration-Isolated Ultrafast Laser Alignment Bench",
    caption: "Tunable femtosecond Ti:Sapphire beamlines aligned for two-photon FLIM and coherent Raman scattering.",
    image: "/images/gallery/optical-bench-laser.jpg",
    accent: "#C2410C",
  },
  {
    code: "OPTICS 03",
    title: "1064 nm NIR-II Photoacoustic Microvascular Map",
    caption: "Label-free 3D reconstruction of deep capillary oxygen saturation at 4.2 mm tissue depth.",
    image: "/images/gallery/vascular-photoacoustic.jpg",
    accent: "#9A3412",
  },
  {
    code: "OPTICS 04",
    title: "Silicon-Nitride Plasmonic Biosensor Wafer",
    caption: "Multiplexed microfluidic optical chip engineered for 12-minute point-of-care sepsis biomarker assays.",
    image: "/images/gallery/biosensor-wafer.svg",
    accent: "#7C2D12",
  },
];
