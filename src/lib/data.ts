import type { StatCard, Transaction, UtxoData, FeeData, Rule } from '@/lib/types';
import {
  Activity,
  CreditCard,
  DollarSign,
  Users,
  Clock,
  Zap,
  Gauge,
  Network,
} from 'lucide-react';

export const getStats = (): StatCard[] => [
  {
    title: 'Hash Rate',
    value: '589.12 EH/s',
    change: '+2.1% from last hour',
    changeType: 'increase',
    icon: Gauge,
  },
  {
    title: 'Difficulty',
    value: '83.13 T',
    change: '+0.5% from last epoch',
    changeType: 'increase',
    icon: Zap,
  },
  {
    title: 'Transaction Volume',
    value: '4,128 BTC',
    change: '-5.3% from last 24h',
    changeType: 'decrease',
    icon: Activity,
  },
  {
    title: 'Mempool Size',
    value: '120.4 MB',
    change: '+12.8% from last hour',
    changeType: 'increase',
    icon: Clock,
  },
];

export const getTransactions = (): Transaction[] => [
  {
    hash: 'f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16',
    timestamp: '2024-05-20T14:48:00.000Z',
    amount: 0.532,
    status: 'Completed',
  },
  {
    hash: 'a1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d',
    timestamp: '2024-05-20T14:45:10.000Z',
    amount: 1.2,
    status: 'Completed',
  },
  {
    hash: '88d697e7f1d3e8a7e3a8f1a5cf4a1a8d8e3a2c5d1e8d7f6e5a4b3c2d1f0e9b8a',
    timestamp: '2024-05-20T14:50:25.000Z',
    amount: 0.105,
    status: 'Pending',
  },
  {
    hash: 'd1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2',
    timestamp: '2024-05-20T14:40:05.000Z',
    amount: 2.75,
    status: 'Completed',
  },
  {
    hash: '3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a',
    timestamp: '2024-05-20T14:35:50.000Z',
    amount: 0.048,
    status: 'Failed',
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
