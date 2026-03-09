const BASE_URL = "https://api.unsplash.com"
const ACCESS_KEY = "n4QJO5gaiwhqKnTDtiKMrn8o_NOTFweNuVW6B4AqpUM"

export async function getPhotos() {
  const res = await fetch(`${BASE_URL}/photos?client_id=${ACCESS_KEY}`)
  if (!res.ok) throw new Error("Failed to fetch photos")
  return res.json()
}

export async function searchPhotos(query) {
  const res = await fetch(`${BASE_URL}/search/photos?query=${query}&client_id=${ACCESS_KEY}`)
  const data = await res.json()
  return data.results
}