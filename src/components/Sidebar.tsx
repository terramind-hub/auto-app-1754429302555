'use client'

import { HomeIcon, MagnifyingGlassIcon, BuildingLibraryIcon, PlusIcon, HeartIcon } from '@heroicons/react/24/outline'
import { HomeIcon as HomeIconSolid, MagnifyingGlassIcon as MagnifyingGlassIconSolid, BuildingLibraryIcon as BuildingLibraryIconSolid } from '@heroicons/react/24/solid'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMusicContext } from '@/contexts/MusicContext'
import { useState } from 'react'
import { CreatePlaylistModal } from './CreatePlaylistModal'

export function Sidebar() {
  const pathname = usePathname()
  const { state } = useMusicContext()
  const [showCreateModal, setShowCreateModal] = useState(false)
  
  const navigation = [
    {
      name: 'Home',
      href: '/',
      icon: HomeIcon,
      iconSolid: HomeIconSolid,
      current: pathname === '/'
    },
    {
      name: 'Search',
      href: '/search',
      icon: MagnifyingGlassIcon,
      iconSolid: MagnifyingGlassIconSolid,
      current: pathname === '/search'
    },
    {
      name: 'Your Library',
      href: '/library',
      icon: BuildingLibraryIcon,
      iconSolid: BuildingLibraryIconSolid,
      current: pathname === '/library'
    }
  ]
  
  return (
    <>
      <div className="w-64 bg-spotify-black p-6 flex flex-col">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Spotify</h1>
        </div>
        
        {/* Main Navigation */}
        <nav className="space-y-2 mb-8">
          {navigation.map((item) => {
            const Icon = item.current ? item.iconSolid : item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`sidebar-item ${item.current ? 'active' : ''}`}
              >
                <Icon className="h-6 w-6" />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>
        
        {/* Playlist Actions */}
        <div className="space-y-2 mb-6">
          <button
            onClick={() => setShowCreateModal(true)}
            className="sidebar-item w-full justify-start"
          >
            <PlusIcon className="h-6 w-6" />
            <span className="font-medium">Create Playlist</span>
          </button>
          
          <Link href="/playlist/liked" className="sidebar-item">
            <HeartIcon className="h-6 w-6 text-spotify-green" />
            <span className="font-medium">Liked Songs</span>
          </Link>
        </div>
        
        {/* Playlists */}
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-2">
            {state.playlists
              .filter(playlist => playlist.id !== 'liked')
              .map((playlist) => (
                <Link
                  key={playlist.id}
                  href={`/playlist/${playlist.id}`}
                  className="block text-spotify-lightgray hover:text-white transition-colors duration-200 p-2 rounded-md hover:bg-spotify-dark truncate"
                >
                  {playlist.name}
                </Link>
              ))
            }
          </div>
        </div>
      </div>
      
      {showCreateModal && (
        <CreatePlaylistModal onClose={() => setShowCreateModal(false)} />
      )}
    </>
  )
}