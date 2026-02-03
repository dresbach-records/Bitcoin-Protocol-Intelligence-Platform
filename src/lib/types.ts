export type NavItem = {
  title: string;
  href: string;
  icon: React.ReactNode;
};

export type StatCard = {
  title: string;
  value: string;
  description: string;
  status: 'normal' | 'warning' | 'degraded';
  icon: React.ElementType;
};

export type ProtocolEvent = {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
};

export type UtxoData = {
  age: string;
  value: number;
};

export type FeeData = {
  time: string;
  high: number;
  medium: number;
  low: number;
};

export type Rule = {
  id: string;
  name: string;
  category: string;
  description: string;
  status: 'Active' | 'Inactive' | 'Validating';
};
