'use client'

import React, { createContext, useContext, useReducer, useRef, useEffect } from 'react'
import { Song, Playlist, Album, Artist } from '@/types/music'
import { mockSongs, mockPlaylists, mockAlbums, mockArtists } from '@/data/mockData'

interface MusicState {
  currentSong: Song | null
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  isShuffled: boolean
  repeatMode: 'off' | 'all' | 'one'
  queue: Song[]
  currentIndex: number
  songs: Song[]
  playlists: Playlist[]
  albums: Album[]
  artists: Artist[]
  likedSongs: string[]
  recentlyPlayed: Song[]
  searchQuery: string
  searchResults: {
    songs: Song[]
    playlists: Playlist[]
    albums: Album[]
    artists: Artist[]
  }
}

type MusicAction =
  | { type: 'PLAY_SONG'; payload: { song: Song; queue?: Song[]; index?: number } }
  | { type: 'TOGGLE_PLAY' }
  | { type: 'NEXT_SONG' }
  | { type: 'PREVIOUS_SONG' }
  | { type: 'SET_CURRENT_TIME'; payload: number }
  | { type: 'SET_DURATION'; payload: number }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'TOGGLE_MUTE' }
  | { type: 'TOGGLE_SHUFFLE' }
  | { type: 'TOGGLE_REPEAT' }
  | { type: 'LIKE_SONG'; payload: string }
  | { type: 'UNLIKE_SONG'; payload: string }
  | { type: 'ADD_TO_RECENTLY_PLAYED'; payload: Song }
  | { type: 'CREATE_PLAYLIST'; payload: Playlist }
  | { type: 'UPDATE_PLAYLIST'; payload: Playlist }
  | { type: 'DELETE_PLAYLIST'; payload: string }
  | { type: 'ADD_SONG_TO_PLAYLIST'; payload: { playlistId: string; songId: string } }
  | { type: 'REMOVE_SONG_FROM_PLAYLIST'; payload: { playlistId: string; songId: string } }
  | { type: 'SEARCH'; payload: string }

const initialState: MusicState = {
  currentSong: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  isMuted: false,
  isShuffled: false,
  repeatMode: 'off',
  queue: [],
  currentIndex: 0,
  songs: mockSongs,
  playlists: mockPlaylists,
  albums: mockAlbums,
  artists: mockArtists,
  likedSongs: [],
  recentlyPlayed: [],
  searchQuery: '',
  searchResults: {
    songs: [],
    playlists: [],
    albums: [],
    artists: [],
  },
}

function musicReducer(state: MusicState, action: MusicAction): MusicState {
  switch (action.type) {
    case 'PLAY_SONG':
      const { song, queue = state.songs, index = 0 } = action.payload
      return {
        ...state,
        currentSong: song,
        isPlaying: true,
        queue,
        currentIndex: index,
        currentTime: 0,
      }
    
    case 'TOGGLE_PLAY':
      return {
        ...state,
        isPlaying: !state.isPlaying,
      }
    
    case 'NEXT_SONG':
      if (state.queue.length === 0) return state
      
      let nextIndex = state.currentIndex + 1
      if (nextIndex >= state.queue.length) {
        nextIndex = state.repeatMode === 'all' ? 0 : state.currentIndex
      }
      
      if (nextIndex === state.currentIndex && state.repeatMode !== 'one') {
        return { ...state, isPlaying: false }
      }
      
      return {
        ...state,
        currentSong: state.queue[nextIndex],
        currentIndex: nextIndex,
        currentTime: 0,
      }
    
    case 'PREVIOUS_SONG':
      if (state.queue.length === 0) return state
      
      let prevIndex = state.currentIndex - 1
      if (prevIndex < 0) {
        prevIndex = state.repeatMode === 'all' ? state.queue.length - 1 : 0
      }
      
      return {
        ...state,
        currentSong: state.queue[prevIndex],
        currentIndex: prevIndex,
        currentTime: 0,
      }
    
    case 'SET_CURRENT_TIME':
      return {
        ...state,
        currentTime: action.payload,
      }
    
    case 'SET_DURATION':
      return {
        ...state,
        duration: action.payload,
      }
    
    case 'SET_VOLUME':
      return {
        ...state,
        volume: action.payload,
        isMuted: action.payload === 0,
      }
    
    case 'TOGGLE_MUTE':
      return {
        ...state,
        isMuted: !state.isMuted,
      }
    
    case 'TOGGLE_SHUFFLE':
      return {
        ...state,
        isShuffled: !state.isShuffled,
      }
    
    case 'TOGGLE_REPEAT':
      const repeatModes: ('off' | 'all' | 'one')[] = ['off', 'all', 'one']
      const currentModeIndex = repeatModes.indexOf(state.repeatMode)
      const nextModeIndex = (currentModeIndex + 1) % repeatModes.length
      
      return {
        ...state,
        repeatMode: repeatModes[nextModeIndex],
      }
    
    case 'LIKE_SONG':
      return {
        ...state,
        likedSongs: [...state.likedSongs, action.payload],
      }
    
    case 'UNLIKE_SONG':
      return {
        ...state,
        likedSongs: state.likedSongs.filter(id => id !== action.payload),
      }
    
    case 'ADD_TO_RECENTLY_PLAYED':
      const recentlyPlayed = [action.payload, ...state.recentlyPlayed.filter(s => s.id !== action.payload.id)].slice(0, 50)
      return {
        ...state,
        recentlyPlayed,
      }
    
    case 'CREATE_PLAYLIST':
      return {
        ...state,
        playlists: [...state.playlists, action.payload],
      }
    
    case 'UPDATE_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.map(p => p.id === action.payload.id ? action.payload : p),
      }
    
    case 'DELETE_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.filter(p => p.id !== action.payload),
      }
    
    case 'ADD_SONG_TO_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.map(p => 
          p.id === action.payload.playlistId
            ? { ...p, songIds: [...p.songIds, action.payload.songId] }
            : p
        ),
      }
    
    case 'REMOVE_SONG_FROM_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.map(p => 
          p.id === action.payload.playlistId
            ? { ...p, songIds: p.songIds.filter(id => id !== action.payload.songId) }
            : p
        ),
      }
    
    case 'SEARCH':
      const query = action.payload.toLowerCase()
      const searchResults = {
        songs: state.songs.filter(song => 
          song.title.toLowerCase().includes(query) ||
          song.artist.toLowerCase().includes(query) ||
          song.album.toLowerCase().includes(query)
        ),
        playlists: state.playlists.filter(playlist => 
          playlist.name.toLowerCase().includes(query)
        ),
        albums: state.albums.filter(album => 
          album.name.toLowerCase().includes(query) ||
          album.artist.toLowerCase().includes(query)
        ),
        artists: state.artists.filter(artist => 
          artist.name.toLowerCase().includes(query)
        ),
      }
      
      return {
        ...state,
        searchQuery: action.payload,
        searchResults,
      }
    
    default:
      return state
  }
}

const MusicContext = createContext<{
  state: MusicState
  dispatch: React.Dispatch<MusicAction>
  audioRef: React.RefObject<HTMLAudioElement>
} | null>(null)

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(musicReducer, initialState)
  const audioRef = useRef<HTMLAudioElement>(null)
  
  // Handle audio events
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    
    const handleTimeUpdate = () => {
      dispatch({ type: 'SET_CURRENT_TIME', payload: audio.currentTime })
    }
    
    const handleDurationChange = () => {
      dispatch({ type: 'SET_DURATION', payload: audio.duration })
    }
    
    const handleEnded = () => {
      if (state.repeatMode === 'one') {
        audio.currentTime = 0
        audio.play()
      } else {
        dispatch({ type: 'NEXT_SONG' })
      }
    }
    
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('durationchange', handleDurationChange)
    audio.addEventListener('ended', handleEnded)
    
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('durationchange', handleDurationChange)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [state.repeatMode])
  
  // Handle play/pause
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    
    if (state.isPlaying) {
      audio.play().catch(console.error)
    } else {
      audio.pause()
    }
  }, [state.isPlaying, state.currentSong])
  
  // Handle volume changes
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    
    audio.volume = state.isMuted ? 0 : state.volume
  }, [state.volume, state.isMuted])
  
  // Add to recently played when song changes
  useEffect(() => {
    if (state.currentSong && state.isPlaying) {
      dispatch({ type: 'ADD_TO_RECENTLY_PLAYED', payload: state.currentSong })
    }
  }, [state.currentSong, state.isPlaying])
  
  return (
    <MusicContext.Provider value={{ state, dispatch, audioRef }}>
      {children}
      <audio ref={audioRef} src={state.currentSong?.audioUrl} preload="metadata" />
    </MusicContext.Provider>
  )
}

export function useMusicContext() {
  const context = useContext(MusicContext)
  if (!context) {
    throw new Error('useMusicContext must be used within a MusicProvider')
  }
  return context
}