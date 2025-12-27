
export interface NavItem {
  label: string;
  path: string;
}

export interface Metric {
  label: string;
  value: string;
  subtext: string;
}

export interface UseCase {
  id: string;
  title: string;
  description: string;
  fullContent: string;
  icon: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export enum DocSection {
  AUTH = 'authentication',
  REST = 'rest-apis',
  WEBSOCKET = 'websocket-streams',
  LIMITS = 'rate-limits',
  ERRORS = 'error-codes'
}
