"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Settings, RotateCcw } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { OPENROUTER_MODELS } from "@/lib/openrouterService";

interface AdvancedSettingsProps {
  onSettingsChange: (settings: AdvancedSettings) => void;
}

export interface AdvancedSettings {
  model: string;
  aspectRatio: string;
  quality: string;
  creativity: number;
  styleStrength: number;
  imageCount: number;
}

const defaultSettings: AdvancedSettings = {
  model: "stabilityai/stable-diffusion-3.5-large",
  aspectRatio: "1:1",
  quality: "standard",
  creativity: 7,
  styleStrength: 8,
  imageCount: 1
};

// Group models by category for better UI
const groupModelsByCategory = () => {
  const grouped: { [key: string]: [string, typeof OPENROUTER_MODELS[keyof typeof OPENROUTER_MODELS]][] } = {};

  Object.entries(OPENROUTER_MODELS).forEach(([key, value]) => {
    if (!grouped[value.category]) {
      grouped[value.category] = [];
    }
    grouped[value.category].push([key, value]);
  });

  return grouped;
};

export default function AdvancedSettings({ onSettingsChange }: AdvancedSettingsProps) {
  const [settings, setSettings] = useState<AdvancedSettings>(defaultSettings);
  const [isOpen, setIsOpen] = useState(false);
  const modelsByCategory = groupModelsByCategory();

  const handleSettingChange = (key: keyof AdvancedSettings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const resetToDefaults = () => {
    setSettings(defaultSettings);
    onSettingsChange(defaultSettings);
  };

  return (
    <Card className="w-full">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
            <CardTitle className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Advanced Settings
              </span>
              <span className="text-xs text-gray-500">
                {isOpen ? "Hide" : "Show"}
              </span>
            </CardTitle>
          </CardHeader>
        </CollapsibleTrigger>
        
        <CollapsibleContent>
          <CardContent className="space-y-4">
            {/* Model Selection */}
            <div className="space-y-2">
              <Label className="text-sm">AI Model Provider</Label>
              <Select
                value={settings.model}
                onValueChange={(value) => handleSettingChange("model", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(modelsByCategory).map(([category, models]) => (
                    <SelectGroup key={category}>
                      <SelectLabel className="text-xs font-semibold text-gray-600">{category}</SelectLabel>
                      {models.map(([modelId, modelInfo]) => (
                        <SelectItem key={modelId} value={modelId}>
                          <div className="flex flex-col">
                            <span className="font-medium">{modelInfo.label}</span>
                            <span className="text-xs text-gray-500">{modelInfo.description}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Aspect Ratio */}
            <div className="space-y-2">
              <Label className="text-sm">Aspect Ratio</Label>
              <Select
                value={settings.aspectRatio}
                onValueChange={(value) => handleSettingChange("aspectRatio", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1:1">Square (1:1)</SelectItem>
                  <SelectItem value="4:3">Standard (4:3)</SelectItem>
                  <SelectItem value="3:4">Portrait (3:4)</SelectItem>
                  <SelectItem value="16:9">Wide (16:9)</SelectItem>
                  <SelectItem value="9:16">Tall (9:16)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Quality */}
            <div className="space-y-2">
              <Label className="text-sm">Image Quality</Label>
              <Select
                value={settings.quality}
                onValueChange={(value) => handleSettingChange("quality", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft (Fast)</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="high">High Quality</SelectItem>
                  <SelectItem value="ultra">Ultra (Slow)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Creativity Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label className="text-sm">Creativity Level</Label>
                <span className="text-xs text-gray-500">{settings.creativity}/10</span>
              </div>
              <Slider
                value={[settings.creativity]}
                onValueChange={(value: number[]) => handleSettingChange("creativity", value[0])}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>Conservative</span>
                <span>Balanced</span>
                <span>Creative</span>
              </div>
            </div>

            {/* Style Strength */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label className="text-sm">Style Adherence</Label>
                <span className="text-xs text-gray-500">{settings.styleStrength}/10</span>
              </div>
              <Slider
                value={[settings.styleStrength]}
                onValueChange={(value: number[]) => handleSettingChange("styleStrength", value[0])}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>Loose</span>
                <span>Moderate</span>
                <span>Strict</span>
              </div>
            </div>

            {/* Reset Button */}
            <div className="pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={resetToDefaults}
                className="flex items-center gap-2"
              >
                <RotateCcw className="h-3 w-3" />
                Reset to Defaults
              </Button>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
