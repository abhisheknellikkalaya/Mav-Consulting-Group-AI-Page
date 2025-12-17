import { LucideIcon } from 'lucide-react';

export interface FeatureItem {
  id: string;
  title: string;
  category: string;
  description: string;
  ctaText: string;
  imageUrl: string;
  imageAlt: string;
  reverseLayout?: boolean;
}

export interface CalculatorItem {
  id: string;
  label: string;
  monthlyValuePerUser: number; // Estimated savings in $ per user per month
}

export interface NavLink {
  label: string;
  href: string;
}