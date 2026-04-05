import { Song } from '../types/music';

interface SongCardProps {
  song: Song;
  isPlaying: boolean;
  isCurrentSong: boolean;
  onPlay: () => void;
  onDownload: () => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function SongCard({ song, isPlaying, isCurrentSong, onPlay, onDownload }: SongCardProps) {
  const canDownload = song.downloadAllowed !== false && song.downloadUrl;
  
  return (
    <div className={`group relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border ${isCurrentSong ? 'border-purple-500 ring-2 ring-purple-500/30' : 'border-gray-700/50 hover:border-purple-500/50'}`}>
      <div className="relative aspect-square overflow-hidden">
        <img
          src={song.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop'}
          alt={song.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={onPlay}
            className={`p-4 rounded-full transition-all duration-300 transform hover:scale-110 ${isCurrentSong && isPlaying ? 'bg-purple-500' : 'bg-white/90 hover:bg-white'}`}
          >
            {isCurrentSong && isPlaying ? (
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-8 h-8 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>

        {/* Now Playing Indicator */}
        {isCurrentSong && isPlaying && (
          <div className="absolute top-3 right-3 bg-purple-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
            Playing
          </div>
        )}
        
        {/* User Uploaded Badge */}
        {song.isUserUploaded && (
          <div className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
            My Upload
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-white truncate group-hover:text-purple-400 transition-colors">{song.title}</h3>
        <p className="text-sm text-gray-400 truncate">{song.artist}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-500 capitalize">{song.genre}</span>
          <span className="text-xs text-gray-500">{formatDuration(song.duration)}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={onPlay}
            className="flex-1 py-2 px-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm rounded-lg hover:from-purple-500 hover:to-indigo-500 transition-all font-medium"
          >
            {isCurrentSong && isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={onDownload}
            disabled={!canDownload}
            className={`p-2 rounded-lg transition-all ${canDownload ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white' : 'bg-gray-800 text-gray-600 cursor-not-allowed'}`}
            title={canDownload ? 'Download' : 'Download not available'}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
