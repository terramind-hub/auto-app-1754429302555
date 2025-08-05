'use client'

import { Album } from '@/types/music'
import { PlayIcon } from '@heroicons/react/24/solid'
import { useMusicContext } from '@/contexts/MusicContext'
import Image from 'next/image'

interface AlbumCardProps {
  album: Album
}

export function AlbumCard({ album }: AlbumCardProps) {
  const { state, dispatch } = useMusicContext()
  
  const albumSongs = album.songIds
    .map(id => state.songs.find(song => song.id === id))
    .filter(Boolean) as any[]
  
  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (albumSongs.length > 0) {
      dispatch({
        type: 'PLAY_SONG',
        payload: {
          song: albumSongs[0],
          queue: albumSongs,
          index: 0
        }
      })
    }
  }
  
  return (
    <div className="bg-spotify-dark p-4 rounded-lg hover:bg-opacity-80 transition-all duration-300 group cursor-pointer">
      <div className="relative mb-4">
        <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
          <Image
            src={album.imageUrl}
            alt={album.name}
            width={200}
            height={200}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Play Button */}
        <button
          onClick={handlePlay}
          className="absolute bottom-2 right-2 bg-spotify-green text-black rounded-full p-3 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 shadow-lg"
        >
          <PlayIcon className="w-5 h-5" />
        </button>
      </div>
      
      <div>
        <h3 className="text-white font-medium mb-1 truncate">
          {album.name}
        </h3>
        <p className="text-spotify-lightgray text-sm truncate">
          {new Date(album.releaseDate).getFullYear()} • {album.artist}
        </p>
      </div>
    </div>
  )
}