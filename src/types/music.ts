export interface Song {
  id: string
  title: string
  artist: string
  album: string
  duration: number
  audioUrl: string
  imageUrl: string
  releaseDate: string
  genre: string
}

export interface Playlist {
  id: string
  name: string
  description: string
  imageUrl: string
  songIds: string[]
  createdAt: string
  isPublic: boolean
  owner: string
}

export interface Album {
  id: string
  name: string
  artist: string
  imageUrl: string
  releaseDate: string
  genre: string
  songIds: string[]
}

export interface Artist {
  id: string
  name: string
  imageUrl: string
  bio: string
  followers: number
  genres: string[]
  albumIds: string[]
  songIds: string[]
}

export interface User {
  id: string
  name: string
  email: string
  imageUrl: string
  playlists: string[]
  likedSongs: string[]
  following: string[]
}