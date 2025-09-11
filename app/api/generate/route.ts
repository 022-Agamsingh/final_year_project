import { NextResponse, NextRequest } from "next/server";
import { Runware } from "@runware/sdk-js";
import { 
  generateAdvancedPrompt, 
  generateNegativePrompt, 
  validateAndEnhancePrompt,
  getStyleSpecificParameters,
  type PackageFormData 
} from "@/lib/promptEngineering";

export const POST = async (req: NextRequest) => {
  const requestData = await req.json();
  const { customPrompt, advancedSettings, ...formData } = requestData;
  
  console.log("Received form data:", formData);
  console.log("Custom prompt:", customPrompt);
  console.log("Advanced settings:", advancedSettings);
  
  const runware = new Runware({
    apiKey: process.env.RUNWARE_API_KEY ?? "",
  });

  // Use custom prompt if provided, otherwise generate advanced prompt
  let finalPrompt: string;
  if (customPrompt && customPrompt.trim()) {
    finalPrompt = customPrompt;
  } else {
    const basePrompt = generateAdvancedPrompt(formData);
    finalPrompt = validateAndEnhancePrompt(basePrompt);
  }

  const negativePrompt = generateNegativePrompt();

  console.log("Final prompt:", finalPrompt);
  console.log("Negative prompt:", negativePrompt);

  // Calculate dimensions based on aspect ratio
  const getDimensions = (aspectRatio: string, quality: string) => {
    const baseSize = quality === "high" ? 768 : quality === "ultra" ? 1024 : 512;
    
    switch (aspectRatio) {
      case "1:1":
        return { width: baseSize, height: baseSize };
      case "4:3":
        return { width: Math.round(baseSize * 1.33), height: baseSize };
      case "3:4":
        return { width: baseSize, height: Math.round(baseSize * 1.33) };
      case "16:9":
        return { width: Math.round(baseSize * 1.78), height: baseSize };
      case "9:16":
        return { width: baseSize, height: Math.round(baseSize * 1.78) };
      default:
        return { width: baseSize, height: baseSize };
    }
  };

  const dimensions = getDimensions(
    advancedSettings?.aspectRatio || "1:1",
    advancedSettings?.quality || "standard"
  );

  try {
    const response = await runware.requestImages({
      positivePrompt: finalPrompt,
      negativePrompt: negativePrompt,
      model: advancedSettings?.model || "runware:100@1",
      width: dimensions.width,
      height: dimensions.height,
      numberResults: formData.variations === "1N" ? 1 : 4,
      // Add seed for reproducibility if needed
      seed: Math.floor(Math.random() * 1000000),
    });
    
    console.log("Runware response:", response);
    return NextResponse.json(response);
  } catch (error) {
    console.error("Error generating images:", error);
    return NextResponse.json(
      { error: "Failed to generate images", details: error }, 
      { status: 500 }
    );
  }
};
