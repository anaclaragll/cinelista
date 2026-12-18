import { CalendarDays, ShieldCheck } from 'lucide-react';

function FilmeCard({ titulo, genero, ano, classificacao, imagem, cor, descricao }) {
  return (
    <article className="movie-card">
      <div className={`poster ${cor}`}>
        <img className="poster-image" src={imagem} alt={`Pôster de ${titulo}`} />
        <span className="poster-label">CINE LISTA ORIGINAL</span>
        <span className="poster-title">{titulo}</span>
      </div>
      <div className="movie-info">
        <div className="movie-meta"><span>{genero}</span><span className="dot">•</span><span><CalendarDays size={13} /> {ano}</span></div>
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        <div className="rating"><ShieldCheck size={14} /> Classificação: {classificacao}</div>
      </div>
    </article>
  );
}

export default FilmeCard;