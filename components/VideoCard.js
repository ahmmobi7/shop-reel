import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function VideoCard({ video }) {
  const [likes, setLikes] = useState(video.likes || 0)

  const handleLike = async () => {
    setLikes(likes + 1)
    await supabase.from('videos').update({ likes: likes + 1 }).eq('id', video.id)
  }

  const whatsappLink = `https://wa.me/96550900125?text=${encodeURIComponent(
    `I want to order ${video.product_name} for ₹${video.price}`
  )}`

  return (
    <div className="h-screen snap-start relative bg-black text-white flex items-center justify-center">
      <div>
        <p>{video.product_name}</p>
        <p>₹{video.price}</p>
        <button onClick={handleLike}>❤️ {likes}</button>
        <a href={whatsappLink} target="_blank">
          <button className="bg-green-500 w-full py-2 mt-2 rounded">
            Order on WhatsApp
          </button>
        </a>
      </div>
    </div>
  )
}