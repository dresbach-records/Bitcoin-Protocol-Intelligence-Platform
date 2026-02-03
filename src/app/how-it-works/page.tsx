import { PageHeader } from '@/components/site/page-header';
import { ArrowDown } from 'lucide-react';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';

const Step = ({ number, title, description }: { number: string, title: string, description: string }) => (
  <div className="flex">
    <div className="flex flex-col items-center mr-6">
      <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-primary text-primary font-bold">
        {number}
      </div>
      <div className="w-px h-full bg-border" />
    </div>
    <div className="pb-12">
      <h3 className="mb-2 text-xl font-bold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  </div>
);


export default function HowItWorksPage() {
  return (
    <>
    <Header />
    <main className="flex-1">
    <div className="container py-12 md:py-20">
      <PageHeader
        title="From Data to Intelligence"
        subtitle="BPIP employs a layered architecture to systematically collect, analyze, and interpret Bitcoin protocol data, delivering clear signals instead of raw noise."
      />

      <div className="mt-16 max-w-3xl mx-auto">
        <div className="flex flex-col">
            <Step 
                number="1"
                title="Data Collection"
                description="BPIP gathers data from a distributed set of full nodes and network signals. We focus on low-level protocol behavior, mempool state, and block propagation—not just confirmed transactions."
            />
             <Step 
                number="2"
                title="Analysis Engines"
                description="Raw data is fed into three parallel analysis engines. The Observability Engine detects anomalies, the Economic Intelligence Engine models financial impact, and the Rules & Validation Engine ensures compliance."
            />
             <div className="flex">
                <div className="flex flex-col items-center mr-6">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-primary text-primary font-bold">
                        3
                    </div>
                </div>
                <div className="pb-12">
                    <h3 className="mb-2 text-xl font-bold">Outputs & Interpretation</h3>
                    <p className="text-muted-foreground">The final output is not a data dump. It's a set of interpreted signals, alerts, and API endpoints designed for operational use. Dashboards provide high-level health status, alerts flag critical events, and APIs enable integration with existing infrastructure.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
    </main>
    <Footer />
    </>
  );
}
