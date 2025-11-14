import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './styles/App.scss'
import axios from 'axios'
import type { CuratedPhotoResponse, Photo } from './types'

function App() {
  const [count, setCount] = useState(0)
  const [images, setImages] = useState<Photo[]>([])
  const [page, setPage] = useState(1)
  const [isFetchingImages, setIsFetchingImages] = useState(false)
  const lastItemRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const fetchImages = async () => {
      setIsFetchingImages(true)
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
      setIsFetchingImages(false)
      setImages(images.concat(data.photos))
    }
    fetchImages()
  }, [page])

  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    console.log("running observer effect")
    if (!lastItemRef.current) return;

    // Disconnect any existing observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (isFetchingImages) return;
        if (entries[0].isIntersecting) {
          setPage((prevPage) => prevPage + 1);
        }
      },
      { threshold: 1 }
    );

    observerRef.current.observe(lastItemRef.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [lastItemRef.current, isFetchingImages]);

  return (
    <>
      <main>
        <h1>Explore</h1>
        <div className="gallery">
          {images.map((image, i) => (
            <div className="gallery-item" key={image.id} ref={i == images.length - 1 ? lastItemRef : null}>
              <img src={image.src.medium} alt={image.photographer} />
            </div>
          ))}
        </div>
      </main>
    </>
  )
}

export default App
