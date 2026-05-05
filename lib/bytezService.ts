import axios from "axios";

export interface BytezGenerateRequest {
    model: string;
    prompt: string;
    negativePrompt?: string;
    aspectRatio?: string;
    quality?: string;
    creativity?: number;
    styleStrength?: number;
    imageCount?: number;
}

export interface BytezGenerateResponse {
    imageURL?: string;
    imageURLs?: string[];
    data?: {
        imageURL?: string;
        imageURLs?: string[];
    };
    success?: boolean;
    error?: string;
}

// Available models through Bytez
export const AVAILABLE_MODELS = {
    "stable-diffusion": {
        label: "Stable Diffusion",
        category: "Open Source",
        description: "Fast, reliable open-source model"
    },
    "stable-diffusion-xl": {
        label: "Stable Diffusion XL",
        category: "Open Source",
        description: "Higher quality Stable Diffusion variant"
    },
    "dalle": {
        label: "OpenAI DALL-E 3",
        category: "OpenAI",
        description: "Advanced realistic image generation"
    },
    "dalle-2": {
        label: "OpenAI DALL-E 2",
        category: "OpenAI",
        description: "High-quality image generation"
    },
    "gemini-imagen3": {
        label: "Google Gemini Imagen 3",
        category: "Google",
        description: "Advanced image generation with deep understanding"
    },
    "runware-diffusion": {
        label: "Runware Diffusion",
        category: "Runware",
        description: "Optimized fast generation"
    },
    "groq-api": {
        label: "Groq (Ultra Fast)",
        category: "Groq",
        description: "Extremely fast inference"
    },
    "stability-ai": {
        label: "Stability AI",
        category: "Stability",
        description: "Latest Stable Diffusion models"
    }
};

export const generateFromBytez = async (
    prompt: string,
    model: string,
    options?: Partial<BytezGenerateRequest>
): Promise<BytezGenerateResponse> => {
    try {
        const requestBody: BytezGenerateRequest = {
            model: model,
            prompt: prompt,
            negativePrompt: options?.negativePrompt,
            aspectRatio: options?.aspectRatio || "1:1",
            quality: options?.quality || "standard",
            creativity: options?.creativity || 7,
            styleStrength: options?.styleStrength || 8,
            imageCount: options?.imageCount || 1,
        };

        const response = await axios.post(
            "https://api.bytez.ai/v1/generate",
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${process.env.NEXT_PUBLIC_BYTEZ_API_KEY || process.env.BYTEZ_API_KEY}`,
                    "Content-Type": "application/json",
                },
                timeout: 120000, // 2 minute timeout for image generation
            }
        );

        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error("Bytez API Error:", error.response?.data || error.message);
            return {
                success: false,
                error: error.response?.data?.message || "Failed to generate image",
            };
        }
        console.error("Unexpected error:", error);
        return {
            success: false,
            error: "An unexpected error occurred",
        };
    }
};

// Helper function to extract image URL from response
export const extractImageURL = (response: BytezGenerateResponse): string | null => {
    if (response.imageURL) return response.imageURL;
    if (response.imageURLs && response.imageURLs[0]) return response.imageURLs[0];
    if (response.data?.imageURL) return response.data.imageURL;
    if (response.data?.imageURLs && response.data.imageURLs[0]) return response.data.imageURLs[0];
    return null;
};

// Get all available models grouped by category
export const getModelsByCategory = () => {
    const grouped: { [key: string]: typeof AVAILABLE_MODELS[keyof typeof AVAILABLE_MODELS][] } = {};

    Object.entries(AVAILABLE_MODELS).forEach(([key, value]) => {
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
