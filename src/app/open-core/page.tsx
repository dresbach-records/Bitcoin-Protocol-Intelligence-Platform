import { PageHeader } from '@/components/site/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';

export default function OpenCorePage() {
  return (
    <>
    <Header />
    <main className="flex-1">
    <div className="container py-12 md:py-20">
      <PageHeader
        title="Transparency and Sustainability"
        subtitle="BPIP follows an open-core model to balance community transparency with the need for a sustainable business that can fund long-term protocol research and development."
      />

      <div className="mt-12 max-w-4xl mx-auto space-y-8">
        <div className="text-center">
             <h2 className="text-2xl font-bold tracking-tighter">Our Commitment</h2>
             <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
                We believe that critical infrastructure requires trust, and trust is built on transparency. Our open-core model is designed to provide clear insight into our data and methodologies while ensuring the project's longevity.
            </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Card className="bg-secondary/30">
            <CardHeader>
              <CardTitle>What is Public (Open-Source)</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>All data schemas and interface definitions.</li>
                <li>Basic data collectors and client libraries.</li>
                <li>The BPIP architectural specification and documentation.</li>
                <li>SDKs and CLI tools for interacting with public APIs.</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-secondary/30">
            <CardHeader>
              <CardTitle>What is Private (Enterprise)</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Advanced anomaly detection and correlation engines.</li>
                <li>High-resolution historical intelligence datasets.</li>
                <li>Economic modeling and cost-simulation algorithms.</li>
                <li>Managed enterprise-grade data pipelines and alerting.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    </main>
    <Footer />
    </>
  );
}
