import { PageHeader } from '@/components/site/page-header';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';

const TechPoint = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="border-t border-border py-6">
        <h3 className="text-xl font-semibold">{title}</h3>
        <div className="prose prose-invert mt-2 max-w-none text-muted-foreground">
            {children}
        </div>
    </div>
);

export default function TechOverviewPage() {
  return (
    <>
    <Header />
    <main className="flex-1">
    <div className="container py-12 md:py-20">
      <PageHeader
        title="Engineering for Correctness"
        subtitle="BPIP is built on a foundation of conservative, deterministic, and secure engineering principles. Our architecture prioritizes correctness and reliability over feature velocity."
      />

        <div className="mt-12 max-w-4xl mx-auto">
            <TechPoint title="API-First Design">
                <p>Every piece of data and analysis within BPIP is accessible via a well-documented API. The dashboards and alerts are built on the same public-facing APIs that customers use, ensuring consistency and reliability.</p>
            </TechPoint>
            <TechPoint title="Deterministic Analysis">
                <p>Our analysis engines are designed to be fully deterministic. Given the same input data, they will always produce the same output. This is critical for reproducible research, incident analysis, and building trust in our intelligence signals.</p>
            </TechPoint>
             <TechPoint title="Read-Only Interaction">
                <p>BPIP interacts with the Bitcoin network in a strictly read-only capacity. The platform operates its own nodes for observation but never transmits transactions or signs messages. It has no access to private keys and holds no funds.</p>
            </TechPoint>
             <TechPoint title="Security Principles">
                <ul className="list-disc pl-5">
                    <li>Minimalism: Only necessary data is collected and processed.</li>
                    <li>Segregation: Analysis engines operate in isolated environments.</li>
                    <li>Least Privilege: Components have the minimum required permissions.</li>
                    <li>Verifiability: Public components allow for independent verification of our methodologies.</li>
                </ul>
            </TechPoint>
             <TechPoint title="Layered Architecture">
                <p>The system is organized into distinct layers for data collection, analysis, and presentation. This separation of concerns allows for independent scaling and development of each component and simplifies security auditing.</p>
            </TechPoint>
        </div>
    </div>
    </main>
    <Footer />
    </>
  );
}
