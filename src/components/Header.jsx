function Header() {
  return (
    <header className="header">
      <div className="soundwave" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => (
          <span key={index} style={{ "--bar": index + 1 }} />
        ))}
      </div>

      <div className="header-content">
        <div className="header-logo">
          <h1>TaskFlow</h1>
        </div>

        <p>Organizza le tue giornate, un task alla volta.</p>
      </div>
    </header>
  );
}

export default Header;