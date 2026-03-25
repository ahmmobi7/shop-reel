import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import VideoCard from '../components/VideoCard'

export default function Home() {
  const [videos, setVideos] = useState([])

  useEffect(() => {
    load()
  }, [])

  const load = async () => {
    const { data } = await supabase.from('videos').select('*')
    setVideos(data || [])
  }

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory">
      {videos.map(v => <VideoCard key={v.id} video={v} />)}
    </div>
  )
}