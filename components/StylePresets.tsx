"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Palette, Sparkles, Coffee, Zap } from "lucide-react";

interface StylePreset {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  style: string;
  theme: string;
  color: string;
  promptAdditions: string;
}

const stylePresets: StylePreset[] = [
  {
    id: "luxury",
    name: "Luxury Premium",
    description: "High-end, sophisticated packaging with metallic accents",
    icon: <Sparkles className="h-4 w-4" />,
    style: "minimal",
    theme: "rich",
    color: "#000000",
    promptAdditions: "luxury premium packaging, gold foil accents, embossed details, high-end materials"
  },
  {
    id: "eco-friendly",
    name: "Eco Natural",
    description: "Sustainable, earth-friendly design with natural colors",
    icon: <Coffee className="h-4 w-4" />,
    style: "minimal",
    theme: "subtle",
    color: "#8B7355",
    promptAdditions: "eco-friendly sustainable packaging, kraft paper texture, natural earth tones, recyclable materials"
  },
  {
    id: "vibrant-youth",
    name: "Vibrant Youth",
    description: "Bold, energetic design targeting young demographics",
    icon: <Zap className="h-4 w-4" />,
    style: "bold-and-colorful",
    theme: "vibrant",
    color: "#FF6B6B",
    promptAdditions: "youthful energetic packaging, bright gradient colors, modern typography, playful graphics"
  },
  {
    id: "artisanal",
    name: "Artisanal Craft",
    description: "Handcrafted, artisanal feel with traditional elements",
    icon: <Palette className="h-4 w-4" />,
    style: "minimal",
    theme: "rich",
    color: "#8B4513",
    promptAdditions: "artisanal handcrafted packaging, vintage typography, textured materials, authentic craft aesthetic"
  }
];

interface StylePresetsProps {
  onPresetSelect: (preset: StylePreset) => void;
  currentStyle?: string;
}

export default function StylePresets({ onPresetSelect, currentStyle }: StylePresetsProps) {
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

  const handlePresetClick = (preset: StylePreset) => {
    setSelectedPreset(preset.id);
    onPresetSelect(preset);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-sm flex items-center gap-2">
          <Palette className="h-4 w-4" />
          Style Presets
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 gap-3">
          {stylePresets.map((preset) => (
            <Button
              key={preset.id}
              variant={selectedPreset === preset.id ? "default" : "outline"}
              className={`h-auto p-3 flex flex-col items-start gap-2 ${
                selectedPreset === preset.id ? "bg-buttoncolor" : ""
              }`}
              onClick={() => handlePresetClick(preset)}
            >
              <div className="flex items-center gap-2 w-full">
                {preset.icon}
                <span className="font-medium text-sm">{preset.name}</span>
                <div 
                  className="w-4 h-4 rounded-full border border-gray-300 ml-auto"
                  style={{ backgroundColor: preset.color }}
                />
              </div>
              <p className="text-xs text-left opacity-80">
                {preset.description}
              </p>
              <div className="flex gap-1 flex-wrap">
                <Badge variant="secondary" className="text-xs">
                  {preset.style === "minimal" ? "Minimal" : "Bold"}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {preset.theme}
                </Badge>
              </div>
            </Button>
          ))}
        </div>
        
        {selectedPreset && (
          <div className="mt-4 p-3 bg-blue-50 rounded-md">
            <p className="text-xs text-blue-700">
              ✨ Style preset applied! The form fields have been updated and additional style prompts have been added.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
