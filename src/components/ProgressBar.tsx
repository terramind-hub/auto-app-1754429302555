'use client'

import { useMusicContext } from '@/contexts/MusicContext'
import { useRef } from 'react'

export function ProgressBar() {
  const { state, audioRef } = useMusicContext()
  const progressRef = useRef<HTMLDivElement>(null)
  
  const progress = state.duration > 0 ? (state.currentTime / state.duration) * 100 : 0
  
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || !audioRef.current || state.duration === 0) return
    
    const rect = progressRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const width = rect.width
    const newTime = (clickX / width) * state.duration
    
    audioRef.current.currentTime = newTime
  }
  
  return (
    <div
      ref={progressRef}
      className="progress-bar group"
      onClick={handleClick}
    >
      <div
        className="progress-fill group-hover:bg-spotify-green"
        style={{ width: `${progress}%` }}
      >
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  )
}