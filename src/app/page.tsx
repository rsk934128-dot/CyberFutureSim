import Link from 'next/link';
import { Shield, BarChart, BrainCircuit, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-accent" />
            <h1 className="text-xl font-headline font-bold glowing-text">CyberFutureSim</h1>
          </div>
          <Button asChild>
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-6xl font-bold font-headline tracking-tight glowing-text">
              Simulate the Future of Cyber Warfare
            </h2>
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
              A governance-ready simulation platform demonstrating future offensive & defensive cyber scenarios with real-time analytics, audit trails, and investor-grade reporting.
            </p>
            <div className="mt-10">
              <Button size="lg" asChild>
                <Link href="/dashboard">
                  Start Simulating
                  <Zap className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-card/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold font-headline">Why CyberFutureSim?</h3>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                Understand, predict, and defend against the next generation of cyber threats.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-card/50 text-center">
                <CardHeader>
                  <div className="mx-auto bg-accent/10 p-3 rounded-full w-fit">
                    <BrainCircuit className="h-8 w-8 text-accent" />
                  </div>
                  <CardTitle className="font-headline mt-4">Dynamic Scenarios</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Simulate complex attacks like AI-driven phishing, quantum hacking, and more. Generate new scenarios with our AI engine.
                </CardContent>
              </Card>
              <Card className="bg-card/50 text-center">
                <CardHeader>
                  <div className="mx-auto bg-accent/10 p-3 rounded-full w-fit">
                    <BarChart className="h-8 w-8 text-accent" />
                  </div>
                  <CardTitle className="font-headline mt-4">Investor-Grade Analytics</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Get real-time risk scores, peak/average risk analysis, and auditable logs for every simulation.
                </CardContent>
              </Card>
              <Card className="bg-card/50 text-center">
                <CardHeader>
                  <div className="mx-auto bg-accent/10 p-3 rounded-full w-fit">
                    <Shield className="h-8 w-8 text-accent" />
                  </div>
                  <CardTitle className="font-headline mt-4">Governance-Ready</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Export comprehensive reports in PDF and CSV formats, perfect for stakeholders and internal audits.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-border/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CyberFutureSim. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
