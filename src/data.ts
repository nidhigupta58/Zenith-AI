import { Ticket, Message, Workflow } from './types';

export const INITIAL_WORKFLOWS: Workflow[] = [
  {
    id: '1',
    name: 'Refund Routing',
    description: 'Automatically route refund requests to the billing team',
    isActive: true,
    updatedAt: '2 hours ago',
    steps: [
      { id: 's1', type: 'trigger', label: 'Inbound Message', sub: 'If message contains "refund"', iconName: 'MessageSquare', color: 'text-blue-600 bg-blue-50' },
      { id: 's2', type: 'condition', label: 'Identify Value', sub: 'Priority: Urgent', iconName: 'Users', color: 'text-purple-600 bg-purple-50' },
      { id: 's3', type: 'action', label: 'Auto-Assign', sub: 'Assign to "Billing Team"', iconName: 'Tag', color: 'text-amber-600 bg-amber-50' },
      { id: 's4', type: 'action', label: 'Reply Preview', sub: 'Draft: FAQ-Refund-Policy', iconName: 'Mail', color: 'text-emerald-600 bg-emerald-50' },
    ]
  },
  {
    id: '2',
    name: 'AI Complaint Analysis',
    description: 'Use AI to sentiment analyze complaints',
    isActive: false,
    updatedAt: '1 day ago',
    steps: [
      { id: 's1', type: 'trigger', label: 'New Ticket', sub: 'On ticket creation', iconName: 'MessageSquare', color: 'text-blue-600 bg-blue-50' },
      { id: 's2', type: 'action', label: 'AI Sentiment', sub: 'Extract tone & urgency', iconName: 'Zap', color: 'text-indigo-600 bg-indigo-50' },
    ]
  }
];

export const MOCK_TICKETS: Ticket[] = [
  {
    id: '1',
    customerName: 'Sarah Jenkins',
    email: 'sarah@design-studio.com',
    lastMessage: "I'm having trouble with the export feature...",
    timestamp: '10:24 AM',
    status: 'open',
    priority: 'high',
    tags: [{ id: '1', label: 'bug', color: 'bg-red-100 text-red-700' }],
    plan: 'Enterprise',
  },
  {
    id: '2',
    customerName: 'Alex Rivera',
    email: 'alex.r@fastmail.com',
    lastMessage: 'Can I add more seats to my Pro plan?',
    timestamp: '9:15 AM',
    status: 'pending',
    priority: 'medium',
    tags: [{ id: '2', label: 'billing', color: 'bg-blue-100 text-blue-700' }],
    plan: 'Pro',
  },
  {
    id: '3',
    customerName: 'Marcus Thorne',
    email: 'm.thorne@startup.io',
    lastMessage: "Thanks, that solved it!",
    timestamp: 'Yesterday',
    status: 'ai-handled',
    priority: 'low',
    tags: [{ id: '3', label: 'general', color: 'bg-gray-100 text-gray-700' }],
    plan: 'Free',
  },
];

export const MOCK_MESSAGES: Record<string, Message[]> = {
  '1': [
    { id: 'm1', role: 'customer', text: "Hi, I'm trying to export my project to PDF but it keeps hanging at 90%. I've tried refreshing but it doesn't help.", timestamp: '10:20 AM' },
    { id: 'm2', role: 'agent', text: "I'm sorry to hear that, Sarah. Let me check our export workers. Which project are you trying to export?", timestamp: '10:22 AM' },
    { id: 'm3', role: 'customer', text: "It's the 'Q2 Brand Guidelines' project. This is pretty urgent as I have a meeting in 30 minutes.", timestamp: '10:23 AM' },
  ],
  '2': [
    { id: 'm4', role: 'customer', text: "Hey! We're growing fast and I need to add 5 more seats to our Pro plan. Do I get a discount for bulk seats?", timestamp: '9:10 AM' },
  ]
};
