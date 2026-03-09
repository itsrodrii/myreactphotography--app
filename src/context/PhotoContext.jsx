import { createContext, useState } from "react"

export const PhotoContext = createContext()

export function PhotoProvider({ children }) {
  const [savedPhotos, setSavedPhotos] = useState([])

  function addPhoto(photo) {
    setSavedPhotos(prev => [...prev, photo])
  }

  return (
    <PhotoContext.Provider value={{ savedPhotos, addPhoto }}>
      {children}
    </PhotoContext.Provider>
  )
}