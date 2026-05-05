import axios from "axios";

export interface RunwareRequest {
    positivePrompt: string;
    negativePrompt?: string;
    quality?: string;
    aspetRatio?: string;
    styleStrength?: number;
    modifyImageMode?: string;
    numberResults?: number;
}

export interface RunwareResponse {
    data?: {
        imageUris?: string[];
    };
    imageUris?: string[];
    success?: boolean;
    error?: {
        message?: string;
    };
}

// Runware specific models
export const RUNWARE_MODELS = {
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
    }
};

export const generateFromRunware = async (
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
): Promise<RunwareResponse> => {
    try {
        const apiKey = process.env.RUNWARE_API_KEY;

        if (!apiKey) {
            console.error("Runware API key not found in environment variables");
            return {
                success: false,
                error: { message: "Runware API key not configured" }
            };
        }

        // Extract model version from model string (e.g., "runware:100@1" -> "100")
        const modelVersion = model.split(":")[1]?.split("@")[0] || "100";

        const requestBody: any = {
            positivePrompt: prompt,
            model: parseInt(modelVersion),
            numberResults: options?.imageCount || 1,
        };

        // Add negative prompt if provided
        if (options?.negativePrompt) {
            requestBody.negativePrompt = options.negativePrompt;
        }

        // Add aspect ratio if specified
        if (options?.aspectRatio) {
            requestBody.aspetRatio = options.aspectRatio; // Note: Runware API uses "aspetRatio" (typo in their API)
        }

        // Add quality settings
        if (options?.quality) {
            requestBody.quality = options.quality;
        }

        // Add style strength if specified
        if (options?.styleStrength) {
            requestBody.styleStrength = options.styleStrength;
        }

        console.log(`Calling Runware API with model: ${model}`);
        console.log("Request body:", JSON.stringify(requestBody, null, 2));

        const response = await axios.post(
            "https://api.runware.ai/v1/image/generate",
            requestBody,
            {
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                },
                timeout: 120000, // 2 minute timeout
            }
        );

        console.log("Runware response:", response.data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            const errorMsg = error.response?.data?.error?.message || error.message;
            console.error("Runware API Error:", errorMsg);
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

// Extract image URL from Runware response
export const extractRunwareImageURL = (response: any): string | null => {
    try {
        // Check for images in the Runware response format
        if (response.data?.imageUris && Array.isArray(response.data.imageUris) && response.data.imageUris.length > 0) {
            console.log("Found image URL in data.imageUris format");
            return response.data.imageUris[0];
        }

        // Fallback: check alternative response format
        if (response.imageUris && Array.isArray(response.imageUris) && response.imageUris.length > 0) {
            console.log("Found image URL in imageUris format");
            return response.imageUris[0];
        }
    } catch (error) {
        console.error("Error extracting image URL:", error);
    }
    return null;
};

export const getRunwareModelsByCategory = () => {
    const grouped: { [key: string]: any[] } = {};

    Object.entries(RUNWARE_MODELS).forEach(([key, value]) => {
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
