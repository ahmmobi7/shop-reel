import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function VideoCard({ video }) {
  const [likes, setLikes] = useState(video.likes || 0)

  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process()
    }
    /*if (window.tiktokEmbed) {
      window.tiktokEmbed.load()
    }*/
  }, [video])

  const handleLike = async () => {
    setLikes(likes + 1)
    await supabase.from('videos').update({ likes: likes + 1 }).eq('id', video.id)
  }

  const whatsappLink = `https://wa.me/96550900125?text=${encodeURIComponent(
    `I want to order ${video.product_name} for KWD${video.price}`
  )}`

  return (
    <div className="h-screen snap-start relative bg-black text-white flex items-center justify-center">
      
      {video.platform === 'instagram' && (
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={video.embed_url}
          data-instgrm-version="14"
        ></blockquote>
      )}

      /*{video.platform === 'tiktok' && (
        <blockquote className="tiktok-embed" cite={video.embed_url}>
          <a href={video.embed_url}></a>
        </blockquote>
      )}*/

      <div className="absolute right-4 bottom-24 text-white">
        <button onClick={handleLike}>❤️ {likes}</button>
      </div>

      <div className="absolute bottom-0 w-full p-4 text-white">
        <p>{video.product_name}</p>
        <p>₹{video.price}</p>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <button className="bg-green-500 w-full py-2 rounded">
            Order on WhatsApp
          </button>
        </a>
      </div>
    </div>
  )
}