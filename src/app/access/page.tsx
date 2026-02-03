import { PageHeader } from '@/components/site/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';

export default function AccessPage() {
  return (
    <>
    <Header />
    <main className="flex-1">
    <div className="container py-12 md:py-20">
      <PageHeader
        title="Request Access"
        subtitle="BPIP is in early development and access is granted selectively to teams and individuals operating critical Bitcoin infrastructure."
      />

      <div className="mt-12 max-w-2xl mx-auto">
        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
            <CardDescription>
              If you are an exchange, custodian, mining operator, or protocol developer, we'd like to hear from you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Company Name" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@company.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interest">Area of Interest</Label>
                <Textarea id="interest" placeholder="e.g., Consensus monitoring, UTXO management, security research..." />
              </div>
              <Button type="submit" className="w-full">Submit Request</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
    </main>
    <Footer />
    </>
  );
}
