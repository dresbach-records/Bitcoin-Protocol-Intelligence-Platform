import { PageHeader } from '@/components/site/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';

export default function PlatformPage() {
  return (
    <>
    <Header />
    <main className="flex-1">
    <div className="container py-12 md:py-20">
      <PageHeader
        title="A Unified Intelligence System"
        subtitle="BPIP integrates observability, economics, and rules into a single, correlated platform, providing clarity that isolated tools cannot."
      />

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-12">
        <Card className="bg-secondary/30">
          <CardHeader>
            <CardTitle>What Problems BPIP Solves</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>Operating Bitcoin infrastructure relies on fragmented tools that fail to answer critical questions about network health, risk, and cost.</p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <Check className="mr-2 mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <span>Is the network behaving abnormally?</span>
              </li>
              <li className="flex items-start">
                <Check className="mr-2 mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <span>Are there early signs of consensus risk?</span>
              </li>
              <li className="flex items-start">
                <Check className="mr-2 mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <span>How does mempool pressure affect future transaction costs?</span>
              </li>
              <li className="flex items-start">
                <Check className="mr-2 mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <span>Does a specific behavior comply with consensus rules?</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-secondary/30">
          <CardHeader>
            <CardTitle>Why Explorers and Dashboards Aren't Enough</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>Standard tools provide data without context or interpretation. They are viewers, not intelligence systems.</p>
            <ul className="space-y-2">
               <li className="flex items-start">
                <Check className="mr-2 mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <span>Block explorers show raw data, leaving interpretation to the user.</span>
              </li>
               <li className="flex items-start">
                <Check className="mr-2 mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <span>Monitoring dashboards expose metrics without explaining what they mean for protocol health.</span>
              </li>
               <li className="flex items-start">
                <Check className="mr-2 mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <span>Protocol rules are buried in source code, not exposed as a usable validation layer.</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12 md:mt-20">
        <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tighter">Correlated Intelligence Model</h2>
            <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl">
              The power of BPIP is its ability to correlate events across all three layers, turning data points into actionable intelligence.
            </p>
        </div>
        <div className="relative mt-8">
            <div className="grid grid-cols-1 gap-px rounded-lg bg-border md:grid-cols-3">
                <div className="bg-card p-6">
                    <h3 className="font-bold">1. Observability Signal</h3>
                    <p className="mt-2 text-sm text-muted-foreground">An anomaly, such as a block propagation delay, is detected.</p>
                </div>
                <div className="bg-card p-6">
                    <h3 className="font-bold">2. Economic Evaluation</h3>
                    <p className="mt-2 text-sm text-muted-foreground">The event is analyzed for its impact on fee pressure and UTXO costs.</p>
                </div>
                <div className="bg-card p-6">
                    <h3 className="font-bold">3. Rules Validation</h3>
                    <p className="mt-2 text-sm text-muted-foreground">The behavior is checked against consensus rules for compliance.</p>
                </div>
            </div>
            <div className="absolute inset-0 -z-10 flex items-center justify-around opacity-10 md:hidden">
              <div className="h-full w-px bg-border"></div>
            </div>
             <div className="absolute inset-x-0 top-1/2 -z-10 hidden -translate-y-1/2 items-center justify-around opacity-20 md:flex">
              <div className="h-px w-full bg-border"></div>
            </div>
        </div>
      </div>
    </div>
    </main>
    <Footer />
    </>
  );
}
