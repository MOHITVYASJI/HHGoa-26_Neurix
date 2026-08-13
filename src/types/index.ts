export type FormatMode = 'builder-id' | 'pfp-frame';

export interface BuilderData {
  fullName: string;
  stackRole: string;
  teamCompany: string;
  builderClass: string;
  photo: string | null;
  photoFile: File | null;
}

export interface GeneratedCard {
  id: string;
  imageUrl: string;
  imageBlob: Blob | null;
  builderData: BuilderData;
  format: FormatMode;
  createdAt: string;
}

export interface UploadState {
  status: 'idle' | 'dragging' | 'processing' | 'preview' | 'error';
  preview: string | null;
  file: File | null;
  error: string | null;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
  duration?: number;
}

export interface ExampleBuilder {
  name: string;
  role: string;
  builderClass: string;
  avatar: string;
}
