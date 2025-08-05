'use client'

import { useMusicContext } from '@/contexts/MusicContext'
import { PlaylistCard } from './PlaylistCard'
import { SongRow } from './SongRow'
import { AlbumCard } from './AlbumCard'

export function HomeView() {
  const { state } = useMusicContext()
  
  const featuredPlaylists = state.playlists.filter(p => p.isPublic).slice(0, 6)
  const recentlyPlayed = state.recentlyPlayed.slice(0, 6)
  const newReleases = state.albums.slice(0, 6)
  
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Good evening</h1>
      </div>
      
      {/* Recently Played */}
      {recentlyPlayed.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Recently played</h2>
          <div className="space-y-2">
            {recentlyPlayed.map((song, index) => (
              <SongRow
                key={`${song.id}-${index}`}
                song={song}
                index={index + 1}
                showAlbum
                showDateAdded={false}
              />
            ))}
          </div>
        </section>
      )}
      
      {/* Featured Playlists */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Made for you</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featuredPlaylists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>
      
      {/* New Releases */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">New releases</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {newReleases.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
      </section>
    </div>
  )
}