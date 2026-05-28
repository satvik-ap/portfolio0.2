import useReveal from '../hooks/useReveal'

export default function Projects() {
  const ref = useReveal({ threshold: 0.08 })

  return (
    <section id="projects" ref={ref} className="section-reveal">
      <div className="portfolio-section">
        <span className="section-label">// projects</span>
        <h2 className="section-heading">Things I've Built</h2>
        
        <div className="projects-single-container">
          <article className="single-project-card">
            <div className="project-card-header-bar" />
            <div className="project-card-content">
              <h3 className="single-project-title">Digital Business Card Generator</h3>
              <p className="single-project-desc">
                An interactive web application that enables users to design, customize, and generate professional digital business cards. It features real-time preview, multiple modern themes, custom branding options, and seamless contact details integration for quick sharing.
              </p>
              
              <div className="single-project-actions">
                <a 
                  href="https://github.com/satvik-ap/digital-business-card-generator" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="subtle-github-btn"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="github-icon" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                  View on GitHub
                </a>
                
                <a 
                  href="https://digital-business-card-generator-zeta.vercel.app/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="subtle-live-btn"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="live-icon" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                  Live Demo
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
