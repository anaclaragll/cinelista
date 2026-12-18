import { Clapperboard } from 'lucide-react';

function Cabecalho() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#" aria-label="CineLista início">
          <span className="brand-icon"><Clapperboard size={21} /></span>
          <span>CINE<span className="brand-accent">LISTA</span></span>
        </a>
        <span className="topbar-note">CATÁLOGO DE FILMES</span>
      </div>
    </header>
  );
}

export default Cabecalho;