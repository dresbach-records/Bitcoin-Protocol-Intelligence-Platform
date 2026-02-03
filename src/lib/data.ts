import { Gauge, Zap, AlertTriangle, Blocks, Clock, BarChart, AlertCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type MetricCard = {
  title: string;
  value: string;
  status: 'Normal' | 'Warning' | 'Critical';
  change: string;
  changeType: 'increase' | 'decrease' | 'stable';
  icon: LucideIcon;
};

export const metrics: MetricCard[] = [
  {
    title: 'Hash Rate Stability',
    value: 'Normal',
    status: 'Normal',
    change: '+0.2% vs 24h avg',
    changeType: 'stable',
    icon: Zap,
  },
  {
    title: 'Consensus Difficulty Trend',
    value: 'Stable',
    status: 'Normal',
    change: 'Next adjustment in 4 days',
    changeType: 'stable',
    icon: Gauge,
  },
  {
    title: 'Mempool Pressure',
    value: 'Low',
    status: 'Normal',
    change: '-5.8% from last hour',
    changeType: 'decrease',
    icon: AlertTriangle,
  },
  {
    title: 'Block Propagation',
    value: 'Healthy',
    status: 'Normal',
    change: '95% nodes in < 1s',
    changeType: 'stable',
    icon: Blocks,
  },
];

export type ProtocolEvent = {
  id: string;
  type: 'Re-org' | 'Non-standard Tx' | 'Version Signal' | 'Empty Block';
  timestamp: string;
  details: string;
  severity: 'Low' | 'Medium' | 'High';
};

export const events: ProtocolEvent[] = [
  {
    id: 'evt_01',
    type: 'Empty Block',
    timestamp: '2 min ago',
    details: 'Block #845210 mined by F2Pool was empty.',
    severity: 'Low',
  },
  {
    id: 'evt_02',
    type: 'Version Signal',
    timestamp: '15 min ago',
    details: 'BIP324 (v2 transport) signal seen from multiple nodes.',
    severity: 'Low',
  },
  {
    id: 'evt_03',
    type: 'Non-standard Tx',
    timestamp: '45 min ago',
    details: 'Tx 2a8f... with non-standard scriptsig detected in mempool.',
    severity: 'Medium',
  },
  {
    id: 'evt_04',
    type: 'Re-org',
    timestamp: '3 hours ago',
    details: '1-block re-organization detected on observer nodes. Chain stable.',
    severity: 'High',
  },
  {
    id: 'evt_05',
    type: 'Empty Block',
    timestamp: '5 hours ago',
    details: 'Block #845180 mined by AntPool was empty.',
    severity: 'Low',
  },
];

export const mempoolData = [
    { hour: '12 AM', vBytes: 2.1 },
    { hour: '2 AM', vBytes: 2.5 },
    { hour: '4 AM', vBytes: 2.3 },
    { hour: '6 AM', vBytes: 3.0 },
    { hour: '8 AM', vBytes: 4.2 },
    { hour: '10 AM', vBytes: 4.0 },
    { hour: '12 PM', vBytes: 5.1 },
    { hour: '2 PM', vBytes: 5.5 },
    { hour: '4 PM', vBytes: 5.4 },
    { hour: '6 PM', vBytes: 6.2 },
    { hour: '8 PM', vBytes: 7.0 },
    { hour: '10 PM', vBytes: 6.8 },
];

// Data for Network Status page
export type PropagationData = {
  block: string;
  p50: number; // 50th percentile propagation time in ms
  p95: number; // 95th percentile propagation time in ms
};

export const propagationData: PropagationData[] = [
  { block: '845210', p50: 150, p95: 450 },
  { block: '845211', p50: 130, p95: 420 },
  { block: '845212', p50: 165, p95: 480 },
  { block: '845213', p50: 140, p95: 430 },
  { block: '845214', p50: 125, p95: 400 },
  { block: '845215', p50: 180, p95: 510 },
  { block: '845216', p50: 155, p95: 460 },
  { block: '845217', p50: 145, p95: 440 },
];

export type NodeInfo = {
  id: string;
  client: string;
  version: string;
  location: string;
  ip: string;
  latency: number;
};

export const nodesData: NodeInfo[] = [
    { id: 'node-1', client: 'Bitcoin Core', version: '26.1', location: 'Frankfurt, DE', ip: '172.16.0.1', latency: 25 },
    { id: 'node-2', client: 'Bitcoin Core', version: '26.1', location: 'Ashburn, US', ip: '172.16.0.2', latency: 80 },
    { id: 'node-3', client: 'btcd', version: '0.24.0', location: 'Singapore, SG', ip: '172.16.0.3', latency: 150 },
    { id: 'node-4', client: 'Bitcoin Core', version: '25.0', location: 'Tokyo, JP', ip: '172.16.0.4', latency: 120 },
    { id: 'node-5', client: 'Bitcoin Knots', version: '26.1.knots20240427', location: 'London, UK', ip: '172.16.0.5', latency: 35},
];

export type ForkEvent = {
    id: string;
    depth: number;
    detected: string;
    winningHash: string;
    losingHash: string;
};

export const forkEvents: ForkEvent[] = [
    { id: 'fork-1', depth: 1, detected: '3 hours ago', winningHash: '00...a4f2', losingHash: '00...b8e1' },
    { id: 'fork-2', depth: 2, detected: '2 days ago', winningHash: '00...c1d9', losingHash: '00...e5a3' },
];

// New data for Economic Intelligence page
export type UtxoDistribution = {
  range: string;
  count: number;
};

export const utxoDistributionData: UtxoDistribution[] = [
    { range: '< 1k sats', count: 18000000 },
    { range: '1k - 10k', count: 25000000 },
    { range: '10k - 100k', count: 15000000 },
    { range: '100k - 1M', count: 8000000 },
    { range: '1M - 10M', count: 4500000 },
    { range: '10M - 100M', count: 1200000 },
    { range: '> 0.1 BTC', count: 600000 },
];

export type FeeEstimate = {
  time: string;
  nextBlock: number;
  oneHour: number;
  sixHours: number;
};

export const feeEstimateData: FeeEstimate[] = [
    { time: '-6h', nextBlock: 120, oneHour: 80, sixHours: 50 },
    { time: '-5h', nextBlock: 110, oneHour: 75, sixHours: 48 },
    { time: '-4h', nextBlock: 130, oneHour: 90, sixHours: 55 },
    { time: '-3h', nextBlock: 150, oneHour: 100, sixHours: 60 },
    { time: '-2h', nextBlock: 140, oneHour: 95, sixHours: 58 },
    { time: '-1h', nextBlock: 160, oneHour: 110, sixHours: 65 },
    { time: 'Now', nextBlock: 155, oneHour: 105, sixHours: 62 },
];


export type FeeTier = {
    priority: 'High' | 'Medium' | 'Low' | 'No Priority';
    rate: string;
    description: string;
};

export const currentFeeTiers: FeeTier[] = [
    { priority: 'High', rate: '150-165 sat/vB', description: 'Likely next block' },
    { priority: 'Medium', rate: '100-115 sat/vB', description: 'Within ~30 minutes' },
    { priority: 'Low', rate: '60-70 sat/vB', description: 'Within a few hours' },
    { priority: 'No Priority', rate: '< 20 sat/vB', description: 'May take a day or more' },
]

export const economicMetrics: MetricCard[] = [
    {
        title: 'UTXO Count',
        value: '68.3M',
        status: 'Normal',
        change: '+1.2% in 24h',
        changeType: 'increase',
        icon: Blocks,
      },
      {
        title: 'Avg. Fee Rate (1h)',
        value: '105 sat/vB',
        status: 'Warning',
        change: '+15% in last hour',
        changeType: 'increase',
        icon: Zap,
      },
      {
        title: 'UTXO Set Value',
        value: '54.1M BTC',
        status: 'Normal',
        change: '+0.1% vs 24h',
        changeType: 'stable',
        icon: Gauge,
      },
      {
        title: 'Transaction Cost (Avg)',
        value: '$12.50',
        status: 'Warning',
        change: '+22% vs 24h',
        changeType: 'increase',
        icon: AlertTriangle,
      },
]

// Data for Rules & Validation Page

export type ConsensusRule = {
    id: string;
    name: string;
    summary: string;
    bip?: number;
};

export type ConsensusRuleCategory = {
    category: string;
    description: string;
    rules: ConsensusRule[];
}

export const consensusRulesData: ConsensusRuleCategory[] = [
    {
        category: 'Block Structure',
        description: 'Rules governing the overall structure and limits of a block.',
        rules: [
            { id: 'cs-1', name: 'Max Block Weight', summary: 'A block\'s total weight must not exceed 4,000,000 weight units (WU).', bip: 141 },
            { id: 'cs-2', name: 'Coinbase Transaction Requirement', summary: 'The first transaction in a block must be a coinbase transaction.', bip: 34 },
            { id: 'cs-3', name: 'Block Header Timestamp', summary: 'The block timestamp must be greater than the median timestamp of the previous 11 blocks.', bip: 113 },
            { id: 'cs-4', name: 'Valid Merkle Root', summary: 'The block header\'s Merkle root must correctly match the hash of all transactions in the block.'},
        ]
    },
    {
        category: 'Transaction Validity',
        description: 'Rules applied to each individual transaction within a block.',
        rules: [
            { id: 'tv-1', name: 'Input and Output Non-empty', summary: 'Transactions must have at least one input and one output.'},
            { id: 'tv-2', name: 'Output Value Range', summary: 'The value of each transaction output must be non-negative and not exceed 21 million BTC.'},
            { id: 'tv-3', name: 'Sum of Inputs vs. Outputs', summary: 'The total value of transaction inputs must be greater than or equal to the total value of outputs.'},
            { id: 'tv-4', name: 'ScriptSig and ScriptPubKey Size', summary: 'scriptSig must be between 1 and 10,000 bytes. scriptPubKey must be between 1 and 10,000 bytes.', bip: 62 },
            { id: 'tv-5', name: 'Signature Operations (SigOps) Limit', summary: 'Total signature operations per block must not exceed 80,000.', bip: 141 },
        ]
    },
    {
        category: 'Consensus & Mining',
        description: 'Rules related to proof-of-work and chain selection.',
        rules: [
            { id: 'cm-1', name: 'Proof-of-Work Target', summary: 'The hash of the block header must be lower than or equal to the current difficulty target.'},
            { id: 'cm-2', name: 'Coinbase Maturity', summary: 'Coinbase transaction outputs cannot be spent for 100 blocks.', bip: 34},
            { id: 'cm-3', name: 'Difficulty Adjustment', summary: 'The network difficulty is recalculated every 2016 blocks based on the time taken for the previous 2016 blocks.'},
        ]
    }
];

// Data for Anomaly Detection Page
export type Anomaly = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  severity: 'High' | 'Medium' | 'Low';
  icon: LucideIcon;
};

export const anomalies: Anomaly[] = [
  {
    id: 'anomaly-1',
    title: 'Anomalous Transaction Volume Spike',
    description: 'Transaction volume increased by 350% in a 10-minute window, deviating significantly from the 7-day moving average. Potentially indicates a stress test or coordinated action.',
    timestamp: '2024-07-27 14:35 UTC',
    severity: 'High',
    icon: BarChart,
  },
  {
    id: 'anomaly-2',
    title: 'Unusual Block Interval Variance',
    description: 'A sequence of 5 blocks was mined with an average interval of less than 2 minutes, followed by a 25-minute gap. This could suggest miner connectivity issues or hashrate fluctuations.',
    timestamp: '2024-07-27 11:12 UTC',
    severity: 'Medium',
    icon: Clock,
  },
  {
    id: 'anomaly-3',
    title: 'High-Fee Replace-by-Fee (RBF) Storm',
    description: 'Detected over 500 RBF replacements in a single block with an average fee bump of over 200%. This pattern is unusual and could be an attempt to front-run specific transactions.',
    timestamp: '2024-07-26 23:01 UTC',
    severity: 'Medium',
    icon: AlertCircle,
  },
  {
    id: 'anomaly-4',
    title: 'Non-Standard SegWit Version Signal',
    description: 'A small number of nodes (0.1%) are signaling for a non-existent SegWit version (v2). This is likely misconfiguration but is being monitored for coordinated behavior.',
    timestamp: '2024-07-26 18:45 UTC',
    severity: 'Low',
    icon: AlertCircle,
  },
];
