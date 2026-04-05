// Jamendo API Service
// Free API with 500,000+ tracks from independent artists
// Test client_id: 709fa152 (for testing read API)
// Up to 35,000 requests/month free tier

const JAMENDO_BASE_URL = 'https://api.jamendo.com/v3.0';
const CLIENT_ID = '709fa152'; // Free test client_id

export interface JamendoTrack {
  id: string;
  name: string;
  duration: number;
  artist_id: string;
  artist_name: string;
  artist_idstr: string;
  album_id: string;
  album_name: string;
  album_idstr: string;
  audio: string; // Streaming URL
  audiodownload: string; // Download URL
  audiodownload_allowed: boolean;
  image: string; // Album art
  musicinfo?: {
    vocalinstrumental: string;
    lang: string;
    gender: string;
    acousticelectric: string;
    speed: string;
    tags: {
      genres: string[];
      instruments: string[];
      vartags: string[];
    };
  };
  stats?: {
    listened: number;
    downloaded: number;
    playlists: number;
    favorited: number;
  };
  releasedate: string;
}

export interface JamendoSearchResponse {
  headers: {
    status: string;
    code: number;
    error_message: string;
    warnings: string;
    results_count: number;
  };
  results: JamendoTrack[];
}

export interface JamendoArtist {
  id: string;
  name: string;
  dispname: string;
  image: string;
  listeners: number;
  albums: number;
}

// Search for tracks
export async function searchTracks(
  query: string,
  options: {
    limit?: number;
    offset?: number;
    genre?: string;
    order?: 'relevance' | 'popularity_total' | 'downloads_total' | 'releasedate';
  } = {}
): Promise<JamendoTrack[]> {
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    format: 'json',
    limit: String(options.limit || 20),
    offset: String(options.offset || 0),
    namesearch: query,
    include: 'musicinfo+stats',
    audioformat: 'mp32', // Good quality VBR MP3
    imagesize: '300',
    order: options.order || 'relevance',
  });

  if (options.genre && options.genre !== 'All') {
    params.set('tags', options.genre.toLowerCase());
  }

  try {
    const response = await fetch(`${JAMENDO_BASE_URL}/tracks?${params}`);
    if (!response.ok) throw new Error('Failed to fetch tracks');
    const data: JamendoSearchResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error searching tracks:', error);
    return [];
  }
}

// Get popular/trending tracks
export async function getPopularTracks(
  genre?: string,
  limit: number = 20
): Promise<JamendoTrack[]> {
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    format: 'json',
    limit: String(limit),
    include: 'musicinfo+stats',
    audioformat: 'mp32',
    imagesize: '300',
    order: 'popularity_total_desc',
  });

  if (genre && genre !== 'All') {
    params.set('tags', genre.toLowerCase());
  }

  try {
    const response = await fetch(`${JAMENDO_BASE_URL}/tracks?${params}`);
    if (!response.ok) throw new Error('Failed to fetch popular tracks');
    const data: JamendoSearchResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching popular tracks:', error);
    return [];
  }
}

// Get featured tracks (selected by Jamendo team)
export async function getFeaturedTracks(
  genre?: string,
  limit: number = 20
): Promise<JamendoTrack[]> {
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    format: 'json',
    limit: String(limit),
    include: 'musicinfo+stats',
    audioformat: 'mp32',
    imagesize: '300',
    featured: '1',
    order: 'popularity_total_desc',
  });

  if (genre && genre !== 'All') {
    params.set('tags', genre.toLowerCase());
  }

  try {
    const response = await fetch(`${JAMENDO_BASE_URL}/tracks?${params}`);
    if (!response.ok) throw new Error('Failed to fetch featured tracks');
    const data: JamendoSearchResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching featured tracks:', error);
    return [];
  }
}

// Get new releases
export async function getNewReleases(
  genre?: string,
  limit: number = 20
): Promise<JamendoTrack[]> {
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    format: 'json',
    limit: String(limit),
    include: 'musicinfo+stats',
    audioformat: 'mp32',
    imagesize: '300',
    order: 'releasedate_desc',
  });

  if (genre && genre !== 'All') {
    params.set('tags', genre.toLowerCase());
  }

  try {
    const response = await fetch(`${JAMENDO_BASE_URL}/tracks?${params}`);
    if (!response.ok) throw new Error('Failed to fetch new releases');
    const data: JamendoSearchResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching new releases:', error);
    return [];
  }
}

// Get tracks by artist
export async function getTracksByArtist(
  artistId: string,
  limit: number = 10
): Promise<JamendoTrack[]> {
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    format: 'json',
    limit: String(limit),
    artist_id: artistId,
    include: 'musicinfo+stats',
    audioformat: 'mp32',
    imagesize: '300',
  });

  try {
    const response = await fetch(`${JAMENDO_BASE_URL}/tracks?${params}`);
    if (!response.ok) throw new Error('Failed to fetch artist tracks');
    const data: JamendoSearchResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching artist tracks:', error);
    return [];
  }
}

// Available genres from Jamendo
export const jamendoGenres = [
  'All',
  'electronic',
  'pop',
  'rock',
  'jazz',
  'classical',
  'hiphop',
  'metal',
  'world',
  'soundtrack',
  'lounge',
  'relaxation',
  'songwriter',
  'folk',
  'ambient',
  'indie',
  'dance',
  'blues',
  'funk',
  'punk',
  'reggae',
  'latin',
];
