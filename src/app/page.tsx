import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Network, Scale, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="w-full border-b border-border bg-background py-20 md:py-32 lg:py-40">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto grid max-w-5xl items-center gap-6 text-center">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                Deep Intelligence Into How Bitcoin Really Works
              </h1>
              <p className="mx-auto max-w-3xl text-lg text-muted-foreground md:text-xl">
                Observe protocol behavior, understand economic impact, and validate consensus rules in one unified platform.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/platform">Learn More</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/access">Request Access</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Three Layers Section */}
      <section className="w-full bg-secondary/30 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-3 lg:gap-16">
            <div className="flex flex-col items-center text-center">
              <Network className="mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-2 text-2xl font-bold text-foreground">Protocol Observability</h3>
              <p className="text-muted-foreground">
                Detects real-time network behavior, forks, and mempool patterns to answer: Is the network behaving normally or abnormally?
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Scale className="mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-2 text-2xl font-bold text-foreground">Economic Intelligence</h3>
              <p className="text-muted-foreground">
                Analyzes UTXO efficiency, fee pressure, and consolidation costs to answer: How does current behavior impact future costs?
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <ShieldCheck className="mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-2 text-2xl font-bold text-foreground">Protocol Rules Validation</h3>
              <p className="text-muted-foreground">
                Validates transactions and blocks against a structured representation of consensus rules to answer: Is this behavior valid?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Focus Section */}
      <section className="w-full py-20 md:py-32">
        <div className="container mx-auto grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
              Built for Engineers, by Engineers
            </h2>
            <p className="mx-auto max-w-3xl text-muted-foreground md:text-xl">
              BPIP is a protocol intelligence and observability system built for operators, infrastructure teams, and developers who require deep, reliable insight.
            </p>
          </div>
          <div className="mx-auto w-full max-w-4xl">
            <div className="grid grid-cols-1 gap-8 pt-8 sm:grid-cols-2">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle>Not a Blockchain Explorer</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Explorers show data. BPIP provides interpretation. We correlate events across layers to deliver actionable intelligence, not just raw metrics.</p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle>Not a Financial Product</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Our focus is protocol engineering, not market speculation. We provide tools for building and operating secure systems on Bitcoin.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
