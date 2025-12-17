import { useEffect, useState } from "react"
import { BsArrowLeftCircleFill, BsArrowRightCircleFill} from "react-icons/bs"
import "./App.css"

export default function App({url, page, limit}) {
  const [images, setImages] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [errorMsg, setErrorMsg] = useState(null)
  const [loading, setLoading] = useState(false)

  async function fetchImages(getUrl) {
    try {
      setLoading(true)

      const resp = await fetch(`${getUrl}?page=${page}&limit=${limit}`)
      const data = await resp.json()

      if (data) {
        setImages(data)
        setLoading(false)
      }
    } catch(e) {
      setErrorMsg(e.message)
      setLoading(false)
    }
  }

  function handleNext() {
    setCurrentIndex((prev) => prev === images.length - 1 ? 0 : prev +1)
  }

  function handlePrev() {
    setCurrentIndex((prev) => prev === 0 ? images.length - 1 : prev - 1)
  }

  useEffect(() => {
    if(url !== "") fetchImages(url)
  }, [url])

  if (loading) {
    return <div>Loading Data ! Please Wait !</div>
  }

  if (errorMsg !== null) {
    return <div>Error Occured ! {errorMsg}</div>
  }

  return (
    <div className="container">
      <BsArrowLeftCircleFill
      onClick={handlePrev}
      className="arrow arrow-left" />
      {images && images.length ?
      images.map((imageItem, index) => (
        <img src={imageItem.download_url} alt={imageItem.download_url}
        key={imageItem.id}
        className={
          currentIndex === index ? "current-image" : "current-image hide-current-image"
        } />
      ))
    : null}
    <BsArrowRightCircleFill
      onClick={handleNext}
      className="arrow arrow-right" />
    <span className="circle-indicators">
      {images && images.length ? 
      images.map((_, index) => (
        <button
        key={index} className={currentIndex === index ? "current-indicator" : "current-indicator inactive-indicator"} onClick={() => setCurrentIndex(index)}></button>
      ))
    : null}
    </span>
    </div>
  )
}