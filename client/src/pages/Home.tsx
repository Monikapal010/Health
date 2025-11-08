import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, Brain, Users, BarChart3 } from "lucide-react";
import heroImage from "@assets/generated_images/Health_dashboard_hero_illustration_4542592f.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden bg-gradient-to-br from-primary to-blue-700">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-white">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight" data-testid="text-hero-title">
                A Clear View to Better Health
              </h1>
              <p className="text-lg md:text-xl text-white/90" data-testid="text-hero-subtitle">
                Your smart health companion for monitoring daily vitals, predicting risks early, and connecting with doctors for real-time insights.
              </p>
              <div className="flex gap-4 pt-4">
                <Link href="/register">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="rounded-full px-8"
                    data-testid="button-get-started"
                  >
                    Get Started
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                    data-testid="button-login"
                  >
                    Login
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src={heroImage}
                alt="Health monitoring dashboard illustration"
                className="rounded-lg shadow-2xl"
                data-testid="img-hero"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-features-title">
            Why Choose Health-Lens?
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="text-features-subtitle">
            Comprehensive health tracking with AI-powered insights
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card data-testid="card-feature-tracking">
            <CardContent className="p-6 text-center space-y-4">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Daily Tracking</h3>
              <p className="text-sm text-muted-foreground">
                Monitor heart rate, blood pressure, sugar levels, and symptoms daily
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-feature-ai">
            <CardContent className="p-6 text-center space-y-4">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">AI Predictions</h3>
              <p className="text-sm text-muted-foreground">
                Get early risk predictions powered by intelligent health analysis
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-feature-doctor">
            <CardContent className="p-6 text-center space-y-4">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Doctor Connectivity</h3>
              <p className="text-sm text-muted-foreground">
                Allow your doctors to monitor your health trends in real-time
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-feature-insights">
            <CardContent className="p-6 text-center space-y-4">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Visual Insights</h3>
              <p className="text-sm text-muted-foreground">
                Interactive charts and graphs to understand your health patterns
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 text-center bg-accent/30 rounded-lg p-8">
          <p className="text-xl italic text-muted-foreground" data-testid="text-quote">
            "Health is the real wealth"
          </p>
        </div>
      </div>
    </div>
  );
}
