import { useContext } from "react"
import { PhotoContext } from "../context/PhotoContext"
import PhotoCard from "../components/PhotoCard"

function Collections() {
  const { savedPhotos } = useContext(PhotoContext)

  if (savedPhotos.length === 0) return <h2>No saved photos yet.</h2>

  return (
    <div className="photo-grid">
      {savedPhotos.map(photo => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </div>
  )
}

export default Collections