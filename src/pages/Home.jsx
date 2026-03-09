import { useEffect, useState } from "react"
import { getPhotos } from "../services/unsplash"
import PhotoCard from "../components/PhotoCard"

function Home() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadPhotos() {
      const data = await getPhotos()
      setPhotos(data)
      setLoading(false)
    }
    loadPhotos()
  }, [])

  if (loading) return <h2>Loading...</h2>

  return (
    <div className="photo-grid">
      {photos.map(photo => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </div>
  )
}

export default Home