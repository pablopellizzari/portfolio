import { featuredProjects, github, repositories } from '../data/projects.js'

function ProjectGallery({ screenshots }) {
  const [cover, ...otherScreenshots] = screenshots

  return (
    <div className="project-gallery">
      <figure>
        <a href={cover.src} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar ${cover.caption}`}>
          <img className="project-cover" src={cover.src} alt={cover.alt} loading="lazy" decoding="async" />
        </a>
        <figcaption>{cover.caption}</figcaption>
      </figure>
      {otherScreenshots.length > 0 && (
        <details>
          <summary>Mais capturas</summary>
          <ul className="project-thumbnails">
            {otherScreenshots.map(({ src, alt, caption }) => (
              <li key={src}>
                <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar ${caption}`}>
                  <img src={src} alt={alt} loading="lazy" decoding="async" />
                  <span>{caption}</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  )
}

function ProjectCard({ project }) {
  const { title, category, description, tags, repository, demo, theme, screenshots } = project

  return (
    <article className={`project-card project-card--${theme}`}>
      <p className="eyebrow">{category}</p>
      <h3>{title}</h3>
      {screenshots && <ProjectGallery screenshots={screenshots} />}
      {description && <p className="project-description">{description}</p>}
      {tags && (
        <ul className="tags" aria-label="Tecnologias e temas">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      )}
      {(repository || demo) && (
        <div className="project-links">
          {repository && <a href={`${github}/${repository}`} target="_blank" rel="noopener noreferrer">Código no GitHub <span aria-hidden="true">↗</span></a>}
          {demo && <a href={demo} target="_blank" rel="noopener noreferrer">Ver projeto <span aria-hidden="true">↗</span></a>}
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Projetos</h2>
        <a className="text-link" href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">Todos no GitHub <span aria-hidden="true">↗</span></a>
      </div>
      <div className="feature-grid">
        {featuredProjects.filter(({ theme }) => theme !== 'translation').map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
      <h3 className="repository-heading">Outros repositórios</h3>
      <ul className="repository-grid">
        {repositories.map(({ title, repository, demo }) => (
          <li key={repository}>
            <a href={`${github}/${repository}`} target="_blank" rel="noopener noreferrer">{title} <span aria-hidden="true">↗</span></a>
            {demo && <a className="demo-link" href={demo} target="_blank" rel="noopener noreferrer" aria-label={`Abrir demonstração de ${title}`}>Demo ↗</a>}
          </li>
        ))}
      </ul>
      <div className="translation-project">
        {featuredProjects.filter(({ theme }) => theme === 'translation').map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  )
}
