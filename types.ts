
export enum UserRole {
  ADMIN = 'admin',
  EMPLOYEE = 'employee'
}

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
}

export interface ContentItem {
  id: string;
  title: string;
  category: string;
  content: string; // Markdown
  tags: string[];
  attachments?: string[];
  is_mandatory: boolean;
  due_date?: string;
  status?: 'open' | 'in_progress' | 'completed';
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Vehicle {
  id: string;
  license_plate: string;
  tuv_date: string;
  sp_date: string;
  last_check?: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  mandatory: boolean;
  photo_required: boolean;
}

export interface IncidentReport {
  id: string;
  user_id: string;
  type: string;
  timestamp: string;
  location: string;
  description: string;
  involved_parties: string;
  photos: string[];
}
