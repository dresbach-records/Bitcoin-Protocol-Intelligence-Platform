import { Gauge, Zap, AlertTriangle, Blocks } from 'lucide-react';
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
