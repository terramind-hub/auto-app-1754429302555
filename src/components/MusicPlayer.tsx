'use client'

import { useMusicContext } from '@/contexts/MusicContext'
import { PlayIcon, PauseIcon, ForwardIcon, BackwardIcon, SpeakerWaveIcon, SpeakerXMarkIcon } from '@heroicons/react/24/solid'
import { ArrowPathIcon, ArrowsRightLeftIcon, HeartIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'
import { formatTime } from '@/utils/formatTime'
import { ProgressBar } from './ProgressBar'
import { VolumeSlider } from './VolumeSlider'
import Image from 'next/image'

export function MusicPlayer() {
  const { state, dispatch } = useMusicContext()
  
  if (!state.currentSong) {
    return (
      <div className="h-20 bg-spotify-dark border-t border-spotify-gray flex items-center justify-center">
        <p className="text-spotify-lightgray">No song selected</p>
      </div>
    )
  }
  
  const isLiked = state.likedSongs.includes(state.currentSong.id)
  
  const handleTogglePlay = () => {
    dispatch({ type: 'TOGGLE_PLAY' })
  }
  
  const handleNext = () => {
    dispatch({ type: 'NEXT_SONG' })
  }
  
  const handlePrevious = () => {
    dispatch({ type: 'PREVIOUS_SONG' })
  }
  
  const handleToggleLike = () => {
    if (isLiked) {
      dispatch({ type: 'UNLIKE_SONG', payload: state.currentSong!.id })
    } else {
      dispatch({ type: 'LIKE_SONG', payload: state.currentSong!.id })
    }
  }
  
  const handleToggleShuffle = () => {
    dispatch({ type: 'TOGGLE_SHUFFLE' })
  }
  
  const handleToggleRepeat = () => {
    dispatch({ type: 'TOGGLE_REPEAT' })
  }
  
  const handleToggleMute = () => {
    dispatch({ type: 'TOGGLE_MUTE' })
  }
  
  return (
    <div className="h-20 bg-spotify-dark border-t border-spotify-gray px-4 flex items-center justify-between">
      {/* Current Song Info */}
      <div className="flex items-center space-x-4 w-1/4">
        <div className="relative w-14 h-14 rounded-md overflow-hidden">
          <Image
            src={state.currentSong.imageUrl}
            alt={state.currentSong.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="text-white text-sm font-medium truncate">
            {state.currentSong.title}
          </p>
          <p className="text-spotify-lightgray text-xs truncate">
            {state.currentSong.artist}
          </p>
        </div>
        <button
          onClick={handleToggleLike}
          className={`control-button ${isLiked ? 'text-spotify-green' : ''}`}
        >
          {isLiked ? (
            <HeartIconSolid className="h-4 w-4" />
          ) : (
            <HeartIcon className="h-4 w-4" />
          )}
        </button>
      </div>
      
      {/* Player Controls */}
      <div className="flex flex-col items-center space-y-2 w-1/2">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleToggleShuffle}
            className={`control-button ${state.isShuffled ? 'active' : ''}`}
          >
            <ArrowsRightLeftIcon className="h-4 w-4" />
          </button>
          
          <button onClick={handlePrevious} className="control-button">
            <BackwardIcon className="h-5 w-5" />
          </button>
          
          <button
            onClick={handleTogglePlay}
            className="bg-white text-black rounded-full p-2 hover:scale-105 transition-transform"
          >
            {state.isPlaying ? (
              <PauseIcon className="h-5 w-5" />
            ) : (
              <PlayIcon className="h-5 w-5" />
            )}
          </button>
          
          <button onClick={handleNext} className="control-button">
            <ForwardIcon className="h-5 w-5" />
          </button>
          
          <button
            onClick={handleToggleRepeat}
            className={`control-button ${
              state.repeatMode !== 'off' ? 'active' : ''
            }`}
          >
            <ArrowPathIcon className="h-4 w-4" />
            {state.repeatMode === 'one' && (
              <span className="absolute -top-1 -right-1 text-xs">1</span>
            )}
          </button>
        </div>
        
        <div className="flex items-center space-x-2 w-full">
          <span className="text-xs text-spotify-lightgray w-10 text-right">
            {formatTime(state.currentTime)}
          </span>
          <ProgressBar />
          <span className="text-xs text-spotify-lightgray w-10">
            {formatTime(state.duration)}
          </span>
        </div>
      </div>
      
      {/* Volume Controls */}
      <div className="flex items-center space-x-2 w-1/4 justify-end">
        <button onClick={handleToggleMute} className="control-button">
          {state.isMuted || state.volume === 0 ? (
            <SpeakerXMarkIcon className="h-5 w-5" />
          ) : (
            <SpeakerWaveIcon className="h-5 w-5" />
          )}
        </button>
        <div className="w-24">
          <VolumeSlider />
        </div>
      </div>
    </div>
  )
}