import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Activity, Loader2, User, Stethoscope } from "lucide-react";

export default function Register() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const mockToken = "mock-jwt-token-" + Date.now();
    localStorage.setItem("token", mockToken);
    localStorage.setItem("userRole", formData.role);
    localStorage.setItem("userName", formData.name);

    toast({
      title: "Account created!",
      description: "Welcome to Health-Lens. Your journey to better health starts now.",
    });

    setIsLoading(false);
    setLocation(formData.role === "doctor" ? "/doctor" : "/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/">
            <div className="inline-flex items-center gap-2 cursor-pointer mb-6">
              <Activity className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">Health-Lens</span>
            </div>
          </Link>
        </div>

        <Card data-testid="card-register">
          <CardHeader>
            <CardTitle data-testid="text-register-title">Create Account</CardTitle>
            <CardDescription data-testid="text-register-description">
              Join Health-Lens to start tracking your health journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  data-testid="input-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  data-testid="input-email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  data-testid="input-password"
                />
              </div>

              <div className="space-y-3">
                <Label>I am a</Label>
                <RadioGroup
                  value={formData.role}
                  onValueChange={(value) => setFormData({ ...formData, role: value })}
                  data-testid="radio-role"
                >
                  <div className="flex gap-4">
                    <Card
                      className={`flex-1 cursor-pointer hover-elevate ${
                        formData.role === "patient" ? "border-primary" : ""
                      }`}
                      onClick={() => setFormData({ ...formData, role: "patient" })}
                      data-testid="card-role-patient"
                    >
                      <CardContent className="p-4 flex items-center gap-3">
                        <RadioGroupItem value="patient" id="patient" />
                        <div className="flex items-center gap-2">
                          <User className="h-5 w-5 text-primary" />
                          <Label htmlFor="patient" className="cursor-pointer font-medium">
                            Patient
                          </Label>
                        </div>
                      </CardContent>
                    </Card>

                    <Card
                      className={`flex-1 cursor-pointer hover-elevate ${
                        formData.role === "doctor" ? "border-primary" : ""
                      }`}
                      onClick={() => setFormData({ ...formData, role: "doctor" })}
                      data-testid="card-role-doctor"
                    >
                      <CardContent className="p-4 flex items-center gap-3">
                        <RadioGroupItem value="doctor" id="doctor" />
                        <div className="flex items-center gap-2">
                          <Stethoscope className="h-5 w-5 text-primary" />
                          <Label htmlFor="doctor" className="cursor-pointer font-medium">
                            Doctor
                          </Label>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </RadioGroup>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
                data-testid="button-submit"
              >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? "Creating account..." : "Create Account"}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login">
                  <span className="text-primary hover:underline cursor-pointer" data-testid="link-login">
                    Login here
                  </span>
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
