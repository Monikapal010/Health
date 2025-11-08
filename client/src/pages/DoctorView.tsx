import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Heart, Droplet, Clock } from "lucide-react";

const mockPatients = [
  {
    id: "1",
    name: "Sarah Johnson",
    lastUpdate: "2 hours ago",
    heartRate: 75,
    bloodPressure: "120/80",
    sugarLevel: 98,
    risk: "Low",
    riskColor: "bg-green-500",
  },
  {
    id: "2",
    name: "Michael Chen",
    lastUpdate: "5 hours ago",
    heartRate: 88,
    bloodPressure: "135/85",
    sugarLevel: 112,
    risk: "Moderate",
    riskColor: "bg-yellow-500",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    lastUpdate: "1 hour ago",
    heartRate: 72,
    bloodPressure: "118/78",
    sugarLevel: 92,
    risk: "Low",
    riskColor: "bg-green-500",
  },
  {
    id: "4",
    name: "David Kim",
    lastUpdate: "8 hours ago",
    heartRate: 95,
    bloodPressure: "145/92",
    sugarLevel: 125,
    risk: "High",
    riskColor: "bg-red-500",
  },
  {
    id: "5",
    name: "Jessica Taylor",
    lastUpdate: "3 hours ago",
    heartRate: 70,
    bloodPressure: "115/75",
    sugarLevel: 88,
    risk: "Low",
    riskColor: "bg-green-500",
  },
  {
    id: "6",
    name: "Robert Martinez",
    lastUpdate: "6 hours ago",
    heartRate: 82,
    bloodPressure: "128/82",
    sugarLevel: 105,
    risk: "Moderate",
    riskColor: "bg-yellow-500",
  },
];

export default function DoctorView() {
  const [, setLocation] = useLocation();
  const [doctorName, setDoctorName] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("userRole");
    const name = localStorage.getItem("userName");

    if (!token) {
      setLocation("/login");
      return;
    }

    if (role !== "doctor") {
      setLocation("/dashboard");
      return;
    }

    setDoctorName(name || "Doctor");
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome">
            Welcome, Dr. {doctorName}
          </h1>
          <p className="text-muted-foreground" data-testid="text-subtitle">
            Monitor your patients' health summaries and track their progress
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockPatients.map((patient) => (
            <Card
              key={patient.id}
              className={`hover-elevate cursor-pointer border-l-4 ${
                patient.risk === "High"
                  ? "border-l-red-500"
                  : patient.risk === "Moderate"
                  ? "border-l-yellow-500"
                  : "border-l-green-500"
              }`}
              data-testid={`card-patient-${patient.id}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg" data-testid={`text-patient-name-${patient.id}`}>
                    {patient.name}
                  </CardTitle>
                  <Badge
                    className={`${patient.riskColor} text-white border-0`}
                    data-testid={`badge-risk-${patient.id}`}
                  >
                    {patient.risk}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span data-testid={`text-last-update-${patient.id}`}>{patient.lastUpdate}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <Heart className="h-4 w-4 text-red-500" />
                    <span className="text-muted-foreground">Heart Rate</span>
                  </div>
                  <span className="font-semibold" data-testid={`text-heart-rate-${patient.id}`}>
                    {patient.heartRate} bpm
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <Activity className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Blood Pressure</span>
                  </div>
                  <span className="font-semibold" data-testid={`text-bp-${patient.id}`}>
                    {patient.bloodPressure}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <Droplet className="h-4 w-4 text-blue-500" />
                    <span className="text-muted-foreground">Sugar Level</span>
                  </div>
                  <span className="font-semibold" data-testid={`text-sugar-${patient.id}`}>
                    {patient.sugarLevel} mg/dL
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
