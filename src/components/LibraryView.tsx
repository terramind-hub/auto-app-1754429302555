'use client'

import { useMusicContext } from '@/contexts/MusicContext'
import { PlaylistCard } from './PlaylistCard'
import { AlbumCard } from './AlbumCard'
import { useState } from 'react'
import { CreatePlaylistModal } from './CreatePlaylistModal'

export function LibraryView() {
  const { state } = useMusicContext()
  const [filter, setFilter] = useState<'all' | 'playlists' | 'albums'>('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  
  const userPlaylists = state.playlists.filter(p => p.owner === 'You')
  
  const filteredContent = () => {
    switch (filter) {
      case 'playlists':
        return { playlists: userPlaylists, albums: [] }
      case 'albums':
        return { playlists: [], albums: state.albums }
      default:
        return { playlists: userPlaylists, albums: state.albums }
    }
  }
  
  const { playlists, albums } = filteredContent()
  
  return (
    <>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">Your Library</h1>
          
          {/* Filter Buttons */}
          <div className="flex space-x-2 mb-6">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-white text-black'
                  : 'bg-spotify-dark text-white hover:bg-spotify-gray'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('playlists')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === 'playlists'
                  ? 'bg-white text-black'
                  : 'bg-spotify-dark text-white hover:bg-spotify-gray'
              }`}
            >
              Playlists
            </button>
            <button
              onClick={() => setFilter('albums')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === 'albums'
                  ? 'bg-white text-black'
                  : 'bg-spotify-dark text-white hover:bg-spotify-gray'
              }`}
            >
              Albums
            </button>
          </div>
          
          {/* Create Playlist Button */}
          {(filter === 'all' || filter === 'playlists') && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-spotify-green text-black px-6 py-2 rounded-full font-medium hover:bg-green-400 transition-colors"
            >
              Create Playlist
            </button>
          )}
        </div>
        
        {/* Content Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
          {albums.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
        
        {/* Empty State */}
        {playlists.length === 0 && albums.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white text-xl mb-2">
              {filter === 'playlists'
                ? "You haven't created any playlists yet"
                : filter === 'albums'
                ? "No albums in your library"
                : "Your library is empty"}
            </p>
            <p className="text-spotify-lightgray">
              {filter === 'playlists'
                ? "Create your first playlist to get started"
                : "Start exploring music to build your library"}
            </p>
          </div>
        )}
      </div>
      
      {showCreateModal && (
        <CreatePlaylistModal onClose={() => setShowCreateModal(false)} />
      )}
    </>
  )
}