declare module '@/components/HandoffPlatform' {
  import { FC } from 'react';
  
  interface HandoffPlatformProps {
    projectSlug?: string | null;
    initialProject?: any;
    onSave?: (project: any) => void;
    onFileUpload?: (file: File, folder: string) => Promise<string>;
    isAdmin?: boolean;
  }
  
  const HandoffPlatform: FC<HandoffPlatformProps>;
  export default HandoffPlatform;
}

declare module '@/components/ClientHandoffPlatform' {
  import { FC } from 'react';
  
  interface ClientHandoffPlatformProps {
    project: any;
  }
  
  const ClientHandoffPlatform: FC<ClientHandoffPlatformProps>;
  export default ClientHandoffPlatform;
}

declare module '@/lib/supabase' {
  import { SupabaseClient } from '@supabase/supabase-js';
  
  export const supabase: SupabaseClient;
  
  export interface ProjectSettings {
    slug: string;
    password: string;
    isPublished: boolean;
  }
  
  export interface Project {
    id: string;
    name: string;
    client: string;
    type: 'brand' | 'website' | 'product' | 'deck';
    date: string;
    overview: string;
    figmaLink: string;
    research: { documents: any[]; notes: any[] };
    logos: any[];
    colors: any[];
    typography: any[];
    webpages: any[];
    animations: any[];
    devNotes: string[];
    helpDocs: any[];
    settings: ProjectSettings;
    created_at?: string;
    updated_at?: string;
  }
  
  export const projectsApi: {
    getAll(): Promise<Project[]>;
    getById(id: string): Promise<Project | null>;
    getBySlug(slug: string): Promise<Project | null>;
    create(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project>;
    update(id: string, updates: Partial<Project>): Promise<Project>;
    delete(id: string): Promise<void>;
  };
  
  export const storageApi: {
    uploadFile(projectId: string, file: File, folder?: string): Promise<string>;
    deleteFile(filePath: string): Promise<void>;
    getPublicUrl(filePath: string): string;
  };
}
