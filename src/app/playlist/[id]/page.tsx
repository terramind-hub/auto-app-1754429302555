'use client'

import { PlaylistView } from '@/components/PlaylistView'
import { useParams } from 'next/navigation'

export default function Playlist() {
  const params = useParams()
  const playlistId = params.id as string
  
  return <PlaylistView playlistId={playlistId} />
}