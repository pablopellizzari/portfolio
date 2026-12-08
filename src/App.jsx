import Projects from './components/Projects.jsx'
import { github } from './data/projects.js'

const name = 'Pablo Pellizzari Bisollo'
const email = 'pablopellizzaribisollo@gmail.com'
const linkedin = 'https://www.linkedin.com/in/pablo-pellizzari-bisollo-847111232/'

const skills = [
  ['Front-end', 'HTML, CSS, JavaScript, React e Vite'],
  ['Back-end', 'Node.js, Python e Prisma'],
  ['Banco de dados', 'PostgreSQL, SQLite, SQL Server e MongoDB'],
]

export default function App() {
  return (
    <div className="site" id="top">
      <div className="site-background" aria-hidden="true" />
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <div className="shell">
        <header className="header">
          <a className="brand" href="#top">{name}</a>
          <nav aria-label="Navegação principal">
            <a href="#about">Sobre</a>
            <a href="#studies">Tecnologias</a>
            <a href="#projects">Projetos</a>
            <a href="#contact">Contato</a>
          </nav>
        </header>

        <main id="conteudo" tabIndex={-1}>
          <section className="hero" aria-labelledby="hero-title">
            <p className="eyebrow">Desenvolvimento de software · QA</p>
            <h1 id="hero-title">Pablo Pellizzari <em>Bisollo</em></h1>
            <p className="hero-description">Desenvolvo aplicações e trabalho com qualidade de software. Aqui compartilho meus projetos, estudos e traduções.</p>
            <div className="hero-actions">
              <a className="button button--primary" href="#projects">Explorar projetos <span aria-hidden="true">↓</span></a>
              <a className="button button--secondary" href={github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </section>

          <div className="section profile-grid">
            <section id="about" aria-labelledby="about-title">
              <h2 id="about-title">Sobre mim</h2>
              <p>Sou estudante de Análise e Desenvolvimento de Sistemas e trabalho com testes de software. Gosto de entender como os sistemas funcionam, investigar problemas e aplicar o que aprendo em projetos próprios.</p>
              <p>Tenho interesse em pesquisa em ciência da computação, além de estudar inglês e japonês.</p>
            </section>

            <section id="studies" aria-labelledby="studies-title">
              <h2 id="studies-title">Tecnologias</h2>
              <dl className="skills">
                {skills.map(([label, items]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{items}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <Projects />

          <section className="section contact" id="contact" aria-labelledby="contact-title">
            <div>
              <h2 id="contact-title">Vamos conversar?</h2>
              <p>Concórdia, Santa Catarina</p>
            </div>
            <ul className="contact-links">
              <li><a className="text-link" href={`mailto:${email}`}>{email}</a></li>
              <li><a className="text-link" href="tel:+5549984270650">(49) 98427-0650</a></li>
              <li><a className="text-link" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
            </ul>
          </section>
        </main>

        <footer className="footer">
          <a href="#top">Voltar ao topo ↑</a>
          <a href="https://unsplash.com/photos/17hchodU6sA" target="_blank" rel="noopener noreferrer">Imagem lateral · FECYT, IAC</a>
        </footer>
      </div>
    </div>
  )
}
