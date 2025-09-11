"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Eye, EyeOff, Edit3, Check } from "lucide-react";
import { generateAdvancedPrompt, type PackageFormData } from "@/lib/promptEngineering";

interface PromptPreviewProps {
  formData: PackageFormData;
  onPromptUpdate?: (prompt: string) => void;
}

export default function PromptPreview({ formData, onPromptUpdate }: PromptPreviewProps) {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedPrompt, setEditedPrompt] = useState("");

  const generatedPrompt = generateAdvancedPrompt(formData);

  const handleShowPrompt = () => {
    setShowPrompt(!showPrompt);
    if (!showPrompt) {
      setEditedPrompt(generatedPrompt);
    }
  };

  const handleEditPrompt = () => {
    setIsEditing(true);
  };

  const handleSavePrompt = () => {
    setIsEditing(false);
    if (onPromptUpdate) {
      onPromptUpdate(editedPrompt);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedPrompt(generatedPrompt);
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-sm">
          <span>AI Prompt Preview</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleShowPrompt}
            className="flex items-center gap-2"
          >
            {showPrompt ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showPrompt ? "Hide" : "Show"} Prompt
          </Button>
        </CardTitle>
      </CardHeader>
      
      {showPrompt && (
        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-gray-500">
                This prompt will be sent to the AI model to generate your packaging design
              </Label>
              {!isEditing && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleEditPrompt}
                  className="flex items-center gap-2 text-xs"
                >
                  <Edit3 className="h-3 w-3" />
                  Edit
                </Button>
              )}
            </div>
            
            {isEditing ? (
              <div className="space-y-3">
                <Textarea
                  value={editedPrompt}
                  onChange={(e) => setEditedPrompt(e.target.value)}
                  className="min-h-[200px] text-xs font-mono"
                  placeholder="Edit your prompt here..."
                />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleSavePrompt}
                    className="flex items-center gap-2"
                  >
                    <Check className="h-3 w-3" />
                    Save Changes
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 p-3 rounded-md">
                <pre className="text-xs whitespace-pre-wrap font-mono text-gray-700">
                  {editedPrompt || generatedPrompt}
                </pre>
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
