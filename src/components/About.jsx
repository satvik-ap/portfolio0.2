import useReveal from '../hooks/useReveal'

export default function About() {
  const ref = useReveal({ threshold: 0.12 })

  return (
    <section id="about" ref={ref} className="section-reveal">
      <div className="portfolio-section">
        <span className="section-label">// about me</span>
        <h2 className="section-heading">About Me</h2>
        
        <div className="about-inner-two-col">
          {/* Left Column: Photo Placeholder */}
          <div className="about-left">
            <div className="photo-placeholder">
              <img src="/avatar.jpg" alt="Satvik AP" className="about-photo" />
            </div>
          </div>
          
          {/* Right Column: Bio */}
          <div className="about-right">
            <p className="about-bio-text">
              I'm <strong>Satvik AP</strong>, a 1st year B.Tech CSE student passionate about building things on the web. I love photography and capturing moments as much as I love writing code.
            </p>
            
            <div className="learning-container">
              <h3 className="learning-heading">Currently Learning</h3>
              <ul className="learning-list">
                <li>HTML/CSS</li>
                <li>JavaScript</li>
                <li>Python</li>
                <li>Java</li>
                <li>C++</li>
                <li>DSA</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
