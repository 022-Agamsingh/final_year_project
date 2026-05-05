import { Label } from "@radix-ui/react-label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Slider } from "../ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Leaf } from "lucide-react";

export interface SustainabilityParameters {
  wasteClassification: {
    wetWasteMark: boolean;
    dryWasteMark: boolean;
    hazardousWasteMark: boolean;
    compostableCertification: boolean;
    resinCode: string; // 1-7 for plastics
  };
  reusability: {
    useCycles: number; // 3+ for sustainable
    hasRefillMechanism: boolean;
    washableSurface: boolean;
    depositReturnScheme: boolean;
  };
  ecoComposition: {
    recycledContentPercentage: number; // 0-100
    monomaterialDesign: boolean;
    noBPA: boolean;
    noPFAS: boolean;
    bioBased: boolean;
    lightweighting: boolean;
  };
}

type SustainabilitySectionProps = {
  sustainability: SustainabilityParameters;
  onChange: (sustainability: SustainabilityParameters) => void;
};

export function SustainabilitySection({
  sustainability,
  onChange,
}: SustainabilitySectionProps) {
  const handleWasteChange = (
    field: keyof SustainabilityParameters["wasteClassification"],
    value: any
  ) => {
    onChange({
      ...sustainability,
      wasteClassification: {
        ...sustainability.wasteClassification,
        [field]: value,
      },
    });
  };

  const handleReusabilityChange = (
    field: keyof SustainabilityParameters["reusability"],
    value: any
  ) => {
    onChange({
      ...sustainability,
      reusability: {
        ...sustainability.reusability,
        [field]: value,
      },
    });
  };

  const handleEcoChange = (
    field: keyof SustainabilityParameters["ecoComposition"],
    value: any
  ) => {
    onChange({
      ...sustainability,
      ecoComposition: {
        ...sustainability.ecoComposition,
        [field]: value,
      },
    });
  };

  return (
    <div className="space-y-4">
      {/* Waste Classification & Labeling */}
      <Card className="border border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Leaf className="h-5 w-5 text-green-600" />
            Waste Classification & Labeling
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="wetWaste"
                checked={sustainability.wasteClassification.wetWasteMark}
                onChange={(e) => handleWasteChange("wetWasteMark", e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="wetWaste" className="text-sm cursor-pointer">
                Wet Waste Segregation Mark (Green Ring - CPCB)
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="dryWaste"
                checked={sustainability.wasteClassification.dryWasteMark}
                onChange={(e) => handleWasteChange("dryWasteMark", e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="dryWaste" className="text-sm cursor-pointer">
                Dry Waste Segregation Mark (Blue Ring - CPCB)
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="hazardousWaste"
                checked={sustainability.wasteClassification.hazardousWasteMark}
                onChange={(e) => handleWasteChange("hazardousWasteMark", e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="hazardousWaste" className="text-sm cursor-pointer">
                Hazardous Waste Mark (Red Ring - CPCB)
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="compostable"
                checked={sustainability.wasteClassification.compostableCertification}
                onChange={(e) =>
                  handleWasteChange("compostableCertification", e.target.checked)
                }
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="compostable" className="text-sm cursor-pointer">
                Compostable Certification (BIS IS 17088)
              </Label>
            </div>

            <div className="flex flex-col gap-2">
              <Label className="text-sm">Plastic Resin Code (ISO 1043)</Label>
              <Select
                value={sustainability.wasteClassification.resinCode}
                onValueChange={(value) => handleWasteChange("resinCode", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select resin code" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="1">
                      #1 - PET (Polyethylene Terephthalate)
                    </SelectItem>
                    <SelectItem value="2">
                      #2 - HDPE (High-Density Polyethylene)
                    </SelectItem>
                    <SelectItem value="3">
                      #3 - PVC (Polyvinyl Chloride)
                    </SelectItem>
                    <SelectItem value="4">
                      #4 - LDPE (Low-Density Polyethylene)
                    </SelectItem>
                    <SelectItem value="5">
                      #5 - PP (Polypropylene)
                    </SelectItem>
                    <SelectItem value="6">
                      #6 - PS (Polystyrene)
                    </SelectItem>
                    <SelectItem value="7">
                      #7 - Other/Multilayer
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reusability & Refillability */}
      <Card className="border border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Leaf className="h-5 w-5 text-blue-600" />
            Reusability & Refillability
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <Label className="text-sm">
                  Minimum Use Cycles (Recommended: 3+)
                </Label>
                <span className="text-sm font-semibold text-blue-600">
                  {sustainability.reusability.useCycles}x
                </span>
              </div>
              <Slider
                value={[sustainability.reusability.useCycles]}
                onValueChange={(value) =>
                  handleReusabilityChange("useCycles", value[0])
                }
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Single use</span>
                <span>Multiple uses</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="refillMechanism"
                checked={sustainability.reusability.hasRefillMechanism}
                onChange={(e) =>
                  handleReusabilityChange("hasRefillMechanism", e.target.checked)
                }
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="refillMechanism" className="text-sm cursor-pointer">
                Designed Refill Mechanism (Lid, Opening System)
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="washable"
                checked={sustainability.reusability.washableSurface}
                onChange={(e) =>
                  handleReusabilityChange("washableSurface", e.target.checked)
                }
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="washable" className="text-sm cursor-pointer">
                Washable Surface for Sanitization
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="depositReturn"
                checked={sustainability.reusability.depositReturnScheme}
                onChange={(e) =>
                  handleReusabilityChange("depositReturnScheme", e.target.checked)
                }
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="depositReturn" className="text-sm cursor-pointer">
                Participates in Deposit-Return Scheme
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Material & Eco-Composition */}
      <Card className="border border-amber-200 bg-amber-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Leaf className="h-5 w-5 text-amber-600" />
            Material & Eco-Composition
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <Label className="text-sm">Recycled Content Percentage</Label>
                <span className="text-sm font-semibold text-amber-600">
                  {sustainability.ecoComposition.recycledContentPercentage}%
                </span>
              </div>
              <Slider
                value={[sustainability.ecoComposition.recycledContentPercentage]}
                onValueChange={(value) =>
                  handleEcoChange("recycledContentPercentage", value[0])
                }
                max={100}
                min={0}
                step={5}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Virgin Material</span>
                <span>Fully Recycled</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="monomaterial"
                checked={sustainability.ecoComposition.monomaterialDesign}
                onChange={(e) =>
                  handleEcoChange("monomaterialDesign", e.target.checked)
                }
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="monomaterial" className="text-sm cursor-pointer">
                Monomaterial Design (Single material for easy recycling)
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="noBPA"
                checked={sustainability.ecoComposition.noBPA}
                onChange={(e) => handleEcoChange("noBPA", e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="noBPA" className="text-sm cursor-pointer">
                BPA-Free Formulation
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="noPFAS"
                checked={sustainability.ecoComposition.noPFAS}
                onChange={(e) => handleEcoChange("noPFAS", e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="noPFAS" className="text-sm cursor-pointer">
                PFAS-Free (No Forever Chemicals)
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="bioBased"
                checked={sustainability.ecoComposition.bioBased}
                onChange={(e) => handleEcoChange("bioBased", e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="bioBased" className="text-sm cursor-pointer">
                Bio-Based Materials (Plant-Origin)
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="lightweighting"
                checked={sustainability.ecoComposition.lightweighting}
                onChange={(e) =>
                  handleEcoChange("lightweighting", e.target.checked)
                }
                className="h-4 w-4 rounded"
              />
              <Label htmlFor="lightweighting" className="text-sm cursor-pointer">
                Lightweighting (Minimal Material Without Compromise)
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
