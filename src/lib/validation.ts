import { z } from 'zod';

export const contactSchema = z.object({
  locale: z.enum(['fr', 'en', 'ar']).default('fr'),
  requestType: z.enum(['proposal', 'info', 'partnership', 'career', 'other']).default('info'),
  fullName: z.string().trim().min(2).max(120),
  organization: z.string().trim().min(2).max(160),
  role: z.string().trim().max(120).optional().default(''),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(6).max(40),
  country: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(4000),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(''), // honeypot anti-spam
});

export const proposalSchema = z.object({
  locale: z.enum(['fr', 'en', 'ar']).default('fr'),
  fullName: z.string().trim().min(2).max(120),
  organization: z.string().trim().min(2).max(160),
  role: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(6).max(40),
  country: z.string().trim().min(2).max(80),
  sector: z.string().trim().min(2).max(120),
  donor: z.string().trim().max(120).optional().default(''),
  missionPhase: z.string().trim().min(2).max(120),
  timeline: z.string().trim().max(80).optional().default(''),
  message: z.string().trim().min(15).max(5000),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(''),
});

export const careerSchema = z.object({
  locale: z.enum(['fr', 'en', 'ar']).default('fr'),
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(6).max(40),
  position: z.string().trim().min(2).max(160),
  experienceYears: z.string().trim().min(1).max(40),
  linkedinOrPortfolio: z.string().trim().max(240).optional().default(''),
  message: z.string().trim().min(10).max(3000),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(''),
});
