import { useContext } from "react"
import { PhotoContext } from "../context/PhotoContext"

function PhotoCard({ photo }) {
  const { addPhoto } = useContext(PhotoContext)

  return (
    <div className="photo-card">
      <img src={photo.urls.small} alt={photo.alt_description} />
      <div className="photo-info">
        <p>{photo.user.name}</p>
        <button onClick={() => addPhoto(photo)}>Save</button>
      </div>
    </div>
  )
}

export default PhotoCard