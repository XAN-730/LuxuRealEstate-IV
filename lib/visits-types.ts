import { Property } from './types';
import { UserProfile } from './user-types';

export type VisitStatus = 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';

export interface Visit {
  id: string;
  propertyId: string;
  userId: string;
  agentId: string;
  visitDate: string;
  visitTime: string;
  message?: string;
  status: VisitStatus;
  createdAt: string;
  property?: Property;
  user?: UserProfile;
  agent?: UserProfile;
}

export type VisitInput = {
  propertyId: string;
  agentId: string;
  visitDate: string;
  visitTime: string;
  message?: string;
};
