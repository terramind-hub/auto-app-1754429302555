import { Song, Playlist, Album, Artist } from '@/types/music'

export const mockSongs: Song[] = [
  {
    id: '1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: 200,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseDate: '2019-11-29',
    genre: 'Pop'
  },
  {
    id: '2',
    title: 'Watermelon Sugar',
    artist: 'Harry Styles',
    album: 'Fine Line',
    duration: 174,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    releaseDate: '2020-05-15',
    genre: 'Pop Rock'
  },
  {
    id: '3',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    duration: 203,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    releaseDate: '2020-03-27',
    genre: 'Disco Pop'
  },
  {
    id: '4',
    title: 'Good 4 U',
    artist: 'Olivia Rodrigo',
    album: 'SOUR',
    duration: 178,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseDate: '2021-05-14',
    genre: 'Pop Punk'
  },
  {
    id: '5',
    title: 'Stay',
    artist: 'The Kid LAROI & Justin Bieber',
    album: 'Stay',
    duration: 141,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    releaseDate: '2021-07-09',
    genre: 'Pop'
  },
  {
    id: '6',
    title: 'Heat Waves',
    artist: 'Glass Animals',
    album: 'Dreamland',
    duration: 238,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    releaseDate: '2020-06-29',
    genre: 'Indie Pop'
  },
  {
    id: '7',
    title: 'Industry Baby',
    artist: 'Lil Nas X & Jack Harlow',
    album: 'MONTERO',
    duration: 212,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseDate: '2021-07-23',
    genre: 'Hip Hop'
  },
  {
    id: '8',
    title: 'Bad Habits',
    artist: 'Ed Sheeran',
    album: '=',
    duration: 231,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    releaseDate: '2021-06-25',
    genre: 'Pop'
  },
  {
    id: '9',
    title: 'Peaches',
    artist: 'Justin Bieber ft. Daniel Caesar & Giveon',
    album: 'Justice',
    duration: 198,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    releaseDate: '2021-03-19',
    genre: 'R&B'
  },
  {
    id: '10',
    title: 'Montero (Call Me By Your Name)',
    artist: 'Lil Nas X',
    album: 'MONTERO',
    duration: 137,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseDate: '2021-03-26',
    genre: 'Pop Rap'
  }
]

export const mockPlaylists: Playlist[] = [
  {
    id: 'liked',
    name: 'Liked Songs',
    description: 'Your favorite tracks',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    songIds: [],
    createdAt: '2023-01-01',
    isPublic: false,
    owner: 'You'
  },
  {
    id: '1',
    name: 'Today\'s Top Hits',
    description: 'The biggest songs right now',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    songIds: ['1', '2', '3', '4', '5'],
    createdAt: '2023-01-01',
    isPublic: true,
    owner: 'Spotify'
  },
  {
    id: '2',
    name: 'RapCaviar',
    description: 'New music from hip-hop\'s biggest stars',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    songIds: ['7', '10'],
    createdAt: '2023-01-01',
    isPublic: true,
    owner: 'Spotify'
  },
  {
    id: '3',
    name: 'Pop Rising',
    description: 'The next generation of pop superstars',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    songIds: ['2', '3', '4', '8'],
    createdAt: '2023-01-01',
    isPublic: true,
    owner: 'Spotify'
  },
  {
    id: '4',
    name: 'Indie Pop',
    description: 'The best in indie pop',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    songIds: ['6'],
    createdAt: '2023-01-01',
    isPublic: true,
    owner: 'Spotify'
  },
  {
    id: '5',
    name: 'Chill Hits',
    description: 'Kick back to the best new and recent chill hits',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    songIds: ['5', '6', '9'],
    createdAt: '2023-01-01',
    isPublic: true,
    owner: 'Spotify'
  }
]

export const mockAlbums: Album[] = [
  {
    id: '1',
    name: 'After Hours',
    artist: 'The Weeknd',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseDate: '2020-03-20',
    genre: 'Pop',
    songIds: ['1']
  },
  {
    id: '2',
    name: 'Fine Line',
    artist: 'Harry Styles',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    releaseDate: '2019-12-13',
    genre: 'Pop Rock',
    songIds: ['2']
  },
  {
    id: '3',
    name: 'Future Nostalgia',
    artist: 'Dua Lipa',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    releaseDate: '2020-03-27',
    genre: 'Disco Pop',
    songIds: ['3']
  },
  {
    id: '4',
    name: 'SOUR',
    artist: 'Olivia Rodrigo',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseDate: '2021-05-21',
    genre: 'Pop Punk',
    songIds: ['4']
  },
  {
    id: '5',
    name: 'Dreamland',
    artist: 'Glass Animals',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    releaseDate: '2020-08-07',
    genre: 'Indie Pop',
    songIds: ['6']
  }
]

export const mockArtists: Artist[] = [
  {
    id: '1',
    name: 'The Weeknd',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    bio: 'Canadian singer, songwriter, and record producer',
    followers: 85000000,
    genres: ['Pop', 'R&B', 'Alternative R&B'],
    albumIds: ['1'],
    songIds: ['1']
  },
  {
    id: '2',
    name: 'Harry Styles',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    bio: 'English singer, songwriter, and actor',
    followers: 65000000,
    genres: ['Pop', 'Rock', 'Folk'],
    albumIds: ['2'],
    songIds: ['2']
  },
  {
    id: '3',
    name: 'Dua Lipa',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    bio: 'English singer and songwriter',
    followers: 75000000,
    genres: ['Pop', 'Dance-pop', 'Disco'],
    albumIds: ['3'],
    songIds: ['3']
  },
  {
    id: '4',
    name: 'Olivia Rodrigo',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    bio: 'American singer-songwriter and actress',
    followers: 45000000,
    genres: ['Pop', 'Alternative Rock', 'Pop Punk'],
    albumIds: ['4'],
    songIds: ['4']
  },
  {
    id: '5',
    name: 'Glass Animals',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    bio: 'English indie rock band',
    followers: 25000000,
    genres: ['Indie Pop', 'Psychedelic Pop', 'Electronic'],
    albumIds: ['5'],
    songIds: ['6']
  }
]