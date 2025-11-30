import { ReactNode } from 'react';

export interface Service {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
}

export interface Benefit {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface CompanyLogo {
  id: string;
  name: string;
  logo: string;
  alt: string;
}

export interface TrustIndicator {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
}

export interface PostSetupService {
  id: string;
  icon: ReactNode;
  title: string;
  services: string[];
}
