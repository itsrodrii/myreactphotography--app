import { useState } from "react"
import { searchPhotos } from "../services/unsplash"
import PhotoCard from "../components/PhotoCard"

function Search() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])

  async function handleSubmit(e) {
    e.preventDefault()
    const data = await searchPhotos(query)
    setResults(data)
  }

  return (
    <div>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search photos..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="photo-grid">
        {results.map(photo => (
          <PhotoCard key={photo.id} photo={photo} />
        ))}
      </div>
    </div>
  )
}

export default Search