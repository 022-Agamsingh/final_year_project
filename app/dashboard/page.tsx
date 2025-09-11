"use client";
import { useState } from "react";
import AppBar from "@/components/AppBar";
import DashBoardForm from "@/components/DashBoardForm";
import GenerateDesign from "@/components/GenerateDesign";
import SideBar from "@/components/SideBar";
import PromptExamples from "@/components/PromptExamples";

export default function Dashboard() {
  const [generatedImages, setGeneratedImages] = useState<
    { imageURL: string }[]
  >([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<"generate" | "examples">("generate");

  return (
    <div className='flex flex-col min-h-screen h-full font-normal'>
      <AppBar />
      <div className='flex flex-row justify-start'>
        <SideBar />
        <div className="flex-1 flex flex-col">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 px-4">
            <div className="flex space-x-8">
              <button
                onClick={() => setActiveTab("generate")}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "generate"
                    ? "border-buttoncolor text-buttoncolor"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Generate Design
              </button>
              <button
                onClick={() => setActiveTab("examples")}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "examples"
                    ? "border-buttoncolor text-buttoncolor"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Prompt Examples
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 flex">
            {activeTab === "generate" ? (
              <>
                <DashBoardForm
                  onStartGenerating={(state) => setIsGenerating(state)}
                  onImagesGenerated={(imgs) => setGeneratedImages(imgs)}
                />
                <GenerateDesign images={generatedImages} isGenerating={isGenerating} />
              </>
            ) : (
              <div className="flex-1 p-6 overflow-auto">
                <PromptExamples />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
