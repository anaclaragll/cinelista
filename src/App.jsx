import { useMemo, useState } from 'react';
import { Search, Clapperboard, Film } from 'lucide-react';
import Cabecalho from './components/Cabecalho';
import FilmeCard from './components/FilmeCard';
import Rodape from './components/Rodape';
import './App.css';

const filmes = [
  { id: 1, titulo: 'Interestelar', genero: 'Ficção científica', ano: 2014, classificacao: '10 anos', imagem: '/imagens/interestelar.jpg', cor: 'space', descricao: 'Uma jornada emocionante além das estrelas para salvar a humanidade.' },
  { id: 2, titulo: 'A Viagem de Chihiro', genero: 'Animação', ano: 2001, classificacao: 'Livre', imagem: '/imagens/aviagemdechihiro.jpg', cor: 'spirit', descricao: 'Uma garota descobre um mundo mágico cheio de criaturas extraordinárias.' },
  { id: 3, titulo: 'Oppenheimer', genero: 'Drama', ano: 2023, classificacao: '16 anos', imagem: '/imagens/oppenheimer.jpg', cor: 'atomic', descricao: 'A história do cientista que mudou o curso da história.' },
  { id: 4, titulo: 'Jurassic Park', genero: 'Aventura', ano: 1993, classificacao: '10 anos', imagem: '/imagens/jurassicpark.jpg', cor: 'jungle', descricao: 'Uma visita a um parque extraordinário acaba saindo do controle.' },
  { id: 5, titulo: 'Batman: O Cavaleiro das Trevas', genero: 'Ação', ano: 2008, classificacao: '12 anos', imagem: '/imagens/batman.jpg', cor: 'night', descricao: 'Gotham enfrenta um novo desafio que testa seus limites.' },
  { id: 6, titulo: 'La La Land', genero: 'Romance', ano: 2016, classificacao: 'Livre', imagem: '/imagens/lalaland.jpg', cor: 'dream', descricao: 'Dois artistas perseguem seus sonhos em Los Angeles.' }
];

function App() {
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('Todos');

  const categorias = ['Todos', ...new Set(filmes.map((filme) => filme.genero))];
  const filmesFiltrados = useMemo(() => filmes.filter((filme) => {
    const combinaBusca = filme.titulo.toLowerCase().includes(busca.toLowerCase());
    const combinaCategoria = categoria === 'Todos' || filme.genero === categoria;
    return combinaBusca && combinaCategoria;
  }), [busca, categoria]);

  return (
    <div className="app-shell">
      <Cabecalho />
      <main className="container">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><Clapperboard size={15} /> SUA PRÓXIMA SESSÃO COMEÇA AQUI</span>
            <h2>Histórias que merecem<br /><span>ser assistidas.</span></h2>
            <p>Explore nossa seleção e encontre o filme perfeito para o seu momento.</p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <span className="ticket">CINE<br />LISTA</span>
            <span className="reel">✦</span>
            <span className="popcorn">🍿</span>
          </div>
        </section>

        <section className="catalog" aria-labelledby="catalog-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow muted">ESCOLHA O QUE ASSISTIR</span>
              <h2 id="catalog-title">Em destaque <span className="count">{filmesFiltrados.length}</span></h2>
            </div>
            <label className="search-box">
              <Search size={18} />
              <input value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Buscar filme..." aria-label="Buscar filme" />
            </label>
          </div>

          <div className="filters" aria-label="Filtrar por gênero">
            {categorias.map((item) => (
              <button key={item} className={categoria === item ? 'filter active' : 'filter'} onClick={() => setCategoria(item)}>
                {item}
              </button>
            ))}
          </div>

          {filmesFiltrados.length > 0 ? (
            <div className="movie-grid">
              {filmesFiltrados.map((filme) => <FilmeCard key={filme.id} titulo={filme.titulo} genero={filme.genero} ano={filme.ano} classificacao={filme.classificacao} imagem={filme.imagem} cor={filme.cor} descricao={filme.descricao} />)}
            </div>
          ) : (
            <div className="empty-state"><Film size={30} /><p>Nenhum filme encontrado. Tente outra busca.</p></div>
          )}
        </section>
      </main>
      <Rodape />
    </div>
  );
}

export default App;