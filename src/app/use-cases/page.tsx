import { PageHeader } from '@/components/site/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HardHat, Landmark, Shield, Workflow } from 'lucide-react';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';

const useCases = [
    {
        icon: Landmark,
        title: 'Exchanges & Custodians',
        description: "Monitor real-time consensus health to mitigate re-org risks. Analyze mempool pressure to optimize withdrawal fee strategies and avoid overpayment. Detect non-standard behavior that could signal an attack.",
    },
    {
        icon: HardHat,
        title: 'Mining Pools & Operators',
        description: "Observe block propagation delays across the network to optimize connectivity. Validate block templates against consensus rules to prevent costly errors. Simulate the impact of fee changes on profitability.",
    },
    {
        icon: Workflow,
        title: 'Infrastructure & Security Teams',
        description: "Set up alerts for critical protocol anomalies like deep forks or unusual transaction patterns. Use the platform's API to integrate protocol health signals into existing monitoring and incident response systems.",
    },
    {
        icon: Shield,
        title: 'Protocol Developers & Researchers',
        description: "Validate proposed protocol changes against a real-world validation engine. Analyze historical data to understand the impact of past upgrades and model future behavior. Observe how different client versions interact on the network.",
    }
];

export default function UseCasesPage() {
  return (
    <>
    <Header />
    <main className="flex-1">
    <div className="container py-12 md:py-20">
      <PageHeader
        title="Actionable Protocol Intelligence"
        subtitle="BPIP is built for technical operators who manage critical Bitcoin infrastructure. Our focus is on providing concrete answers to operational and security challenges."
      />

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {useCases.map((useCase, index) => (
            <Card key={index} className="bg-secondary/30">
                <CardHeader className="flex flex-row items-center gap-4">
                    <useCase.icon className="w-8 h-8 text-primary" />
                    <CardTitle>{useCase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{useCase.description}</p>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
    </main>
    <Footer />
    </>
  );
}
