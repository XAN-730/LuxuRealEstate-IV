export type UserRole = 'Administrator' | 'Broker' | 'Agent' | 'Viewer';
export type UserStatus = 'Active' | 'Away' | 'Inactive' | 'Suspended';

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  role: UserRole;
  status: UserStatus;
  properties_assigned: number;
  sales_ytd: number;
  created_at: string;
}

export interface UserPreferences {
  user_id: string;
  new_property_alerts: boolean;
  visit_reminders: boolean;
  marketing_emails: boolean;
}

export interface UserFilters {
  search?: string;
  role?: UserRole | 'All';
  page: number;
  pageSize: number;
}
