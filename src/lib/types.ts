export type NicheStatus = 'pending' | 'analyzing' | 'ready' | 'archived' | 'rejected';
export type NicheCategory = 'SaaS' | 'e-commerce' | 'content creation' | 'service business' | 'local business' | 'consulting';
export type NicheOpportunity = 'high' | 'medium' | 'low';
export type NicheDemandTrend = 'rising' | 'stable' | 'falling';

export interface AnalysisRequest {
  id: string;
  nicheIdea: string;
  targetAudience: string;
  keywords: string[];
  competitors: string[];
  potentialSolutions: string;
  submissionDate: string; // ISO date string
  status: NicheStatus;
  priority: 'low' | 'medium' | 'high';
  estimatedCompletion: string; // ISO date string or 'N/A'
  assignedTo?: string;
}

export interface NicheReport {
  id: string;
  requestId: string;
  title: string;
  generatedDate: string; // ISO date string
  status: 'draft' | 'published' | 'archived';
  category: NicheCategory;
  opportunityScore: number; // 0-100
  demandTrend: NicheDemandTrend;
  competitionLevel: number; // 0-100
  targetKeywords: { keyword: string; volume: number; difficulty: number }[];
  audienceInsights: string;
  valueProposition: string;
  monetizationStrategies: string[];
  actionableSteps: string[];
  summary: string;
  exportReady: boolean;
}

export interface Activity {
  id: string;
  timestamp: string; // ISO date string
  type: 'report_generated' | 'request_submitted' | 'report_updated' | 'user_login';
  description: string;
  user: string;
  relatedId?: string; // ID of the report or request
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar?: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface Stat {
  id: string;
  label: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
}

export interface SparklineData {
  id: string;
  label: string;
  data: number[];
  color: string;
}

export interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
}

export interface SelectOption {
  value: string;
  label: string;
}