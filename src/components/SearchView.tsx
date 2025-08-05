'use client'

import { useMusicContext } from '@/contexts/MusicContext'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { useState, useEffect } from 'react'
import { SongRow } from './SongRow'
import { PlaylistCard } from './PlaylistCard'
import { AlbumCard } from './AlbumCard'
import { ArtistCard } from './ArtistCard'

export function SearchView() {
  const { state, dispatch } = useMusicContext()
  const [query, setQuery] = useState('')
  
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      dispatch({ type: 'SEARCH', payload: query })
    }, 300)
    
    return () => clearTimeout(timeoutId)
  }, [query, dispatch])
  
  const hasResults = query && (
    state.searchResults.songs.length > 0 ||
    state.searchResults.playlists.length > 0 ||
    state.searchResults.albums.length > 0 ||
    state.searchResults.artists.length > 0
  )
  
  const browseCategories = [
    { name: 'Pop', color: 'bg-pink-500', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
    { name: 'Hip-Hop', color: 'bg-orange-500', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop' },
    { name: 'Rock', color: 'bg-red-500', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop' },
    { name: 'Indie', color: 'bg-blue-500', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
    { name: 'Electronic', color: 'bg-purple-500', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop' },
    { name: 'Jazz', color: 'bg-yellow-500', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop' },
  ]
  
  return (
    <div className="p-8">
      {/* Search Input */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-spotify-lightgray" />
          <input
            type="text"
            placeholder="What do you want to listen to?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white text-black rounded-full placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-spotify-green"
          />
        </div>
      </div>
      
      {!query ? (
        /* Browse Categories */
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Browse all</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {browseCategories.map((category) => (
              <div
                key={category.name}
                className={`${category.color} rounded-lg p-4 h-32 relative overflow-hidden cursor-pointer hover:scale-105 transition-transform`}
              >
                <h3 className="text-white text-xl font-bold">{category.name}</h3>
                <div className="absolute -right-4 -bottom-4 w-20 h-20 transform rotate-12">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : hasResults ? (
        /* Search Results */
        <div className="space-y-8">
          {/* Top Result */}
          {state.searchResults.songs.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Top result</h2>
              <div className="bg-spotify-dark rounded-lg p-6 hover:bg-opacity-80 transition-colors cursor-pointer max-w-md">
                <div className="flex items-center space-x-4">
                  <img
                    src={state.searchResults.songs[0].imageUrl}
                    alt={state.searchResults.songs[0].title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="text-white text-2xl font-bold">
                      {state.searchResults.songs[0].title}
                    </h3>
                    <p className="text-spotify-lightgray">
                      Song • {state.searchResults.songs[0].artist}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}
          
          {/* Songs */}
          {state.searchResults.songs.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Songs</h2>
              <div className="space-y-2">
                {state.searchResults.songs.slice(0, 4).map((song, index) => (
                  <SongRow
                    key={song.id}
                    song={song}
                    index={index + 1}
                    showAlbum
                    showDateAdded={false}
                  />
                ))}
              </div>
            </section>
          )}
          
          {/* Artists */}
          {state.searchResults.artists.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Artists</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {state.searchResults.artists.map((artist) => (
                  <ArtistCard key={artist.id} artist={artist} />
                ))}
              </div>
            </section>
          )}
          
          {/* Albums */}
          {state.searchResults.albums.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Albums</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {state.searchResults.albums.map((album) => (
                  <AlbumCard key={album.id} album={album} />
                ))}
              </div>
            </section>
          )}
          
          {/* Playlists */}
          {state.searchResults.playlists.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Playlists</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {state.searchResults.playlists.map((playlist) => (
                  <PlaylistCard key={playlist.id} playlist={playlist} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        /* No Results */
        <div className="text-center py-12">
          <p className="text-white text-xl">No results found for "{query}"</p>
          <p className="text-spotify-lightgray mt-2">
            Please make sure your words are spelled correctly or use less or different keywords.
          </p>
        </div>
      )}
    </div>
  )
}