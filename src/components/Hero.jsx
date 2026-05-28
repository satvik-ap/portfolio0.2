import { useEffect, useState } from 'react'

export default function Hero() {
  const [exitOverlay, setExitOverlay] = useState(false)
  const [showText, setShowText] = useState(false)
  const [wordIdx, setWordIdx] = useState(0)
  const [subText, setSubText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  const words = ["CSE Student", "Photographer", "Developer in progress"]

  // Trigger reveal transition sequences on page load
  useEffect(() => {
    const overlayTimer = setTimeout(() => {
      setExitOverlay(true)
    }, 100)

    const textTimer = setTimeout(() => {
      setShowText(true)
    }, 900)

    return () => {
      clearTimeout(overlayTimer)
      clearTimeout(textTimer)
    }
  }, [])

  // Sequence writing and deleting loop for typewriter carousel
  useEffect(() => {
    if (!showText) return

    let timer
    const currentWord = words[wordIdx]

    const handleTyping = () => {
      if (!isDeleting) {
        setSubText(currentWord.substring(0, subText.length + 1))
        if (subText === currentWord) {
          // Pause when word is completely typed out
          timer = setTimeout(() => setIsDeleting(true), 1500)
          return
        }
      } else {
        setSubText(currentWord.substring(0, subText.length - 1))
        if (subText === '') {
          setIsDeleting(false)
          setWordIdx((prev) => (prev + 1) % words.length)
          return
        }
      }

      const speed = isDeleting ? 40 : 80
      timer = setTimeout(handleTyping, speed)
    }

    timer = setTimeout(handleTyping, subText === currentWord ? 1500 : (isDeleting ? 40 : 80))
    return () => clearTimeout(timer)
  }, [subText, isDeleting, wordIdx, showText])

  const handleScrollDown = () => {
    const nextSteps = document.getElementById('next-steps')
    if (nextSteps) {
      nextSteps.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="hero-section">
      {/* Skewed diagonal curtain reveal overlay */}
      <div className={`hero-overlay ${exitOverlay ? 'exit' : ''}`} />

      {/* Hero Content Panel */}
      <div className="hero-content">
        <p className={`reveal-item sub-title ${showText ? 'active' : ''}`}>
          Hi, I'm
        </p>
        <h1 className={`reveal-item main-title ${showText ? 'active' : ''}`}>
          Satvik AP
        </h1>
        <h2 className={`reveal-item typewriter-container ${showText ? 'active' : ''}`}>
          I am a <span className="typewriter-text">{subText}</span>
          <span className="typewriter-cursor">|</span>
        </h2>
        <a
          href="https://github.com/satvik-ap?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className={`reveal-item cta-button ${showText ? 'active' : ''}`}
          style={{ textDecoration: 'none', display: 'inline-block' }}
        >
          View My Work
        </a>
      </div>
    </div>
  )
}
