export interface AuthRequest {
  username: string;
  password?: string;
}

export interface AuthResponse {
  message: string;
}

export interface SaveNoteRequest {
  title: string;
  content: string;
  color: string;
}

export interface NoteResponse {
  id: number;
  title: string;
  content: string;
  color: string;
  createdAt: string;
}