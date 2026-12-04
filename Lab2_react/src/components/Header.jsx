function Header({ theme, toggleTheme }) {
  return (
    <header className="cv-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <h1 style={{ letterSpacing: '2px', textTransform: 'uppercase' }}>
        ANDRII <br /> KASHYTSKYI
      </h1>
      <button onClick={toggleTheme} className="theme-btn">
        {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
      </button>
    </header>
  );
}

export default Header;