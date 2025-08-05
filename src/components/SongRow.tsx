'use client'

import { useMusicContext } from '@/contexts/MusicContext'
import { PlayIcon, PauseIcon, HeartIcon } from '@heroicons/react/24/solid'
import { HeartIcon as HeartIconOutline } from '@heroicons/react/24/outline'
import { formatTime } from '@/utils/formatTime'
import { Song } from '@/types/music'
import Image from 'next/image'

interface SongRowProps {
  song: Song
  index: number
  showAlbum?: boolean
  showDateAdded?: boolean
  queue?: Song[]
  queueIndex?: number
}

export function SongRow({ 
  song, 
  index, 
  showAlbum = false, 
  showDateAdded = false,
  queue,
  queueIndex = 0
}: SongRowProps) {
  const { state, dispatch } = useMusicContext()
  
  const isCurrentSong = state.currentSong?.id === song.id
  const isLiked = state.likedSongs.includes(song.id)
  
  const handlePlay = () => {
    if (isCurrentSong && state.isPlaying) {
      dispatch({ type: 'TOGGLE_PLAY' })
    } else {
      dispatch({
        type: 'PLAY_SONG',
        payload: {
          song,
          queue: queue || [song],
          index: queueIndex
        }
      })
    }
  }
  
  const handleToggleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isLiked) {
      dispatch({ type: 'UNLIKE_SONG', payload: song.id })
    } else {
      dispatch({ type: 'LIKE_SONG', payload: song.id })
    }
  }
  
  return (
    <div className="song-row group" onClick={handlePlay}>
      {/* Index/Play Button */}
      <div className="col-span-1 flex items-center">
        <div className="relative">
          <span className={`text-sm ${isCurrentSong ? 'text-spotify-green' : 'text-spotify-lightgray'} group-hover:hidden`}>
            {isCurrentSong && state.isPlaying ? '♪' : index}
          </span>
          <button className="play-button hidden group-hover:block">
            {isCurrentSong && state.isPlaying ? (
              <PauseIcon className="w-4 h-4 text-white" />
            ) : (
              <PlayIcon className="w-4 h-4 text-white" />
            )}
          </button>
        </div>
      </div>
      
      {/* Song Info */}
      <div className="col-span-5 flex items-center space-x-3">
        <div className="w-10 h-10 rounded overflow-hidden">
          <Image
            src={song.imageUrl}
            alt={song.title}
            width={40}
            height={40}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className={`font-medium truncate ${isCurrentSong ? 'text-spotify-green' : 'text-white'}`}>
            {song.title}
          </p>
          <p className="text-sm text-spotify-lightgray truncate">
            {song.artist}
          </p>
        </div>
      </div>
      
      {/* Album */}
      {showAlbum && (
        <div className="col-span-3 flex items-center">
          <p className="text-sm text-spotify-lightgray truncate">
            {song.album}
          </p>
        </div>
      )}
      
      {/* Date Added */}
      {showDateAdded && (
        <div className="col-span-2 flex items-center">
          <p className="text-sm text-spotify-lightgray">
            {new Date(song.releaseDate).toLocaleDateString()}
          </p>
        </div>
      )}
      
      {/* Like Button & Duration */}
      <div className={`${showAlbum && showDateAdded ? 'col-span-1' : showAlbum ? 'col-span-4' : 'col-span-6'} flex items-center justify-end space-x-4`}>
        <button
          onClick={handleToggleLike}
          className={`opacity-0 group-hover:opacity-100 transition-opacity ${
            isLiked ? 'text-spotify-green opacity-100' : 'text-spotify-lightgray hover:text-white'
          }`}
        >
          {isLiked ? (
            <HeartIcon className="w-4 h-4" />
          ) : (
            <HeartIconOutline className="w-4 h-4" />
          )}
        </button>
        <span className="text-sm text-spotify-lightgray">
          {formatTime(song.duration)}
        </span>
      </div>
    </div>
  )
}