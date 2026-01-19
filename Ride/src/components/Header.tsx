const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container header-inner">
        <h1 className="logo">RideFlow</h1>
        <nav className="nav">
          <a href="#">Головна</a>
          <a href="#">Про нас</a>
          <a href="#">Контакти</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
