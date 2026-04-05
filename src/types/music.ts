export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  coverUrl: string;
  audioUrl: string;
  genre: string;
  downloadUrl?: string;
  isUserUploaded?: boolean;
  // Jamendo specific fields
  artistId?: string;
  jamendoId?: string;
  downloadAllowed?: boolean;
  listens?: number;
  releaseDate?: string;
}

export interface Playlist {
  id: string;
  name: string;
  songs: Song[];
}

// API loading states
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
