'use client'

import { useMusicContext } from '@/contexts/MusicContext'
import { useRef } from 'react'

export function VolumeSlider() {
  const { state, dispatch } = useMusicContext()
  const sliderRef = useRef<HTMLDivElement>(null)
  
  const volume = state.isMuted ? 0 : state.volume * 100
  
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return
    
    const rect = sliderRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const width = rect.width
    const newVolume = Math.max(0, Math.min(1, clickX / width))
    
    dispatch({ type: 'SET_VOLUME', payload: newVolume })
  }
  
  return (
    <div
      ref={sliderRef}
      className="volume-slider group"
      onClick={handleClick}
    >
      <div
        className="volume-fill group-hover:bg-spotify-green"
        style={{ width: `${volume}%` }}
      >
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  )
}