import { featuredProjects, github, repositories } from '../data/projects.js'

function ProjectCard({ project }) {
  const { title, category, description, tags, repository, demo, theme } = project

  return (
    <article className={`project-card project-card--${theme}`}>
      <p className="eyebrow">{category}</p>
      <h3>{title}</h3>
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
