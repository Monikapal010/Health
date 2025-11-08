import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const mockVitalsData = [
  { date: "Mon", heartRate: 72, bloodPressure: 120, sugarLevel: 95 },
  { date: "Tue", heartRate: 75, bloodPressure: 118, sugarLevel: 92 },
  { date: "Wed", heartRate: 70, bloodPressure: 122, sugarLevel: 98 },
  { date: "Thu", heartRate: 73, bloodPressure: 119, sugarLevel: 94 },
  { date: "Fri", heartRate: 71, bloodPressure: 121, sugarLevel: 96 },
  { date: "Sat", heartRate: 74, bloodPressure: 117, sugarLevel: 93 },
  { date: "Sun", heartRate: 72, bloodPressure: 120, sugarLevel: 95 },
];

const mockSymptomsData = [
  { name: "Headache", value: 3, color: "hsl(var(--chart-1))" },
  { name: "Fatigue", value: 5, color: "hsl(var(--chart-2))" },
  { name: "Dizziness", value: 2, color: "hsl(var(--chart-3))" },
  { name: "None", value: 12, color: "hsl(var(--chart-4))" },
];

export default function HealthCharts() {
  return (
    <div className="grid gap-6 md:grid-cols-2" data-testid="health-charts">
      <Card className="col-span-full md:col-span-2" data-testid="card-vitals-chart">
        <CardHeader>
          <CardTitle data-testid="text-vitals-title">Health Vitals Trends (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockVitalsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="date"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="heartRate"
                stroke="hsl(217 91% 45%)"
                strokeWidth={2}
                name="Heart Rate (bpm)"
              />
              <Line
                type="monotone"
                dataKey="bloodPressure"
                stroke="hsl(0 84% 42%)"
                strokeWidth={2}
                name="Blood Pressure (mmHg)"
              />
              <Line
                type="monotone"
                dataKey="sugarLevel"
                stroke="hsl(142 76% 36%)"
                strokeWidth={2}
                name="Sugar Level (mg/dL)"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card data-testid="card-symptoms-chart">
        <CardHeader>
          <CardTitle data-testid="text-symptoms-title">Symptom Frequency</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mockSymptomsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => entry.name}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {mockSymptomsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
