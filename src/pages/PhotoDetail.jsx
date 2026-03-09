import { useParams } from "react-router-dom"

function PhotoDetail() {
  const { id } = useParams()
  return (
    <div>
      <h1>Photo Detail</h1>
      <p>Photo ID: {id}</p>
    </div>
  )
}

export default PhotoDetail