import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="overlay">
        <div className="container">
          <aside className="coluna-esquerda">
            <img
              src="src/assets/foto.jpg"
              alt="Foto de Fernanda Linhares"
              className="perfil-foto"
            />
            <h1>Fernanda Linhares</h1>

            <nav className="contatos">
              <a href="mailto:devfernandalinhares@gmail.com">
                devfernandalinhares@gmail.com
              </a>
              <div className="links-sociais">
                <a
                  href="https://www.linkedin.com/in/fernanda-linhares-b10ba32b/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/FernandaBarrosLinhares"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </nav>
          </aside>

          <section className="coluna-direita">
            <h2>Tecnologia, Dados e Território</h2>
            <p>
              Este portfólio reúne meus trabalhos em <strong>Tecnologia</strong>,
              com foco em <strong>Geoprocessamento, Front-end, Back-end,
              Ciência de Dados e Inteligência Artificial</strong>, além de um
              recorte da trajetória que me trouxe até aqui.
            </p>

            <h2>Minha trajetória</h2>
            <p>
              Sou capixaba, formada em Turismo, e desde o início da minha
              carreira fui movida por uma pergunta constante:{" "}
              <em>como transformar informação em decisão?</em>
            </p>
            <p>
              Em 2007, deixei Vitória e me mudei para Florianópolis com o
              objetivo de me especializar em Geoprocessamento. Essa escolha foi
              fundamental para a construção da minha base analítica e do meu
              interesse por dados e território.
            </p>

            <h2>Experiência e visão sistêmica</h2>
            <p>
              Ao longo de mais de duas décadas, atuei em diferentes segmentos
              do trade turístico, como agências de viagens, turismo
              corporativo, recepção, reservas e eventos. Essa vivência me
              proporcionou visão sistêmica, organização de processos e foco no
              usuário.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;


