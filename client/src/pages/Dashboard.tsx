import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import StatCard from "@/components/StatCard";
import HealthForm from "@/components/HealthForm";
import HealthCharts from "@/components/HealthCharts";
import { Heart, Droplet, Activity, BadgeCheck } from "lucide-react";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("userRole");
    const name = localStorage.getItem("userName");

    if (!token) {
      setLocation("/login");
      return;
    }

    if (role === "doctor") {
      setLocation("/doctor");
      return;
    }

    setUserName(name || "User");
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome">
            Welcome to Your Health Dashboard, {userName}
          </h1>
          <p className="text-muted-foreground" data-testid="text-subtitle">
            Track your daily vitals and monitor your health trends
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <StatCard
            title="Average Heart Rate"
            value="72 bpm"
            icon={Heart}
            iconColor="text-red-500"
            testId="stat-heart-rate"
          />
          <StatCard
            title="Last Sugar Reading"
            value="95 mg/dL"
            icon={Droplet}
            iconColor="text-blue-500"
            testId="stat-sugar"
          />
          <StatCard
            title="AI Risk Prediction"
            value="Low"
            icon={Activity}
            iconColor="text-green-500"
            testId="stat-risk"
          />
        </div>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-blue-500/10 px-4 py-2 rounded-full border border-primary/20 mb-6">
            <BadgeCheck className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary" data-testid="text-ai-badge">
              AI-powered Insights
            </span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          <div>
            <HealthForm />
          </div>
          <div className="space-y-6">
            <HealthCharts />
          </div>
        </div>
      </div>
    </div>
  );
}
