
import React from 'react';
import { NavItem, Metric, PricingPlan, UseCase } from './types';

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Platform', path: '/platform' },
  { label: 'Docs', path: '/docs' },
  { label: 'Monitor', path: '/monitor' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Security', path: '/security' },
  { label: 'Portal', path: '/portal' }
];

export const METRICS: Metric[] = [
  { label: 'Latency', value: '42μs', subtext: '99.9th percentile' },
  { label: 'Throughput', value: '1.2M+', subtext: 'Events / second' },
  { label: 'Uptime', value: '99.999%', subtext: 'Enterprise SLA' },
  { label: 'Global Pops', value: '28', subtext: 'Low-latency edge nodes' }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for prototyping and early-stage research.',
    features: ['10,000 requests / day', 'Public streams only', 'Standard support', 'Community access'],
    cta: 'Get Started'
  },
  {
    name: 'Pro',
    price: '$499',
    period: 'per month',
    description: 'Advanced data for serious trading operations.',
    features: ['1M requests / day', 'Full WebSocket access', 'Priority API keys', 'Email support', 'Historical data access'],
    cta: 'Start Free Trial',
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'annually',
    description: 'Tailored infrastructure for institutional performance.',
    features: ['Unlimited throughput', 'Dedicated clusters', 'L1 direct fiber access', '24/7 Phone support', 'Custom compliance exports'],
    cta: 'Contact Sales'
  }
];

export const USE_CASES: UseCase[] = [
  {
    id: 'hft',
    title: 'High-Frequency Trading',
    description: 'Execute trades with sub-microsecond precision using our ultra-low latency L3 data feeds.',
    fullContent: 'Quantum Data Engine provides raw tick-by-tick market data with direct L1 connections to major global exchanges. Our proprietary binary serialization format ensures that data reaches your execution logic in the shortest possible time.',
    icon: 'Activity'
  },
  {
    id: 'crypto',
    title: 'Crypto Exchanges',
    description: 'Aggregate liquidity and monitor order books across 100+ decentralized and centralized venues.',
    fullContent: 'Monitor volatile markets with normalized data streams. Our engine handles the complexity of varying exchange APIs, providing a single, unified GraphQL and WebSocket interface for the entire crypto ecosystem.',
    icon: 'Database'
  },
  {
    id: 'risk',
    title: 'Risk Management',
    description: 'Real-time exposure monitoring and automated circuit breakers for institutional portfolios.',
    fullContent: 'Calculate Value at Risk (VaR) and Greeks in real-time as market conditions shift. Integrate our stream processor directly into your risk dashboard for instant alerting and automated mitigation.',
    icon: 'ShieldAlert'
  },
  {
    id: 'surveillance',
    title: 'Market Surveillance',
    description: 'Detect anomalies and spoofing patterns using our quantum-enhanced ML models.',
    fullContent: 'Stay compliant with evolving regulations. Our platform provides full audit trails and real-time pattern matching to identify wash trading, layering, and other manipulative behaviors before they impact your firm.',
    icon: 'Eye'
  }
];
