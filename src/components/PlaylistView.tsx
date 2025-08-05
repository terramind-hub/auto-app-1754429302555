'use client'

import { useMusicContext } from '@/contexts/MusicContext'
import { PlayIcon, PauseIcon, HeartIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/solid'
import { HeartIcon as HeartIconOutline } from '@heroicons/react/24/outline'
import { SongRow } from './SongRow'
import { formatTime } from '@/utils/formatTime'
import Image from 'next/image'

interface PlaylistViewProps {
  playlistId: string
}

export function PlaylistView({ playlistId }: PlaylistViewProps) {
  const { state, dispatch } = useMusicContext()
  
  const playlist = state.playlists.find(p => p.id === playlistId)
  
  if (!playlist) {
    return (
      <div className="p-8">
        <p className="text-white text-xl">Playlist not found</p>
      </div>
    )
  }
  
  const playlistSongs = playlist.songIds
    .map(id => state.songs.find(song => song.id === id))
    .filter(Boolean) as any[]
  
  const totalDuration = playlistSongs.reduce((acc, song) => acc + song.duration, 0)
  const isLikedPlaylist = playlistId === 'liked'
  const likedSongs = isLikedPlaylist
    ? state.likedSongs.map(id => state.songs.find(song => song.id === id)).filter(Boolean)
    : []
  
  const songsToDisplay = isLikedPlaylist ? likedSongs : playlistSongs
  
  const isCurrentPlaylistPlaying = state.currentSong && songsToDisplay.some(song => song.id === state.currentSong?.id)
  
  const handlePlayPlaylist = () => {
    if (songsToDisplay.length === 0) return
    
    if (isCurrentPlaylistPlaying && state.isPlaying) {
      dispatch({ type: 'TOGGLE_PLAY' })
    } else {
      dispatch({
        type: 'PLAY_SONG',
        payload: {
          song: songsToDisplay[0],
          queue: songsToDisplay,
          index: 0
        }
      })
    }
  }
  
  return (
    <div>
      {/* Playlist Header */}
      <div className="bg-gradient-to-b from-spotify-green/20 to-transparent p-8 pb-6">
        <div className="flex items-end space-x-6">
          <div className="w-60 h-60 bg-spotify-dark rounded-lg shadow-2xl overflow-hidden">
            {isLikedPlaylist ? (
              <div className="w-full h-full bg-gradient-to-br from-purple-700 to-blue-300 flex items-center justify-center">
                <HeartIcon className="w-24 h-24 text-white" />
              </div>
            ) : (
              <Image
                src={playlist.imageUrl}
                alt={playlist.name}
                width={240}
                height={240}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          
          <div className="flex-1">
            <p className="text-sm font-medium text-white mb-2">
              {playlist.isPublic ? 'Public Playlist' : 'Playlist'}
            </p>
            <h1 className="text-6xl font-bold text-white mb-6">
              {playlist.name}
            </h1>
            <p className="text-spotify-lightgray mb-4">
              {playlist.description}
            </p>
            <div className="flex items-center text-sm text-spotify-lightgray">
              <span className="font-medium text-white">{playlist.owner}</span>
              {songsToDisplay.length > 0 && (
                <>
                  <span className="mx-1">•</span>
                  <span>{songsToDisplay.length} songs</span>
                  <span className="mx-1">•</span>
                  <span>{formatTime(totalDuration)}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Controls */}
      <div className="px-8 py-6 flex items-center space-x-6">
        <button
          onClick={handlePlayPlaylist}
          disabled={songsToDisplay.length === 0}
          className="bg-spotify-green text-black rounded-full p-4 hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isCurrentPlaylistPlaying && state.isPlaying ? (
            <PauseIcon className="w-6 h-6" />
          ) : (
            <PlayIcon className="w-6 h-6" />
          )}
        </button>
        
        {!isLikedPlaylist && (
          <button className="text-spotify-lightgray hover:text-white transition-colors">
            <HeartIconOutline className="w-8 h-8" />
          </button>
        )}
        
        <button className="text-spotify-lightgray hover:text-white transition-colors">
          <EllipsisHorizontalIcon className="w-8 h-8" />
        </button>
      </div>
      
      {/* Song List */}
      <div className="px-8 pb-8">
        {songsToDisplay.length > 0 ? (
          <div className="space-y-1">
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 px-4 py-2 text-sm text-spotify-lightgray border-b border-spotify-gray mb-4">
              <div className="col-span-1">#</div>
              <div className="col-span-5">Title</div>
              <div className="col-span-3">Album</div>
              <div className="col-span-2">Date added</div>
              <div className="col-span-1 text-right">Duration</div>
            </div>
            
            {/* Songs */}
            {songsToDisplay.map((song, index) => (
              <SongRow
                key={song.id}
                song={song}
                index={index + 1}
                showAlbum
                showDateAdded
                queue={songsToDisplay}
                queueIndex={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-white text-xl mb-2">
              {isLikedPlaylist
                ? "Songs you like will appear here"
                : "This playlist is empty"}
            </p>
            <p className="text-spotify-lightgray">
              {isLikedPlaylist
                ? "Save songs by tapping the heart icon."
                : "Add some songs to get started."}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}