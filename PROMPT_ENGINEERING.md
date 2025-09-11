# Prompt Engineering Implementation Guide

## Overview

This project implements comprehensive prompt engineering techniques to generate high-quality packaging designs using AI. The system uses structured prompts, style-specific templates, and advanced configuration options.

## Key Features

### 1. **Advanced Prompt Generation**

Located in `lib/promptEngineering.ts`, this system includes:

- **Style-specific templates** for different design approaches
- **Theme-based enhancements** for color and mood specification
- **Package type specifications** with technical details
- **Quality enhancers** for professional results

### 2. **Prompt Structure**

#### Base Template

```
Professional product packaging design photograph, studio lighting, commercial quality:

[STYLE PREFIX] [PACKAGE STRUCTURE]

PRODUCT DETAILS:
- Brand: [Brand Name]
- Product: [Product Name]
- Subtitle: [Product Subtitle]
- Description: [Product Description]

DESIGN SPECIFICATIONS:
- Package Type: [Type] - [Structure Details]
- Style: [Style] - [Style Emphasis]
- Theme: [Theme] - [Color Description], [Mood]
- Primary Color: [Color Name] ([Hex]) as dominant accent

TECHNICAL REQUIREMENTS:
- [Package-specific features]
- Professional studio lighting
- High-resolution quality
- Clean background

VISUAL ELEMENTS:
- [Custom illustrations or complementary graphics]
- Typography hierarchy
- [Mood and feeling]
- Premium material appearance

COMPOSITION:
- Professional commercial photography style
- 3/4 angle view
- Retail presentation quality

Style keywords: [Relevant keywords]
Negative prompt: [Unwanted elements]
```

### 3. **Style Templates**

#### Minimal Style

- **Prefix**: "Clean, minimalist packaging design with"
- **Emphasis**: "white space, simple typography, and subtle branding"
- **Aesthetics**: "scandinavian-inspired, zen-like simplicity, premium feel"

#### Bold and Colorful Style

- **Prefix**: "Vibrant, eye-catching packaging design featuring"
- **Emphasis**: "bold colors, dynamic graphics, and strong visual impact"
- **Aesthetics**: "energetic, playful, attention-grabbing, modern pop art inspired"

### 4. **Theme Enhancements**

| Theme    | Color Description                            | Mood                                      |
| -------- | -------------------------------------------- | ----------------------------------------- |
| Monotone | Single-color palette with tonal variations   | Sophisticated, timeless, classic elegance |
| Vibrant  | Bright, saturated colors with high contrast  | Energetic, youthful, dynamic excitement   |
| Subtle   | Muted, soft tones with gentle gradients      | Calm, refined, understated luxury         |
| Rich     | Deep, luxurious colors with metallic accents | Premium, opulent, sophisticated depth     |

### 5. **Package Specifications**

Each package type includes:

- **Structure**: Physical form and construction
- **Features**: Functional elements (closures, windows, etc.)
- **Dimensions**: Orientation and proportions

Example for box packaging:

```typescript
"box": {
  structure: "rigid cardboard construction",
  features: "fold lines, opening mechanism, structural integrity",
  dimensions: "rectangular prism with defined faces"
}
```

## Implementation Components

### 1. **PromptPreview Component**

- Shows generated prompt to users
- Allows manual editing of prompts
- Real-time preview updates

### 2. **AdvancedSettings Component**

- Model selection
- Aspect ratio options
- Quality settings
- Creativity and style strength sliders

### 3. **StylePresets Component**

- Quick-apply style templates
- Predefined combinations of style, theme, and color
- Visual preview of style characteristics

### 4. **Enhanced API Route**

- Handles custom prompts
- Processes advanced settings
- Dynamic dimension calculation
- Error handling and logging

## Usage Examples

### Basic Usage

```typescript
import { generateAdvancedPrompt } from "@/lib/promptEngineering";

const formData = {
  brandName: "EcoBlend",
  productName: "Organic Coffee",
  packageType: "standup-bag",
  productStyle: "minimal",
  theme: "rich",
  color: "#8B4513",
  // ... other fields
};

const prompt = generateAdvancedPrompt(formData);
```

### Custom Prompt Enhancement

```typescript
import { validateAndEnhancePrompt } from "@/lib/promptEngineering";

const userPrompt = "Create a coffee package design...";
const enhancedPrompt = validateAndEnhancePrompt(userPrompt);
```

### Style-Specific Parameters

```typescript
import { getStyleSpecificParameters } from "@/lib/promptEngineering";

const params = getStyleSpecificParameters("minimal");
// Returns: { guidanceScale: 7.5, steps: 30, strength: 0.8 }
```

## Best Practices

### 1. **Prompt Optimization**

- Use specific, descriptive language
- Include technical requirements
- Specify lighting and composition
- Add negative prompts to avoid unwanted elements

### 2. **Style Consistency**

- Maintain consistent terminology across styles
- Use style-specific keywords
- Balance creativity with control

### 3. **Quality Enhancement**

- Include professional photography terms
- Specify material textures
- Mention lighting conditions
- Request high-resolution output

### 4. **User Experience**

- Provide prompt preview functionality
- Allow manual prompt editing
- Offer style presets for quick setup
- Include advanced settings for power users

## Customization

### Adding New Styles

1. Update `STYLE_TEMPLATES` in `promptEngineering.ts`
2. Add corresponding parameters in `getStyleSpecificParameters`
3. Update form components to include new options

### Adding New Themes

1. Extend `THEME_ENHANCEMENTS` object
2. Update theme selection components
3. Test prompt generation with new themes

### Adding Package Types

1. Add specifications to `PACKAGE_SPECIFICATIONS`
2. Update package type selection
3. Ensure proper prompt integration

## Performance Considerations

- Prompt generation is fast (synchronous)
- Image generation is the bottleneck
- Use appropriate image dimensions
- Implement proper error handling
- Cache generated prompts if needed

## Troubleshooting

### Common Issues

1. **Poor Image Quality**

   - Increase resolution in advanced settings
   - Add more quality enhancers to prompt
   - Adjust style strength parameters

2. **Inconsistent Results**

   - Use fixed seeds for reproducibility
   - Strengthen style adherence settings
   - Add more specific descriptive terms

3. **API Errors**
   - Check Runware API key
   - Verify parameter compatibility
   - Handle rate limiting appropriately

### Debug Mode

Enable detailed logging in the API route to see:

- Generated prompts
- API parameters
- Response details
- Error messages

## Future Enhancements

1. **AI-Powered Prompt Optimization**

   - Analyze successful prompts
   - Auto-suggest improvements
   - Learn from user preferences

2. **Multi-Model Support**

   - Support different AI models
   - Model-specific optimizations
   - Performance comparisons

3. **Prompt Templates**

   - User-created templates
   - Industry-specific presets
   - Community sharing

4. **A/B Testing**
   - Compare prompt variations
   - Measure success metrics
   - Optimize automatically
