/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface InspectionRequest {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  buildingType: string;
  location: string;
  issueDescription: string;
  requestedDate: string;
  status: 'pending' | 'confirmed' | 'scheduled';
}

export interface LiftAuditInput {
  liftAge: number; // in years
  brand: string;
  usageLevel: 'low' | 'medium' | 'high'; // low: residential small, medium: hotel, high: commercial tower/hospital
  repairFrequency: 'rarely' | 'monthly' | 'weekly';
  lastInspectionMonths: number;
}

export interface LiftAuditResult {
  riskScore: number; // 0 to 100
  riskCategory: 'Low' | 'Moderate' | 'High' | 'Critical';
  recommendedInterval: string;
  nextSteps: string[];
  actionPlan: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  industry: string;
  problem: string;
  solution: string;
  result: string;
  downtimeBefore: string;
  downtimeAfter: string;
  performanceGain: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'routine' | 'emergency' | 'modernization';
  description: string;
  items: string[];
  ctaLabel: string;
}
