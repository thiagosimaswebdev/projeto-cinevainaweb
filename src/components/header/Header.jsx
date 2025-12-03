import s from './header.module.scss';

const Header = () => {
  return (
    <header className={s.header}>
      <h1>CineVNW</h1>
      <nav>
        <a href="">Inicio</a>
        <a href="">Filmes🎬</a>
      </nav>
    </header>
  )
}

export default Header;

