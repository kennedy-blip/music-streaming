import { Song } from '../types/music';

// Sample songs for fallback when API is unavailable
export const sampleSongs: Song[] = [
  {
    id: '1',
    title: 'Summer Vibes',
    artist: 'Ocean Dreams',
    album: 'Endless Summer',
    duration: 225, // 3:45 in seconds
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    genre: 'Electronic',
    downloadUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    downloadAllowed: true,
  },
  {
    id: '2',
    title: 'Midnight Jazz',
    artist: 'Blue Note Trio',
    album: 'Night Sessions',
    duration: 272, // 4:32
    coverUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    genre: 'Jazz',
    downloadUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    downloadAllowed: true,
  },
  {
    id: '3',
    title: 'Rock Revolution',
    artist: 'Thunder Strike',
    album: 'Storm Rising',
    duration: 255, // 4:15
    coverUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    genre: 'Rock',
    downloadUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    downloadAllowed: true,
  },
  {
    id: '4',
    title: 'Chill Waves',
    artist: 'Ambient Sky',
    album: 'Relaxation',
    duration: 320, // 5:20
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    genre: 'Ambient',
    downloadUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    downloadAllowed: true,
  },
  {
    id: '5',
    title: 'Dance Floor',
    artist: 'DJ Pulse',
    album: 'Club Nights',
    duration: 235, // 3:55
    coverUrl: 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    genre: 'Dance',
    downloadUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    downloadAllowed: true,
  },
  {
    id: '6',
    title: 'Acoustic Morning',
    artist: 'Sarah Strings',
    album: 'Sunrise',
    duration: 210, // 3:30
    coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    genre: 'Acoustic',
    downloadUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    downloadAllowed: true,
  },
  {
    id: '7',
    title: 'Urban Beats',
    artist: 'Metro Sound',
    album: 'City Lights',
    duration: 248, // 4:08
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    genre: 'Hip-Hop',
    downloadUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    downloadAllowed: true,
  },
  {
    id: '8',
    title: 'Classical Dreams',
    artist: 'Symphony Orchestra',
    album: 'Timeless',
    duration: 372, // 6:12
    coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    genre: 'Classical',
    downloadUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    downloadAllowed: true,
  }
];

export const genres = ['All', 'Electronic', 'Jazz', 'Rock', 'Ambient', 'Dance', 'Acoustic', 'Hip-Hop', 'Classical', 'Pop', 'Metal', 'Folk', 'Blues', 'Reggae', 'World'];
