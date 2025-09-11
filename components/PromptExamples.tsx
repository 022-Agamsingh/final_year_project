"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Code, Copy, CheckCircle } from "lucide-react";
import { generateAdvancedPrompt, type PackageFormData } from "@/lib/promptEngineering";

const exampleFormData: PackageFormData[] = [
  {
    brandName: "EcoBlend",
    productName: "Organic Coffee",
    productSubtitle: "100% Arabica Beans",
    productDescription: "Single-origin coffee from sustainable farms",
    packageType: "standup-bag",
    productStyle: "minimal",
    theme: "rich",
    color: "#8B4513",
    illustrationDescription: "Coffee bean illustration with farm landscape",
    variations: "1N"
  },
  {
    brandName: "VitalBoost",
    productName: "Energy Drink",
    productSubtitle: "Natural Energy Boost",
    productDescription: "Organic ingredients, zero sugar, natural caffeine",
    packageType: "glass-bottle",
    productStyle: "bold-and-colorful",
    theme: "vibrant",
    color: "#FF6B35",
    illustrationDescription: "Lightning bolt and citrus fruit graphics",
    variations: "1N"
  },
  {
    brandName: "PureEssence",
    productName: "Lavender Soap",
    productSubtitle: "Handcrafted Natural Soap",
    productDescription: "Organic lavender oil, moisturizing shea butter",
    packageType: "box",
    productStyle: "minimal",
    theme: "subtle",
    color: "#9B7EDD",
    illustrationDescription: "Watercolor lavender sprigs",
    variations: "1N"
  }
];

export default function PromptExamples() {
  const [selectedExample, setSelectedExample] = useState(0);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyPrompt = async (index: number) => {
    const prompt = generateAdvancedPrompt(exampleFormData[index]);
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy prompt:', err);
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code className="h-5 w-5" />
          Prompt Engineering Examples
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Example Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {exampleFormData.map((example, index) => (
            <Button
              key={index}
              variant={selectedExample === index ? "default" : "outline"}
              className={`h-auto p-4 flex flex-col items-start gap-2 ${
                selectedExample === index ? "bg-buttoncolor" : ""
              }`}
              onClick={() => setSelectedExample(index)}
            >
              <div className="text-left">
                <h3 className="font-semibold">{example.brandName}</h3>
                <p className="text-sm opacity-80">{example.productName}</p>
                <div className="flex gap-1 mt-2">
                  <Badge variant="secondary" className="text-xs">
                    {example.productStyle === "minimal" ? "Minimal" : "Bold"}
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    {example.theme}
                  </Badge>
                </div>
              </div>
            </Button>
          ))}
        </div>

        {/* Product Details */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-3">Product Configuration</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Brand:</span>
              <p className="font-medium">{exampleFormData[selectedExample].brandName}</p>
            </div>
            <div>
              <span className="text-gray-600">Package:</span>
              <p className="font-medium">{exampleFormData[selectedExample].packageType}</p>
            </div>
            <div>
              <span className="text-gray-600">Style:</span>
              <p className="font-medium">{exampleFormData[selectedExample].productStyle}</p>
            </div>
            <div>
              <span className="text-gray-600">Theme:</span>
              <p className="font-medium">{exampleFormData[selectedExample].theme}</p>
            </div>
          </div>
        </div>

        {/* Generated Prompt */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Generated Prompt</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCopyPrompt(selectedExample)}
              className="flex items-center gap-2"
            >
              {copiedIndex === selectedExample ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copiedIndex === selectedExample ? "Copied!" : "Copy Prompt"}
            </Button>
          </div>
          
          <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-auto max-h-96">
            <pre className="whitespace-pre-wrap">
              {generateAdvancedPrompt(exampleFormData[selectedExample])}
            </pre>
          </div>
        </div>

        {/* Prompt Analysis */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2 text-blue-900">Prompt Engineering Techniques Used</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium text-blue-800 mb-1">Structure Elements:</h4>
              <ul className="list-disc list-inside text-blue-700 space-y-1">
                <li>Professional photography context</li>
                <li>Hierarchical information organization</li>
                <li>Technical specifications</li>
                <li>Quality enhancement keywords</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-blue-800 mb-1">Style Adaptations:</h4>
              <ul className="list-disc list-inside text-blue-700 space-y-1">
                <li>Style-specific descriptive language</li>
                <li>Theme-appropriate mood setting</li>
                <li>Package-type technical details</li>
                <li>Negative prompt generation</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Comparison */}
        <div className="space-y-3">
          <h3 className="font-semibold">Before vs After Prompt Engineering</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2 text-red-700">❌ Basic Prompt</h4>
              <div className="bg-red-50 p-3 rounded text-sm">
                <code>
                  "Create a package design for {exampleFormData[selectedExample].brandName} {exampleFormData[selectedExample].productName}"
                </code>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-2 text-green-700">✅ Enhanced Prompt</h4>
              <div className="bg-green-50 p-3 rounded text-sm">
                <p>• Professional photography context</p>
                <p>• Detailed product specifications</p>
                <p>• Style and theme guidance</p>
                <p>• Technical requirements</p>
                <p>• Quality enhancers</p>
                <p>• Composition instructions</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
