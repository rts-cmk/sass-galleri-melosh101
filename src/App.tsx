import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.scss'
import axios from 'axios'
import type { CuratedPhotoResponse, Photo } from './types'

function App() {
  const [count, setCount] = useState(0)
  const [images, setImages] = useState<Photo[]>([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    const fetchImages = async () => {
      const response = await axios.get(`https://api.pexels.com/v1/curated`, {
        headers: {
          Authorization: import.meta.env.VITE_PEXELS_API_KEY
        },
        params: {
          per_page: 20,
          page
        }
      })
      const data = response.data as CuratedPhotoResponse
      setImages(images.concat(data.photos))
    }
    fetchImages()
  }, [page])



  return (
    <>
      <main>
        <h1>Explore</h1>
        <div className="image-grid">
          {images.map((image) => (
            <div key={image.id} className="image-card">
              <img src={image.src.medium} alt={image.photographer} />
              <p>Photo by {image.photographer}</p>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}

export default App
