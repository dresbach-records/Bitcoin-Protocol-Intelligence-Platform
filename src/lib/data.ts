import type { StatCard, ProtocolEvent, UtxoData, FeeData, Rule } from '@/lib/types';
import {
  Activity,
  ShieldAlert,
  AlertCircle,
  Info,
  Layers,
  Zap,
  Gauge,
} from 'lucide-react';

export const getStats = (): StatCard[] => [
  {
    title: 'Hash Rate Stability',
    value: 'Normal',
    description: '589.12 EH/s | +2.1%',
    status: 'normal',
    icon: Gauge,
  },
  {
    title: 'Consensus Difficulty',
    value: 'Trending Up',
    description: '83.13 T | +0.5% vs epoch',
    status: 'normal',
    icon: Zap,
  },
  {
    title: 'Transaction Throughput',
    value: 'Healthy',
    description: '6.9 TPS | 95% capacity',
    status: 'normal',
    icon: Activity,
  },
  {
    title: 'Mempool Pressure',
    value: 'Elevated',
    description: '120.4 MB | 15 sat/vB floor',
    status: 'warning',
    icon: Layers,
  },
];

export const getProtocolEvents = (): ProtocolEvent[] => [
    {
        id: 'evt-001',
        timestamp: '2024-05-20T15:01:00.000Z',
        title: 'Large Inflow to Exchange',
        description: '1,200 BTC transferred to a known exchange address.',
        severity: 'medium',
    },
    {
        id: 'evt-002',
        timestamp: '2024-05-20T14:58:00.000Z',
        title: 'Non-Standard Script Detected',
        description: 'Transaction f4184f... used a non-standard P2SH script.',
        severity: 'low',
    },
    {
        id: 'evt-003',
        timestamp: '2024-05-20T14:55:00.000Z',
        title: 'Fee Spike Anomaly',
        description: 'Average transaction fees increased by 50% in 10 minutes.',
        severity: 'high',
    },
    {
        id: 'evt-004',
        timestamp: '2024-05-20T14:52:00.000Z',
        title: 'Old Coins Moved',
        description: 'Address dormant for 5+ years moved 50 BTC.',
        severity: 'medium',
    },
    {
        id: 'evt-005',
        timestamp: '2024-05-20T14:49:00.000Z',
        title: 'Potential Block Re-org',
        description: 'Chain fork of depth 2 detected and resolved.',
        severity: 'critical',
    },
];


export const getMempoolChartData = () => {
    const data = [];
    const now = Date.now();
    for (let i = 60; i >= 0; i--) {
        const time = new Date(now - i * 60 * 1000);
        data.push({
            time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            size: 120.4 + (Math.random() - 0.5) * 20,
        });
    }
    return data;
};

export const getUtxoData = (): UtxoData[] => [
  { age: '< 1 day', value: 15 },
  { age: '1-7 days', value: 20 },
  { age: '1-4 weeks', value: 18 },
  { age: '1-3 months', value: 12 },
  { age: '3-6 months', value: 8 },
  { age: '6-12 months', value: 7 },
  { age: '1-2 years', value: 10 },
  { age: '2-3 years', value: 5 },
  { age: '> 3 years', value: 5 },
];

export const getFeeData = (): FeeData[] => {
    const data: FeeData[] = [];
    const now = new Date();
    for (let i = 12; i >= 0; i--) {
        const date = new Date(now.getTime() - i * 60 * 60 * 1000);
        const hour = date.getHours();
        data.push({
            time: `${hour}:00`,
            high: Math.floor(80 + Math.random() * 40),
            medium: Math.floor(50 + Math.random() * 30),
            low: Math.floor(20 + Math.random() * 20),
        });
    }
    return data;
};

export const getRules = (): Rule[] => [
  {
    id: 'consensus-001',
    name: 'Block Size Limit',
    category: 'Consensus',
    description: 'The maximum size of a block is limited to 4,000,000 weight units.',
    status: 'Active',
  },
  {
    id: 'consensus-002',
    name: 'Proof-of-Work',
    category: 'Consensus',
    description: 'Blocks must have a hash below the current target difficulty.',
    status: 'Active',
  },
  {
    id: 'tx-validation-001',
    name: 'Transaction Signature',
    category: 'Transaction Validation',
    description: 'Each transaction input must be signed by the owner of the funds.',
    status: 'Active',
  },
  {
    id: 'tx-validation-002',
    name: 'Double-Spend Prevention',
    category: 'Transaction Validation',
    description: 'A transaction output cannot be spent more than once.',
    status: 'Validating',
  },
  {
    id: 'network-001',
    name: 'Peer Discovery',
    category: 'Networking',
    description: 'Nodes must be able to discover and connect to other peers in the network.',
    status: 'Active',
  },
    {
    id: 'script-001',
    name: 'P2SH Validation',
    category: 'Scripting',
    description: 'Pay-to-Script-Hash outputs must match the hash of the redeem script.',
    status: 'Active',
  },
    {
    id: 'script-002',
    name: 'OP_RETURN Size Limit',
    category: 'Scripting',
    description: 'The size of data in an OP_RETURN output is limited.',
    status: 'Inactive',
  },
];
