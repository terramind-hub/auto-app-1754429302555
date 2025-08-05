'use client'

import { useState } from 'react'
import { useMusicContext } from '@/contexts/MusicContext'
import { XMarkIcon } from '@heroicons/react/24/outline'

interface CreatePlaylistModalProps {
  onClose: () => void
}

export function CreatePlaylistModal({ onClose }: CreatePlaylistModalProps) {
  const { dispatch } = useMusicContext()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [isPublic, setIsPublic] = useState(false)
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name.trim()) return
    
    const newPlaylist = {
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim(),
      imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      songIds: [],
      createdAt: new Date().toISOString(),
      isPublic,
      owner: 'You'
    }
    
    dispatch({ type: 'CREATE_PLAYLIST', payload: newPlaylist })
    onClose()
  }
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-spotify-dark rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Create playlist</h2>
          <button
            onClick={onClose}
            className="text-spotify-lightgray hover:text-white transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My Playlist #1"
              className="w-full px-3 py-2 bg-spotify-gray text-white rounded border border-spotify-lightgray focus:border-spotify-green focus:outline-none"
              autoFocus
            />
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-white mb-2">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add an optional description"
              rows={3}
              className="w-full px-3 py-2 bg-spotify-gray text-white rounded border border-spotify-lightgray focus:border-spotify-green focus:outline-none resize-none"
            />
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="isPublic"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="w-4 h-4 text-spotify-green bg-spotify-gray border-spotify-lightgray rounded focus:ring-spotify-green"
            />
            <label htmlFor="isPublic" className="ml-2 text-sm text-white">
              Make public
            </label>
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-spotify-lightgray border border-spotify-lightgray rounded-full hover:border-white hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="flex-1 px-4 py-2 bg-spotify-green text-black rounded-full font-medium hover:bg-green-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}