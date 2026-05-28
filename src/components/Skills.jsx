import useReveal from '../hooks/useReveal'

export default function Skills() {
  const ref = useReveal({ threshold: 0.1 })
  const skillsList = ['HTML', 'CSS', 'JavaScript', 'Python', 'Java', 'C++', 'DSA', 'Git']

  return (
    <section id="skills" ref={ref} className="section-reveal">
      <div className="portfolio-section">
        <span className="section-label">// skills</span>
        <h2 className="section-heading">Currently Learning</h2>
        
        <div className="skills-pills-container">
          {skillsList.map((skill) => (
            <div key={skill} className="skill-pill">
              <span className="skill-pill-bullet">⬡</span>
              <span className="skill-pill-text">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
