import { PageHeader } from '@/components/site/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Ban, Check } from 'lucide-react';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';

export default function VisionPage() {
  return (
    <>
    <Header />
    <main className="flex-1">
    <div className="container py-12 md:py-20">
      <PageHeader
        title="The Reference Intelligence Layer"
        subtitle="Our vision is for BPIP to become the trusted, canonical source for understanding and operating Bitcoin as a protocol—a system relied upon for its correctness and transparency."
      />

      <div className="mt-12 max-w-4xl mx-auto text-lg text-muted-foreground space-y-6">
        <p>
          The Bitcoin protocol is one of the most critical pieces of open-source infrastructure in the world. Yet, the tools for observing and understanding its real-time behavior remain fragmented, incomplete, or focused on financial metrics.
        </p>
        <p>
          BPIP was created to fill this gap. Our mission is to provide a unified, engineering-first platform that treats Bitcoin as a distributed system, not just a ledger of transactions. We are building the observability and intelligence layer that we, as engineers, would want to use when building and operating critical systems.
        </p>
        <p>
            We are committed to a long-term vision of providing clear, reliable, and actionable intelligence to the technical community that secures and builds upon the Bitcoin network.
        </p>
      </div>

       <div className="mt-12 max-w-4xl mx-auto">
         <h2 className="text-2xl font-bold text-center">Our Non-Goals</h2>
         <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <Card className="bg-card">
              <CardHeader className="items-center">
                <Ban className="w-10 h-10 text-destructive" />
                <CardTitle>No Price Prediction</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                We do not analyze or predict market prices. Our focus is on protocol health and behavior.
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardHeader className="items-center">
                <Ban className="w-10 h-10 text-destructive" />
                <CardTitle>No Financial Advice</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                BPIP is an engineering tool, not a financial advisory service.
              </CardContent>
            </Card>
             <Card className="bg-card">
              <CardHeader className="items-center">
                <Ban className="w-10 h-10 text-destructive" />
                <CardTitle>No Tokens or Speculation</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                The platform's value is in its utility. We will never issue a token or engage in speculative activities.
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
