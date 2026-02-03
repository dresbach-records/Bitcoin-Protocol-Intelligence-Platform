export type NavItem = {
  title: string;
  href: string;
  icon: React.ReactNode;
};

export type StatCard = {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: React.ElementType;
};

export type Transaction = {
  hash: string;
  timestamp: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed';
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
