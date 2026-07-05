import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ClientTestimonial {
  id: string;
  clientName: string;
  role: string;
  feedback: string;
  location: string;
}

export enum LocationType {
  JABALPUR = 'Jabalpur (HQ)',
  ALLAHABAD = 'Allahabad (Prayagraj)',
  DELHI = 'Delhi NCR'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}