export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  github_link?: string;
  live_link?: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon?: string;
  is_active: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: number;
  name: string;
  category: 'technical' | 'soft';
  proficiency_level: number;
  is_active: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: number;
  full_name: string;
  bio: string;
  email: string;
  phone?: string;
  social_links?: { [key: string]: string };
  cv_url?: string;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  token_type: string;
}
