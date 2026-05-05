

export interface SustainabilityParameters {
  wasteClassification: {
    wetWasteMark: boolean;
    dryWasteMark: boolean;
    hazardousWasteMark: boolean;
    compostableCertification: boolean;
    resinCode: string;
  };
  reusability: {
    useCycles: number;
    hasRefillMechanism: boolean;
    washableSurface: boolean;
    depositReturnScheme: boolean;
  };
  ecoComposition: {
    recycledContentPercentage: number;
    monomaterialDesign: boolean;
    noBPA: boolean;
    noPFAS: boolean;
    bioBased: boolean;
    lightweighting: boolean;
  };
}

export interface PackageFormData {
  brandName: string;
  productName: string;
  productSubtitle: string;
  productDescription: string;
  packageType: string;
  productStyle: string;
  theme: string;
  color: string;
  illustrationDescription: string;
  variations: string;
  sustainability?: SustainabilityParameters;
  researchModelId?: string;
  researchPhase?: string;
}


const STYLE_TEMPLATES = {
  minimal: {
    prefix: "Clean, minimalist packaging design with",
    emphasis: "white space, simple typography, and subtle branding",
    aesthetics: "scandinavian-inspired, zen-like simplicity, premium feel"
  },
  "bold-and-colorful": {
    prefix: "Vibrant, eye-catching packaging design featuring",
    emphasis: "bold colors, dynamic graphics, and strong visual impact",
    aesthetics: "energetic, playful, attention-grabbing, modern pop art inspired"
  }
};

// Theme-specific enhancements
const THEME_ENHANCEMENTS = {
  monotone: {
    colorDescription: "single-color palette with tonal variations",
    mood: "sophisticated, timeless, classic elegance"
  },
  vibrant: {
    colorDescription: "bright, saturated colors with high contrast",
    mood: "energetic, youthful, dynamic excitement"
  },
  subtle: {
    colorDescription: "muted, soft tones with gentle gradients",
    mood: "calm, refined, understated luxury"
  },
  rich: {
    colorDescription: "deep, luxurious colors with metallic accents",
    mood: "premium, opulent, sophisticated depth"
  }
};

// Package type specific details
const PACKAGE_SPECIFICATIONS = {
  "standup-bag": {
    structure: "flexible standing pouch with bottom gusset",
    features: "resealable zip closure, clear window panel option",
    dimensions: "portrait orientation, stable base"
  },
  "tote-bag": {
    structure: "fabric or sturdy paper bag with handles",
    features: "reinforced handles, brand placement on front panel",
    dimensions: "vertical rectangular format"
  },
  "glass-bottle": {
    structure: "transparent or colored glass container",
    features: "label application area, cap/cork closure",
    dimensions: "cylindrical form with neck"
  },
  "glass-jar": {
    structure: "wide-mouth glass container",
    features: "screw-on lid, full-wrap label area",
    dimensions: "short cylindrical or rounded form"
  },
  "box": {
    structure: "rigid cardboard construction",
    features: "fold lines, opening mechanism, structural integrity",
    dimensions: "rectangular prism with defined faces"
  },
  "packet": {
    structure: "flat flexible packaging",
    features: "tear notch, product visibility window option",
    dimensions: "rectangular flat profile"
  }
};

// Function to generate sustainability-specific prompt sections
function generateSustainabilityPrompt(sustainability: SustainabilityParameters): string {
  const sections: string[] = [];

  // Waste Classification section
  const wasteMarks: string[] = [];
  if (sustainability.wasteClassification.wetWasteMark) wasteMarks.push("wet waste segregation marking (green ring)");
  if (sustainability.wasteClassification.dryWasteMark) wasteMarks.push("dry waste segregation marking (blue ring)");
  if (sustainability.wasteClassification.hazardousWasteMark) wasteMarks.push("hazardous waste marking (red ring) - CPCB compliant");

  if (wasteMarks.length > 0 || sustainability.wasteClassification.compostableCertification || sustainability.wasteClassification.resinCode) {
    sections.push(`
SUSTAINABILITY & WASTE CLASSIFICATION:
${wasteMarks.map(mark => `- Include ${mark}`).join('\n')}
${sustainability.wasteClassification.compostableCertification ? '- Display compostable certification logo (BIS IS 17088 certified)' : ''}
${sustainability.wasteClassification.resinCode ? `- Display resin code #${sustainability.wasteClassification.resinCode} (ISO 1043 plastic recycling symbol)` : ''}
${wasteMarks.length > 0 || sustainability.wasteClassification.compostableCertification ? '- All labels positioned prominently and legibly, compliant with India\'s Plastic Waste Management Rules' : ''}`);
  }

  // Reusability section
  if (sustainability.reusability.useCycles > 1 || sustainability.reusability.hasRefillMechanism ||
    sustainability.reusability.washableSurface || sustainability.reusability.depositReturnScheme) {
    sections.push(`
REUSABILITY & REFILLABILITY:
- Design must support minimum ${sustainability.reusability.useCycles} use cycles with durable construction
${sustainability.reusability.hasRefillMechanism ? '- Refill mechanism visible (opening/closure system designed for easy reuse)' : ''}
${sustainability.reusability.washableSurface ? '- Washable, cleanable surface designed for sanitization and repeated use' : ''}
${sustainability.reusability.depositReturnScheme ? '- Include deposit-return scheme marking/barcode area visible for circular economy participation' : ''}
- Reinforced corners and edges visible for multiple handling cycles
- Reusable packaging appearance with premium durability`);
  }

  // Material section
  if (sustainability.ecoComposition.recycledContentPercentage > 0 || sustainability.ecoComposition.monomaterialDesign ||
    sustainability.ecoComposition.noBPA || sustainability.ecoComposition.noPFAS ||
    sustainability.ecoComposition.bioBased || sustainability.ecoComposition.lightweighting) {
    sections.push(`
MATERIAL & ECO-COMPOSITION:
${sustainability.ecoComposition.recycledContentPercentage > 0 ? `- Recycled content: ${sustainability.ecoComposition.recycledContentPercentage}% (visible quality despite recycled material)` : ''}
${sustainability.ecoComposition.monomaterialDesign ? '- Monomaterial design (single material type visible for easy recycling, no mixed materials)' : ''}
${sustainability.ecoComposition.noBPA ? '- BPA-free formulation (no chemical warning labels visible)' : ''}
${sustainability.ecoComposition.noPFAS ? '- PFAS-free eco-friendly material (no harmful forever chemicals)' : ''}
${sustainability.ecoComposition.bioBased ? '- Bio-based materials appearance (plant-origin materials, natural aesthetic visual cues)' : ''}
${sustainability.ecoComposition.lightweighting ? '- Minimalist material usage without compromising structural integrity or premium feel' : ''}
- Material sustainability transparency: shows recyclability potential and eco-friendly credentials`);
  }

  return sections.join('\n');
}

// Advanced prompt engineering function
export function generateAdvancedPrompt(formData: PackageFormData): string {
  const style = STYLE_TEMPLATES[formData.productStyle as keyof typeof STYLE_TEMPLATES];
  const theme = THEME_ENHANCEMENTS[formData.theme as keyof typeof THEME_ENHANCEMENTS];
  const packageSpec = PACKAGE_SPECIFICATIONS[formData.packageType as keyof typeof PACKAGE_SPECIFICATIONS];

  // Extract color name from hex
  const colorName = hexToColorName(formData.color);

  let prompt = `
Professional product packaging design photograph, studio lighting, commercial quality:

${style.prefix} ${packageSpec.structure}.

PRODUCT DETAILS:
- Brand: "${formData.brandName}" (prominent, memorable typography)
- Product: "${formData.productName}" (clear, readable hierarchy)
- Subtitle: "${formData.productSubtitle}" (supporting information)
- Description: ${formData.productDescription}

DESIGN SPECIFICATIONS:
- Package Type: ${formData.packageType} - ${packageSpec.structure}
- Style: ${formData.productStyle} - ${style.emphasis}
- Theme: ${formData.theme} - ${theme.colorDescription}, ${theme.mood}
- Primary Color: ${colorName} (${formData.color}) as dominant accent
- Aesthetic: ${style.aesthetics}

TECHNICAL REQUIREMENTS:
- ${packageSpec.features}
- ${packageSpec.dimensions}
- High-resolution product photography style
- Professional studio lighting with soft shadows
- Clean background (white or subtle gradient)
- Sharp focus on packaging details

VISUAL ELEMENTS:
${formData.illustrationDescription ?
      `- Custom illustration: ${formData.illustrationDescription}` :
      '- Complementary graphics that enhance brand identity'
    }
- Typography hierarchy: Brand name most prominent, product name secondary
- ${theme.mood} overall mood and feeling
- Premium material appearance with realistic textures

COMPOSITION:
- Center the package in frame
- 3/4 angle view showing multiple faces
- Professional commercial photography style
- Consistent with high-end retail presentation

Style keywords: ${style.aesthetics}, ${theme.mood}, commercial photography, product design, packaging design, ${colorName} accent, ${formData.productStyle} aesthetic`;

  // Add sustainability section if provided
  if (formData.sustainability) {
    prompt += '\n' + generateSustainabilityPrompt(formData.sustainability);
  }

  prompt += `

Negative prompt: blurry, low quality, amateur photography, distorted proportions, poor lighting, cluttered background, illegible text
`.trim();

  return prompt;
}

// Helper function to convert hex to approximate color name
function hexToColorName(hex: string): string {
  const colorMap: { [key: string]: string } = {
    '#FF0000': 'red', '#00FF00': 'green', '#0000FF': 'blue',
    '#FFFF00': 'yellow', '#FF00FF': 'magenta', '#00FFFF': 'cyan',
    '#FFA500': 'orange', '#800080': 'purple', '#FFC0CB': 'pink',
    '#A52A2A': 'brown', '#808080': 'gray', '#000000': 'black',
    '#FFFFFF': 'white', '#C7B4B2': 'beige'
  };

  // Simple hex to RGB conversion for basic color detection
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  // Find closest color name
  if (r > 200 && g > 200 && b > 200) return 'light';
  if (r < 50 && g < 50 && b < 50) return 'dark';
  if (r > g && r > b) return 'red';
  if (g > r && g > b) return 'green';
  if (b > r && b > g) return 'blue';
  if (r > 150 && g > 150) return 'yellow';
  if (r > 150 && b > 150) return 'purple';
  if (g > 150 && b > 150) return 'cyan';

  return 'neutral';
}

// Generate negative prompt to avoid unwanted elements
export function generateNegativePrompt(): string {
  return `
blurry, low quality, amateur, distorted, poor lighting, cluttered background, 
illegible text, unprofessional, sketch, cartoon, unrealistic, 
low resolution, pixelated, artifacts, watermark, logo overlay,
poor composition, off-center, tilted, cropped edges, 
bad typography, unreadable fonts, color bleeding, oversaturated
`.trim();
}

// Prompt validation and enhancement
export function validateAndEnhancePrompt(prompt: string): string {
  // Add quality enhancers
  const qualityEnhancers = [
    "professional product photography",
    "studio lighting",
    "high resolution",
    "commercial quality",
    "detailed textures",
    "sharp focus"
  ];

  // Check if prompt has quality indicators
  const hasQualityTerms = qualityEnhancers.some(term =>
    prompt.toLowerCase().includes(term.toLowerCase())
  );

  if (!hasQualityTerms) {
    return `${prompt}\n\nQuality enhancers: ${qualityEnhancers.join(', ')}`;
  }

  return prompt;
}

// Generate style-specific parameters
export function getStyleSpecificParameters(style: string) {
  const parameterMap = {
    minimal: {
      guidanceScale: 7.5,
      steps: 30,
      strength: 0.8
    },
    "bold-and-colorful": {
      guidanceScale: 8.5,
      steps: 35,
      strength: 0.9
    }
  };

  return parameterMap[style as keyof typeof parameterMap] || {
    guidanceScale: 7.5,
    steps: 30,
    strength: 0.8
  };
}
