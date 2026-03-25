import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Admin() {
  const [url, setUrl] = useState('')
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')

  const submit = async () => {
    await supabase.from('videos').insert([
      {
        embed_url: url,
        platform: url.includes('instagram') ? 'instagram' : 'tiktok',
        product_name: name,
        price
      }
    ])

    alert('Added')
  }

  return (
    <div className="p-6">
      <input placeholder="Video URL" onChange={e => setUrl(e.target.value)} />
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Price" onChange={e => setPrice(e.target.value)} />
      <button onClick={submit}>Publish</button>
    </div>
  )
}