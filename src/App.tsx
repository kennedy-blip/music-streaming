import { useState, useEffect, useMemo, useCallback } from 'react';
import { Song } from './types/music';
import { sampleSongs } from './data/sampleMusic';
import { 
  searchTracks, 
  getPopularTracks, 
  getFeaturedTracks, 
  getNewReleases,
  JamendoTrack,
  jamendoGenres 
} from './services/jamendoApi';
import MusicPlayer from './components/MusicPlayer';
import SongCard from './components/SongCard';
import SearchBar from './components/SearchBar';
import UploadForm from './components/UploadForm';
import { LoadingState } from './types/music';

// Convert Jamendo track to our Song format
function jamendoToSong(track: JamendoTrack): Song {
  return {
    id: track.id,
    title: track.name,
    artist: track.artist_name,
    album: track.album_name || 'Single',
    duration: track.duration,
    coverUrl: track.image,
    audioUrl: track.audio,
    genre: track.musicinfo?.tags?.genres?.[0] || 'Unknown',
    downloadUrl: track.audiodownload,
    downloadAllowed: track.audiodownload_allowed,
    artistId: track.artist_id,
    jamendoId: track.id,
    listens: track.stats?.listened,
    releaseDate: track.releasedate,
  };
}

type BrowseMode = 'popular' | 'featured' | 'new' | 'search';

export default function App() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [userSongs, setUserSongs] = useState<Song[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [browseMode, setBrowseMode] = useState<BrowseMode>('popular');
  const [error, setError] = useState<string | null>(null);

  // Fetch songs from Jamendo API
  const fetchSongs = useCallback(async (mode: BrowseMode, query?: string, genre?: string) => {
    setLoadingState('loading');
    setError(null);
    
    try {
      let tracks: JamendoTrack[] = [];
      
      switch (mode) {
        case 'search':
          if (query) {
            tracks = await searchTracks(query, { genre, limit: 30 });
          }
          break;
        case 'popular':
          tracks = await getPopularTracks(genre, 30);
          break;
        case 'featured':
          tracks = await getFeaturedTracks(genre, 30);
          break;
        case 'new':
          tracks = await getNewReleases(genre, 30);
          break;
      }
      
      if (tracks.length > 0) {
        const convertedSongs = tracks.map(jamendoToSong);
        setSongs(convertedSongs);
        setLoadingState('success');
      } else if (mode === 'search' && query) {
        // No results found for search
        setSongs([]);
        setLoadingState('success');
      } else {
        // Fallback to sample songs if API returns empty
        setSongs(sampleSongs);
        setLoadingState('success');
      }
    } catch (err) {
      console.error('Error fetching songs:', err);
      setError('Failed to load music. Using sample library instead.');
      setSongs(sampleSongs);
      setLoadingState('error');
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchSongs('popular');
  }, [fetchSongs]);

  // Handle search
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setBrowseMode('search');
      fetchSongs('search', query, selectedGenre === 'All' ? undefined : selectedGenre);
    } else {
      setBrowseMode('popular');
      fetchSongs('popular', undefined, selectedGenre === 'All' ? undefined : selectedGenre);
    }
  }, [fetchSongs, selectedGenre]);

  // Handle genre change
  const handleGenreChange = useCallback((genre: string) => {
    setSelectedGenre(genre);
    if (browseMode === 'search' && searchQuery) {
      fetchSongs('search', searchQuery, genre === 'All' ? undefined : genre);
    } else {
      fetchSongs(browseMode, undefined, genre === 'All' ? undefined : genre);
    }
  }, [browseMode, searchQuery, fetchSongs]);

  // Handle browse mode change
  const handleBrowseModeChange = useCallback((mode: BrowseMode) => {
    setBrowseMode(mode);
    setSearchQuery('');
    fetchSongs(mode, undefined, selectedGenre === 'All' ? undefined : selectedGenre);
  }, [selectedGenre, fetchSongs]);

  // Combine API songs with user uploaded songs
  const allSongs = useMemo(() => {
    return [...userSongs, ...songs];
  }, [userSongs, songs]);

  // Filter songs based on search query and genre (local filtering for user songs)
  const filteredSongs = useMemo(() => {
    return allSongs.filter(song => {
      const matchesGenre = selectedGenre === 'All' || 
        song.genre.toLowerCase() === selectedGenre.toLowerCase();
      return matchesGenre;
    });
  }, [allSongs, selectedGenre]);

  const handlePlay = (song: Song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    if (!currentSong) return;
    const currentIndex = filteredSongs.findIndex(s => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % filteredSongs.length;
    setCurrentSong(filteredSongs[nextIndex]);
  };

  const handlePrevious = () => {
    if (!currentSong) return;
    const currentIndex = filteredSongs.findIndex(s => s.id === currentSong.id);
    const previousIndex = currentIndex === 0 ? filteredSongs.length - 1 : currentIndex - 1;
    setCurrentSong(filteredSongs[previousIndex]);
  };

  const handleDownload = async (song: Song) => {
    if (!song.downloadUrl || song.downloadAllowed === false) {
      alert('Download is not available for this track.');
      return;
    }
    
    try {
      const link = document.createElement('a');
      link.href = song.downloadUrl;
      link.download = `${song.title} - ${song.artist}.mp3`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Download failed:', err);
      alert('Download failed. Please try again.');
    }
  };

  const handleUpload = (newSong: Song) => {
    setUserSongs(prev => [newSong, ...prev]);
    setTimeout(() => setShowUploadForm(false), 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30 pointer-events-none"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xl font-bold text-white hidden sm:block">MusicHub</span>
                  <span className="text-xs text-gray-400 hidden sm:block">Powered by Jamendo</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-400 hidden md:block">
                  {filteredSongs.length} songs
                </span>
                <button
                  onClick={() => setShowUploadForm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-500 hover:to-indigo-500 transition-all text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="hidden sm:inline">Upload</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
          {/* Search Bar */}
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={handleSearch}
            selectedGenre={selectedGenre}
            setSelectedGenre={handleGenreChange}
            genres={[...jamendoGenres]}
            onUploadClick={() => setShowUploadForm(true)}
          />

          {/* Browse Mode Tabs */}
          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
            <button
              onClick={() => handleBrowseModeChange('popular')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                browseMode === 'popular' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              🔥 Popular
            </button>
            <button
              onClick={() => handleBrowseModeChange('featured')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                browseMode === 'featured' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              ⭐ Featured
            </button>
            <button
              onClick={() => handleBrowseModeChange('new')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                browseMode === 'new' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              🆕 New Releases
            </button>
            {browseMode === 'search' && (
              <span className="px-4 py-2 bg-indigo-600/30 text-indigo-300 rounded-lg text-sm">
                🔍 Results for "{searchQuery}"
              </span>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-yellow-500/20 border border-yellow-500/30 rounded-lg text-yellow-300 text-sm">
              {error}
            </div>
          )}

          {/* Loading State */}
          {loadingState === 'loading' && (
            <div className="flex items-center justify-center py-20">
              <div className="flex flex-col items-center gap-4">
                <svg className="animate-spin w-12 h-12 text-purple-500" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-gray-400">Loading music...</p>
              </div>
            </div>
          )}

          {/* Results Header */}
          {loadingState !== 'loading' && (
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">
                {browseMode === 'search' ? 'Search Results' : 
                 browseMode === 'featured' ? 'Featured Tracks' :
                 browseMode === 'new' ? 'New Releases' : 'Popular Tracks'}
                <span className="text-gray-400 text-sm font-normal ml-2">
                  ({filteredSongs.length} {filteredSongs.length === 1 ? 'song' : 'songs'})
                </span>
              </h2>
              <span className="text-xs text-gray-500 capitalize">{selectedGenre}</span>
            </div>
          )}

          {/* Songs Grid */}
          {loadingState !== 'loading' && filteredSongs.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {filteredSongs.map(song => (
                <SongCard
                  key={song.id}
                  song={song}
                  isPlaying={isPlaying}
                  isCurrentSong={currentSong?.id === song.id}
                  onPlay={() => handlePlay(song)}
                  onDownload={() => handleDownload(song)}
                />
              ))}
            </div>
          ) : loadingState !== 'loading' && (
            <div className="text-center py-16">
              <svg className="w-24 h-24 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-400 mb-2">No songs found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </main>
      </div>

      {/* Music Player */}
      <MusicPlayer
        currentSong={currentSong}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />

      {/* Upload Form Modal */}
      {showUploadForm && (
        <UploadForm
          onUpload={handleUpload}
          onClose={() => setShowUploadForm(false)}
        />
      )}
    </div>
  );
}
