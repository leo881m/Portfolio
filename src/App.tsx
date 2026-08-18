// App.tsx

import "./App.css";
import projetoVideo from "./assets/projeto.mp4";

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="logo">LM.</div>

        <nav className="nav">
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-top">
            <span>SOFTWARE DEVELOPER</span>
            <span>CURITIBA — BR</span>
          </div>

          <h1>
            LEONARDO
            <br />
            MENDES
          </h1>

          <div className="hero-bottom">
            <p>
              Desenvolvendo soluções digitais entre
              <br />
              código, experiência e tecnologia.
            </p>

            <a href="#projetos" className="button">
              VER PROJETOS ↓
            </a>
          </div>
        </section>

        {/* TECNOLOGIAS */}
        <section className="technologies">
          <span>TypeScript</span>
          <span>React</span>
          <span>Python</span>
          <span>FastAPI</span>
          <span>PostgreSQL</span>
        </section>

        {/* PROJETOS */}
        <section className="projects" id="projetos">
          <div className="section-title">
            <span>01</span>
            <span>PROJETOS SELECIONADOS</span>
          </div>

          <article className="project">
            <div className="project-info">
              <span>FEATURED PROJECT</span>

              <h2>
                CATÁLOGO
                <br />
                DIGITAL
              </h2>

              <p>
                Plataforma desenvolvida para facilitar a consulta de produtos,
                orçamento e experiência de compra.
              </p>

              <div className="project-tech">
                React · TypeScript · UX
              </div>

              <a
                href="https://catalogo.atacadaodasola.com.br"
                target="_blank"
                rel="noreferrer"
              >
                VER PROJETO ↗
              </a>
            </div>

            <div className="project-browser">
              <div className="browser-bar">
                <div className="browser-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <span className="browser-url">
                  catalogo.atacadaodasola.com.br
                </span>
              </div>

              <video
                src={projetoVideo}
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </article>
        </section>

        {/* SOBRE */}
        <section className="about" id="sobre">
  <span className="section-number">02 / SOBRE</span>

  <h2>
    CÓDIGO É
    <br />
    FERRAMENTA.
    <br />
    SOLUÇÃO É
    <br />
    O OBJETIVO.
  </h2>

  <p>
    Gosto de entender como as coisas funcionam, explorar possibilidades
    e encontrar maneiras melhores de resolver problemas. A tecnologia é
    o espaço onde transformo essa curiosidade em prática — experimentando,
    construindo e aprendendo ao longo do caminho.
  </p>
</section>
      </main>

      {/* FOOTER */}
      <footer>
        <span>Leonardo Mendes © 2026</span>

        <div>
          <a
            href="#"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="#"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;