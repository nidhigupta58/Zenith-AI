export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TicketStatus = 'open' | 'pending' | 'resolved' | 'ai-handled';

export interface Tag {
  id: string;
  label: string;
  color: string;
}

export interface Ticket {
  id: string;
  customerName: string;
  email: string;
  lastMessage: string;
  timestamp: string;
  status: TicketStatus;
  priority: Priority;
  tags: Tag[];
  plan: 'Free' | 'Pro' | 'Enterprise';
  avatar?: string;
}

export interface Message {
  id: string;
  text: string;
  role: 'customer' | 'agent' | 'ai';
  timestamp: string;
}

export type WorkflowStepType = 'trigger' | 'condition' | 'action';

export interface WorkflowStep {
  id: string;
  type: WorkflowStepType;
  label: string;
  sub: string;
  iconName: string; // Store icon name as string for easier serialization/management
  color: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
  isActive: boolean;
  updatedAt: string;
}
