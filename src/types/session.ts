import { LeadData } from './lead';

export type ConversationStep =
  | 'greeting'
  | 'understand_need'
  | 'qualify_company'
  | 'qualify_budget'
  | 'qualify_timeline'
  | 'collect_name'
  | 'collect_email'
  | 'collect_call_time'
  | 'complete';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface SessionData {
  phone: string;
  step: ConversationStep;
  history: Message[];
  lead: Partial<LeadData>;
  startedAt: string;
  lastActiveAt: string;
}
