import { NextResponse, NextRequest } from "next/server";
import {
  generateAdvancedPrompt,
  generateNegativePrompt,
  validateAndEnhancePrompt,
  type PackageFormData
} from "@/lib/promptEngineering";
import {
  generateFromOpenRouter,
  extractOpenRouterImageURL,
  OPENROUTER_MODELS,
} from "@/lib/openrouterService";

export const POST = async (req: NextRequest) => {
  const requestData = await req.json();
  const { customPrompt, advancedSettings, ...formData } = requestData;

  console.log("Received form data:", formData);
  console.log("Advanced settings:", advancedSettings);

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
  console.log("Using model:", advancedSettings?.model || "stabilityai/stable-diffusion-3.5-large");

  const selectedModel = advancedSettings?.model || "stabilityai/stable-diffusion-3.5-large";
  const isRunwareModel = selectedModel.startsWith("runware:");

  try {
    if (isRunwareModel) {
      // Use Runware SDK for Runware models
      console.log(`Generating with Runware model: ${selectedModel}`);
      const { Runware } = await import("@runware/sdk-js");
      const runware = new Runware({
        apiKey: process.env.RUNWARE_API_KEY ?? "",
      });

      const response = await runware.requestImages({
        positivePrompt: finalPrompt,
        negativePrompt: negativePrompt,
        model: selectedModel,
        width: 512,
        height: 512,
        numberResults: formData.variations === "1N" ? 1 : 4,
        seed: Math.floor(Math.random() * 1000000),
      });

      console.log("Runware response:", response);
      return NextResponse.json({
        images: response?.images?.map((img: any) => ({ imageURL: img.imageURL || img })) || [],
        success: true,
        model: selectedModel,
      });
    } else {
      // Use OpenRouter for all other models
      console.log(`Generating with OpenRouter model: ${selectedModel}`);

      const openrouterResponse = await generateFromOpenRouter(
        finalPrompt,
        selectedModel,
        {
          negativePrompt,
          aspectRatio: advancedSettings?.aspectRatio || "1:1",
          quality: advancedSettings?.quality || "standard",
          creativity: advancedSettings?.creativity || 7,
          styleStrength: advancedSettings?.styleStrength || 8,
          imageCount: formData.variations === "1N" ? 1 : 4,
        }
      );

      console.log("OpenRouter response:", openrouterResponse);

      // Extract image URL from response
      const imageURL = extractOpenRouterImageURL(openrouterResponse);

      if (imageURL) {
        return NextResponse.json({
          images: [imageURL],
          success: true,
          model: selectedModel,
        });
      }

      // Check for errors
      if (openrouterResponse.error?.message) {
        console.error(`OpenRouter error: ${openrouterResponse.error.message}`);
        return NextResponse.json(
          {
            error: openrouterResponse.error.message,
            model: selectedModel,
          },
          { status: 500 }
        );
      }

      return NextResponse.json(
        {
          error: "No image URL received from OpenRouter",
          model: selectedModel,
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error generating images:", error);
    return NextResponse.json(
      {
        error: "Failed to generate images",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
};
