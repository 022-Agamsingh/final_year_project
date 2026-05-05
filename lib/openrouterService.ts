import axios from "axios";
import { generateFromRunware, extractRunwareImageURL, RunwareResponse } from "./runwareService";

export interface OpenRouterRequest {
    model: string;
    messages?: any[];
    prompt?: string;
    image_url?: string;
    max_tokens?: number;
    temperature?: number;
}

export interface OpenRouterResponse {
    data?: {
        url?: string;
        urls?: string[];
    };
    choices?: any[];
    images?: string[];
    success?: boolean;
    error?: {
        message?: string;
    };
}

// OpenRouter models for image generation
export const OPENROUTER_MODELS = {
    // "openai/dall-e-3": {
    //     label: "OpenAI DALL-E 3",
    //     category: "Image Generation",
    //     description: "Most realistic, professional packaging designs",
    //     type: "image"
    // },
    // "stabilityai/stable-diffusion-3.5-large": {
    //     label: "Stable Diffusion 3.5 Large",
    //     category: "Open Source",
    //     description: "Fast, reliable high-quality generation",
    //     type: "image"
    // },
    // "stabilityai/stable-diffusion-3-large": {
    //     label: "Stable Diffusion 3 Large",
    //     category: "Open Source",
    //     description: "Superior quality open-source model",
    //     type: "image"
    // },
    // "stabilityai/stable-diffusion-xl": {
    //     label: "Stable Diffusion XL",
    //     category: "Open Source",
    //     description: "Extended model with better quality",
    //     type: "image"
    // },
    // "black-forest-labs/flux-pro": {
    //     label: "Flux Pro",
    //     category: "Open Source",
    //     description: "Ultra-fast, high-quality generation",
    //     type: "image"
    // },
    // "black-forest-labs/flux-realism": {
    //     label: "Flux Realism",
    //     category: "Open Source",
    //     description: "Realistic photographic style",
    //     type: "image"
    // },
    // "black-forest-labs/flux-schnell": {
    //     label: "Flux Schnell",
    //     category: "Open Source",
    //     description: "Fastest Flux model, instant generation",
    //     type: "image"
    // },
    "openai/gpt-5-image": {
        label: "OpenAI GPT-5 Image",
        category: "OpenAI",
        description: "Advanced image generation with GPT-5 reasoning capabilities",
        type: "image"
    },
    "sourceful/riverflow-v2-pro": {
        label: "Sourceful Riverflow V2 Pro",
        category: "Sourceful",
        description: "Professional image generation with advanced editing capabilities",
        type: "image"
    },
    "google/gemini-3.1-flash-image-preview": {
        label: "Google Nano Banana 2 (Gemini 3.1 Flash Image Preview)",
        category: "Google",
        description: "Fast, efficient image generation with advanced previews",
        type: "image"
    },

    // Runware models - routed directly to Runware API
    "runware:100@1": {
        label: "Runware Standard",
        category: "Runware",
        description: "Fast and reliable Runware model",
        type: "image"
    },
    "runware:101@1": {
        label: "Runware Pro",
        category: "Runware",
        description: "Enhanced quality Runware model",
        type: "image"
    },
    "runware:102@1": {
        label: "Runware Ultra",
        category: "Runware",
        description: "Premium quality Runware model",
        type: "image"
    },
    "openai/gpt-5-image-mini": {
        label: "OpenAI GPT-5 Image Mini",
        category: "OpenAI",
        description: "Fast and efficient GPT-5 image generation",
        type: "image"
    },
    "bytedance-seed/seedream-4.5": {
        label: "ByteDance Seedream 4.5",
        category: "ByteDance",
        description: "High-quality image generation with advanced features",
        type: "image"
    }
};

export const generateFromOpenRouter = async (
    prompt: string,
    model: string,
    options?: {
        negativePrompt?: string;
        aspectRatio?: string;
        quality?: string;
        creativity?: number;
        styleStrength?: number;
        imageCount?: number;
    }
): Promise<OpenRouterResponse | RunwareResponse> => {
    // Check if this is a Runware model and route accordingly
    if (model.startsWith("runware:")) {
        console.log("Routing Runware model to Runware API");
        return generateFromRunware(prompt, model, options);
    }

    try {
        const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_KEY || process.env.OPENROUTER_API_KEY;

        if (!apiKey) {
            console.error("OpenRouter API key not found in environment variables");
            return {
                success: false,
                error: { message: "OpenRouter API key not configured" }
            };
        }

        // Determine which modalities this model supports
        // Some models output only images, others output both image and text
        const imageOnlyModels = ["sourceful/riverflow-v2-pro", "openai/gpt-5-image", "openai/gpt-5-image-mini", "bytedance-seed/seedream-4.5"];
        const modalities = imageOnlyModels.includes(model) ? ["image"] : ["image", "text"];

        const requestBody: any = {
            model: model,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            modalities: modalities, // Per OpenRouter docs - use appropriate modalities for each model
            temperature: (options?.creativity || 7) / 10, // Convert 1-10 to 0.1-1.0
            max_tokens: 512, // Reduced for image generation providers
        };

        // Add negative prompt if provided
        if (options?.negativePrompt) {
            requestBody.messages[0].content += `\n\nDO NOT include: ${options.negativePrompt}`;
        }

        // Only add image_config for models that support it (not for image-only models)
        // Image-only providers may reject this parameter
        if (!imageOnlyModels.includes(model) && (options?.aspectRatio || options?.quality)) {
            requestBody.image_config = {};
            if (options?.aspectRatio) {
                requestBody.image_config.aspect_ratio = options.aspectRatio;
            }
            if (options?.quality === "high") {
                requestBody.image_config.image_size = "4K";
            } else if (options?.quality === "standard") {
                requestBody.image_config.image_size = "2K";
            } else {
                requestBody.image_config.image_size = "1K";
            }
        }

        console.log(`Calling OpenRouter with model: ${model}`);
        console.log("Request body:", JSON.stringify(requestBody, null, 2));
        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            requestBody,
            {
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "HTTP-Referer": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}`,
                    "X-Title": "Package Design Generator",
                    "Content-Type": "application/json",
                },
                timeout: 120000, // 2 minute timeout
            }
        );

        console.log("OpenRouter response:", response.data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            const errorMsg = error.response?.data?.error?.message || error.message;
            console.error("OpenRouter API Error:", errorMsg);
            return {
                success: false,
                error: { message: String(errorMsg) }
            };
        }
        console.error("Unexpected error:", error);
        return {
            success: false,
            error: { message: "An unexpected error occurred" }
        };
    }
};

// Extract image URL from OpenRouter or Runware response
// For OpenRouter: choices[0].message.images[].image_url.url
// For Runware: data.imageUris[0] or imageUris[0]
export const extractOpenRouterImageURL = (response: any): string | null => {
    try {
        // Check for Runware response format first
        if (response.data?.imageUris && Array.isArray(response.data.imageUris) && response.data.imageUris.length > 0) {
            console.log("Found image URL in Runware data.imageUris format");
            return response.data.imageUris[0];
        }

        // Alternative Runware format
        if (response.imageUris && Array.isArray(response.imageUris) && response.imageUris.length > 0) {
            console.log("Found image URL in Runware imageUris format");
            return response.imageUris[0];
        }

        // Check for OpenRouter images in the documented response format
        const message = response.choices?.[0]?.message;
        if (message?.images && Array.isArray(message.images) && message.images.length > 0) {
            // Extract first image URL from base64 data URL
            const imageUrl = message.images[0]?.image_url?.url;
            if (imageUrl) {
                console.log("Found image URL in message.images format");
                return imageUrl;
            }
        }

        // Fallback: check alternative response formats for OpenRouter
        if (response.data?.url) return response.data.url;
        if (response.data?.urls && response.data.urls[0]) return response.data.urls[0];
        if (response.images && response.images[0]) return response.images[0];
    } catch (error) {
        console.error("Error extracting image URL:", error);
    }
    return null;
};

export const getOpenRouterModelsByCategory = () => {
    const grouped: { [key: string]: any[] } = {};

    Object.entries(OPENROUTER_MODELS).forEach(([key, value]) => {
        if (!grouped[value.category]) {
            grouped[value.category] = [];
        }
        grouped[value.category].push({
            ...value,
            id: key,
        });
    });

    return grouped;
};
