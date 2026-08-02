export interface Project {
  id: string;
  title: string;
  category: '3D Web' | 'Full Stack' | 'Portfolio' | 'E-Commerce' | 'AI App';
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  metrics?: string;
}

export interface Service {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  priceStarting: string;
  deliveryTime: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectType: string;
}

export interface ReelPost {
  id: string;
  title: string;
  views: string;
  likes: string;
  thumbnail: string;
  videoPlaceholderBg: string;
  caption: string;
  type: 'Reel' | 'Post';
  date: string;
}

export interface EstimateOptions {
  projectType: 'portfolio' | 'business' | '3d_web' | 'ecommerce' | 'custom_app';
  pages: number;
  include3D: boolean;
  includeAI: boolean;
  includeSEO: boolean;
  urgency: 'normal' | 'express' | 'urgent';
}
