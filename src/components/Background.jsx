import { useEffect, useRef } from 'react'

export default function Background() {
  const canvasRef = useRef(null)
  const scrollRef = useRef(0)
  const mouseRef = useRef({ x: -1000, y: -1000 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    const dots = []
    const dotCount = 90 // between 80-100

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Handle scroll
    const handleScroll = () => {
      scrollRef.current = window.scrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Handle mouse move and leave
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 }
    }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    // Initialize dots
    for (let i = 0; i < dotCount; i++) {
      const radius = Math.random() * 1 + 1 // radius 1-2px
      // Map radius [1, 2] to speed [0.02, 0.08]
      // Larger dots move faster, smaller ones move slower
      const speed = 0.02 + ((radius - 1) / 1.0) * 0.06

      dots.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.4, // random slow velocity
        vy: (Math.random() - 0.5) * 0.4,
        radius: radius,
        opacity: Math.random() * 0.3 + 0.2, // opacity 0.2-0.5
        speed: speed,
      })
    }

    // Animation loop
    const animate = () => {
      const width = canvas.width
      const height = canvas.height

      ctx.clearRect(0, 0, width, height)
      
      const scrollY = scrollRef.current
      const mouse = mouseRef.current

      dots.forEach((dot) => {
        // Increment positions by velocity
        dot.x += dot.vx
        dot.y += dot.vy

        // Wrap around boundaries
        if (dot.x < 0) dot.x = width
        if (dot.x > width) dot.x = 0
        if (dot.y < 0) dot.y = height
        if (dot.y > height) dot.y = 0

        // Calculate parallax-adjusted Y position using dot.speed
        const drawY = dot.y - scrollY * dot.speed
        
        // Wrap vertically to keep them on screen during scroll
        let finalY = drawY % height
        if (finalY < 0) finalY += height

        // Mouse repel interaction: dots within 100px shift slightly away
        const dx = dot.x - mouse.x
        const dy = finalY - mouse.y
        const distance = Math.hypot(dx, dy)

        if (distance < 100 && distance > 0) {
          const force = (100 - distance) / 100 // 1 at cursor, 0 at 100px boundary
          const repelAngle = Math.atan2(dy, dx)
          
          // Subtle, smooth repel displacement that modifies base position
          dot.x += Math.cos(repelAngle) * force * 1.2
          dot.y += Math.sin(repelAngle) * force * 1.2
        }

        ctx.beginPath()
        ctx.arc(dot.x, finalY, dot.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${dot.opacity})`
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    // Clean up all event listeners and cancel animation frame
    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  )
}
