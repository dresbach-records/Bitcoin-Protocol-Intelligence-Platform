'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/dashboard/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { consensusRulesData } from '@/lib/data';
import { Search, CheckCircle, XCircle, Loader } from 'lucide-react';

type ValidationResult = {
    status: 'valid' | 'invalid' | 'pending' | 'idle';
    summary: string;
    checks: {
        rule: string;
        passed: boolean;
        details: string;
    }[];
}

const initialResult: ValidationResult = { status: 'idle', summary: '', checks: [] };

export default function RulesValidationPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [validationInput, setValidationInput] = useState('');
  const [rawValidationInput, setRawValidationInput] = useState('');
  const [result, setResult] = useState<ValidationResult>(initialResult);
  const [isValidating, setIsValidating] = useState(false);

  const filteredRules = consensusRulesData
    .map(category => ({
      ...category,
      rules: category.rules.filter(rule =>
        rule.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rule.summary.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter(category => category.rules.length > 0);

  const handleValidate = () => {
    setIsValidating(true);
    setResult({ status: 'pending', summary: '', checks: [] });

    // Mock validation logic
    setTimeout(() => {
        const isMockValid = Math.random() > 0.3; // 70% chance of being valid
        if (isMockValid) {
            setResult({
                status: 'valid',
                summary: 'Transaction/Block is fully compliant with all consensus rules.',
                checks: [
                    { rule: 'Max Block Weight', passed: true, details: 'Weight: 3,991,484 WU' },
                    { rule: 'Input and Output Non-empty', passed: true, details: '214 inputs, 301 outputs' },
                    { rule: 'Sum of Inputs vs. Outputs', passed: true, details: 'Fee: 0.0012 BTC' },
                    { rule: 'Proof-of-Work Target', passed: true, details: 'Hash meets difficulty' },
                ]
            });
        } else {
            setResult({
                status: 'invalid',
                summary: 'One or more consensus rules failed.',
                checks: [
                    { rule: 'Max Block Weight', passed: true, details: 'Weight: 2,543,120 WU' },
                    { rule: 'Input and Output Non-empty', passed: false, details: 'Transaction has no outputs.' },
                    { rule: 'Sum of Inputs vs. Outputs', passed: true, details: 'Fee: 0.0005 BTC' },
                ]
            })
        }
        setIsValidating(false);
    }, 1500);
  }

  const renderResult = () => {
    switch (result.status) {
        case 'idle':
            return (
                <div className="flex items-center justify-center h-40 text-muted-foreground">
                    <p>Validation results will appear here.</p>
                </div>
            );
        case 'pending':
            return (
                 <div className="flex items-center justify-center h-40 text-muted-foreground">
                    <Loader className="mr-2 h-5 w-5 animate-spin" />
                    <p>Validating against consensus rules...</p>
                </div>
            )
        case 'valid':
        case 'invalid':
            return (
                 <div className="space-y-4">
                     <div className={`flex items-start rounded-md p-4 ${result.status === 'valid' ? 'bg-green-950/50 border-green-500/30' : 'bg-destructive/10 border-destructive/30'} border`}>
                        {result.status === 'valid' ? <CheckCircle className="h-5 w-5 mr-3 text-green-500" /> : <XCircle className="h-5 w-5 mr-3 text-destructive" />}
                        <div>
                             <h4 className={`font-semibold ${result.status === 'valid' ? 'text-green-400' : 'text-destructive'}`}>{result.status === 'valid' ? 'Validation Passed' : 'Validation Failed'}</h4>
                             <p className="text-sm text-muted-foreground">{result.summary}</p>
                        </div>
                     </div>
                     <ul className="space-y-2 text-sm">
                        {result.checks.map((check, index) => (
                            <li key={index} className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                                <div className="flex items-center">
                                    {check.passed ? <CheckCircle className="h-4 w-4 mr-2 text-green-500" /> : <XCircle className="h-4 w-4 mr-2 text-destructive" />}
                                    <span>{check.rule}</span>
                                </div>
                                <span className="font-mono text-xs text-muted-foreground">{check.details}</span>
                            </li>
                        ))}
                     </ul>
                 </div>
            )
    }
  }


  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <PageHeader
        title="Protocol Rules & Validation"
        subtitle="Browse consensus rules and validate block/transaction compliance."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Consensus Rule Explorer</CardTitle>
                    <CardDescription>Search and browse Bitcoin's consensus rules.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search rules..."
                            className="pl-9"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                     <Accordion type="single" collapsible className="w-full h-[450px] overflow-y-auto pr-3">
                        {filteredRules.map(category => (
                             <AccordionItem value={category.category} key={category.category}>
                                <AccordionTrigger>{category.category}</AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-sm text-muted-foreground pb-4">{category.description}</p>
                                    <ul className="space-y-3">
                                        {category.rules.map(rule => (
                                            <li key={rule.id} className="p-3 rounded-md bg-muted/50">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-semibold text-foreground">{rule.name}</span>
                                                    {rule.bip && <Badge variant="outline">BIP {rule.bip}</Badge>}
                                                </div>
                                                <p className="text-sm text-muted-foreground mt-1">{rule.summary}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                     </Accordion>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-3 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Validation Engine</CardTitle>
                    <CardDescription>Validate a block or transaction against the full set of consensus rules.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="id">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="id">Validate by ID</TabsTrigger>
                            <TabsTrigger value="raw">Validate Raw Data</TabsTrigger>
                        </TabsList>
                        <TabsContent value="id" className="pt-4">
                           <div className="space-y-2">
                            <label className="text-sm font-medium">Block Hash or Transaction ID</label>
                             <Input 
                                placeholder="e.g., 000000000000000000078b... or a8d8.... "
                                value={validationInput}
                                onChange={(e) => setValidationInput(e.target.value)}
                             />
                           </div>
                        </TabsContent>
                         <TabsContent value="raw" className="pt-4">
                           <div className="space-y-2">
                             <label className="text-sm font-medium">Raw Hexadecimal Data</label>
                             <Textarea 
                                placeholder="Paste raw block or transaction hex..."
                                className="font-mono h-32"
                                value={rawValidationInput}
                                onChange={(e) => setRawValidationInput(e.target.value)}
                             />
                           </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleValidate} disabled={isValidating} className="w-full">
                        {isValidating && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                        Validate
                    </Button>
                </CardFooter>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Validation Result</CardTitle>
                </CardHeader>
                <CardContent>
                    {renderResult()}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
