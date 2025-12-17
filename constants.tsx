import { FeatureItem, CalculatorItem } from './types';

export const FEATURES: FeatureItem[] = [
  {
    id: 'pdf-extraction',
    category: 'AI PDF Extraction',
    title: 'Turn scattered documents into clean, usable data',
    description: 'Stop copying lease details or rent roll values by hand. Upload any PDF and the system extracts the key fields, fills your CRM, and generates a clean summary you can share or store.',
    ctaText: 'Learn more',
    imageUrl: 'https://picsum.photos/800/600?random=1', // Placeholder for PDF Extraction UI
    imageAlt: 'AI PDF Extraction Interface',
    reverseLayout: false,
  },
  {
    id: 'prospect-scoring',
    category: 'AI Prospect Scoring',
    title: 'Know exactly who to prioritize without digging through tools',
    description: 'Your reps jump between emails, notes, and calls to figure out which deals matter. AI scores every prospect automatically so your team focuses on the right people at the right time.',
    ctaText: 'Learn more',
    imageUrl: 'https://picsum.photos/800/600?random=2', // Placeholder for Prospect Scoring UI
    imageAlt: 'AI Prospect Scoring Dashboard',
    reverseLayout: true,
  },
  {
    id: 'meetgeek-integration',
    category: 'AI Integrations',
    title: 'Bring meeting summaries and action items into the CRM automatically',
    description: 'Your team shouldn’t jump between meeting apps and the CRM to remember what happened. With our MeetGeek integration, every summary, task, and next step flows directly into the right record so nothing is missed.',
    ctaText: 'Learn more',
    imageUrl: 'https://picsum.photos/800/600?random=3', // Placeholder for Meeting Integration UI
    imageAlt: 'MeetGeek Integration Workflow',
    reverseLayout: false,
  },
];

export const CALCULATOR_ITEMS: CalculatorItem[] = [
  {
    id: 'prospect-scoring',
    label: 'AI Prospect Scoring',
    monthlyValuePerUser: 150, // Estimated value of time saved
  },
  {
    id: 'pdf-extraction',
    label: 'AI PDF Extraction',
    monthlyValuePerUser: 200, // Estimated value of manual data entry saved
  },
  {
    id: 'meeting-notes',
    label: 'AI Meeting Notes',
    monthlyValuePerUser: 50, // SaaS cost consolidation + time
  },
];