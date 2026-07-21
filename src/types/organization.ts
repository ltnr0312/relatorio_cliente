export type OrganizationRole = 'OWNER' | 'ADMIN' | 'MANAGER' | 'ANALYST' | 'VIEWER' | 'CLIENT';

export type SubscriptionPlan = 'FREE' | 'STARTER' | 'PRO' | 'AGENCY' | 'ENTERPRISE';

export type SubscriptionStatus = 'ACTIVE' | 'INACTIVE' | 'TRIAL' | 'CANCELLED' | 'PAST_DUE';

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  subscriptionPlan: SubscriptionPlan;
  subscriptionStatus: SubscriptionStatus;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrganizationMember {
  id: string;
  organizationId: string;
  profileId: string;
  role: OrganizationRole;
  status: 'ACTIVE' | 'PENDING' | 'INACTIVE';
  invitedBy: string | null;
  joinedAt: string | null;
  createdAt: string;
}
