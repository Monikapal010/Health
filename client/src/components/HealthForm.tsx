import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface HealthFormProps {
  onSubmit?: (data: HealthFormData) => void;
}

export interface HealthFormData {
  heartRate: string;
  bloodPressureSystolic: string;
  bloodPressureDiastolic: string;
  sugarLevel: string;
  symptoms: string;
}

export default function HealthForm({ onSubmit }: HealthFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<HealthFormData>({
    heartRate: "",
    bloodPressureSystolic: "",
    bloodPressureDiastolic: "",
    sugarLevel: "",
    symptoms: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (onSubmit) {
      onSubmit(formData);
    }

    toast({
      title: "Success!",
      description: "Health data saved successfully.",
    });

    setIsLoading(false);
  };

  const handleReset = () => {
    setFormData({
      heartRate: "",
      bloodPressureSystolic: "",
      bloodPressureDiastolic: "",
      sugarLevel: "",
      symptoms: "",
    });
  };

  return (
    <Card data-testid="card-health-form">
      <CardHeader>
        <CardTitle data-testid="text-form-title">Daily Health Check-in</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="heartRate" className="text-sm font-medium">
              Heart Rate (bpm)
            </Label>
            <Input
              id="heartRate"
              type="number"
              placeholder="72"
              value={formData.heartRate}
              onChange={(e) => setFormData({ ...formData, heartRate: e.target.value })}
              data-testid="input-heart-rate"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="systolic" className="text-sm font-medium">
                BP Systolic
              </Label>
              <Input
                id="systolic"
                type="number"
                placeholder="120"
                value={formData.bloodPressureSystolic}
                onChange={(e) =>
                  setFormData({ ...formData, bloodPressureSystolic: e.target.value })
                }
                data-testid="input-bp-systolic"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="diastolic" className="text-sm font-medium">
                BP Diastolic
              </Label>
              <Input
                id="diastolic"
                type="number"
                placeholder="80"
                value={formData.bloodPressureDiastolic}
                onChange={(e) =>
                  setFormData({ ...formData, bloodPressureDiastolic: e.target.value })
                }
                data-testid="input-bp-diastolic"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sugar" className="text-sm font-medium">
              Blood Sugar Level (mg/dL)
            </Label>
            <Input
              id="sugar"
              type="number"
              step="0.1"
              placeholder="95"
              value={formData.sugarLevel}
              onChange={(e) => setFormData({ ...formData, sugarLevel: e.target.value })}
              data-testid="input-sugar-level"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="symptoms" className="text-sm font-medium">
              Symptoms (Optional)
            </Label>
            <Textarea
              id="symptoms"
              placeholder="Describe any symptoms you're experiencing..."
              value={formData.symptoms}
              onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
              className="min-h-24 resize-none"
              data-testid="input-symptoms"
            />
          </div>

          <div className="flex gap-4">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1"
              data-testid="button-submit"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? "Saving..." : "Submit"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={isLoading}
              data-testid="button-reset"
            >
              Reset
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
