"use client";
import { Label } from "@radix-ui/react-label";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { Sparkle } from "lucide-react";
import { useState } from "react";
import { ProductInfoSection } from "./form/ProductInfoSection";
import { PackageDetailsSection } from "./form/PackageDetailsSection";
import { ThemeColorSection } from "./form/ThemeColorSection";
import { VariationsSection } from "./form/VariationsSection";
import { SustainabilitySection, type SustainabilityParameters } from "./form/SustainabilitySection";
import PromptPreview from "./PromptPreview";
import AdvancedSettings, { type AdvancedSettings as AdvancedSettingsType } from "./AdvancedSettings";
import StylePresets from "./StylePresets";
import axios from "axios";
import { type PackageFormData } from "@/lib/promptEngineering";

type DashBoardFormProps = {
  onStartGenerating: (state: boolean) => void;
  onImagesGenerated: (imgs: { imageURL: string }[]) => void;
};

export default function DashBoardForm({
  onStartGenerating,
  onImagesGenerated,
}: DashBoardFormProps) {
  const [formData, setFormData] = useState<PackageFormData>({
    brandName: "",
    productName: "",
    productSubtitle: "",
    productDescription: "",
    packageType: "box",
    productStyle: "minimal",
    theme: "rich",
    color: "#c7b4b2",
    illustrationDescription: "",
    variations: "1N",
    sustainability: {
      wasteClassification: {
        wetWasteMark: false,
        dryWasteMark: false,
        hazardousWasteMark: false,
        compostableCertification: false,
        resinCode: "none",
      },
      reusability: {
        useCycles: 3,
        hasRefillMechanism: false,
        washableSurface: false,
        depositReturnScheme: false,
      },
      ecoComposition: {
        recycledContentPercentage: 50,
        monomaterialDesign: false,
        noBPA: false,
        noPFAS: false,
        bioBased: false,
        lightweighting: false,
      },
    },
  });

  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [advancedSettings, setAdvancedSettings] = useState<AdvancedSettingsType>({
    model: "runware:100@1",
    aspectRatio: "1:1",
    quality: "standard",
    creativity: 7,
    styleStrength: 8,
    imageCount: 1
  });

  const handleFormChange = (field: keyof PackageFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSustainabilityChange = (sustainability: SustainabilityParameters) => {
    setFormData((prev) => ({ ...prev, sustainability }));
  };

  const handlePromptUpdate = (prompt: string) => {
    setCustomPrompt(prompt);
  };

  const handleAdvancedSettingsChange = (settings: AdvancedSettingsType) => {
    setAdvancedSettings(settings);
  };

  const handleStylePresetSelect = (preset: any) => {
    // Update form data with preset values
    setFormData(prev => ({
      ...prev,
      productStyle: preset.style,
      theme: preset.theme,
      color: preset.color,
      illustrationDescription: prev.illustrationDescription 
        ? `${prev.illustrationDescription}, ${preset.promptAdditions}`
        : preset.promptAdditions
    }));
  };

  return (
    <div className='flex flex-col border-r max-w-2xl mx-auto p-4 gap-4'>
      <ProductInfoSection
        brandName={formData.brandName}
        productName={formData.productName}
        productSubtitle={formData.productSubtitle}
        productDescription={formData.productDescription}
        onChange={(field, value) => handleFormChange(field, value)}
      />

      <Separator />

      <StylePresets 
        onPresetSelect={handleStylePresetSelect}
        currentStyle={formData.productStyle}
      />

      <PackageDetailsSection
        packageType={formData.packageType}
        productStyle={formData.productStyle}
        onChange={(field, value) => handleFormChange(field, value)}
      />

      <ThemeColorSection
        theme={formData.theme}
        color={formData.color}
        onChange={(field, value) => handleFormChange(field, value)}
      />

      <div className='flex flex-col gap-2'>
        <Label className='text-sm'>Illustration Description</Label>
        <Textarea
          placeholder='It will represent your design based on the provided product name & style'
          value={formData.illustrationDescription}
          onChange={(e) =>
            handleFormChange("illustrationDescription", e.target.value)
          }
        />
      </div>

      <Separator />

      {/* Sustainability Parameters */}
      {formData.sustainability && (
        <SustainabilitySection
          sustainability={formData.sustainability}
          onChange={handleSustainabilityChange}
        />
      )}

      <Separator />

      <VariationsSection
        variations={formData.variations}
        onSelect={(value) => handleFormChange("variations", value)}
      />

      <PromptPreview 
        formData={formData}
        onPromptUpdate={handlePromptUpdate}
      />

      <AdvancedSettings 
        onSettingsChange={handleAdvancedSettingsChange}
      />

      <Button
        className='bg-buttoncolor'
        onClick={async () => {
          onStartGenerating(true);
          try {
            const requestData = {
              ...formData,
              customPrompt,
              advancedSettings
            };
            const response = await axios.post("/api/generate", requestData);
            
            // Handle both Runware and Bytez response formats
            let images: { imageURL: string }[] = [];
            
            if (response.data.images) {
              // Bytez format
              images = response.data.images.map((url: string) => ({ imageURL: url }));
            } else if (Array.isArray(response.data)) {
              // Runware format (array)
              images = response.data;
            } else if (response.data.data && Array.isArray(response.data.data)) {
              // Alternative Runware format
              images = response.data.data;
            }
            
            onImagesGenerated(images.slice(0, 4));
          } catch (error) {
            console.error("Error generating images:", error);
            // Handle error - maybe show a toast or alert
            alert("Failed to generate images. Please check the console for details.");
          } finally {
            onStartGenerating(false);
          }
        }}
      >
        <div className='flex items-center gap-2 text-white'>
          <Sparkle className='w-4 h-4' />
          Generate
        </div>
      </Button>
    </div>
  );
}
