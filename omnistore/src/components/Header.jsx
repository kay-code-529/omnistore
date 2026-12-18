function Header() {
  return (
    <header className="header">
      <h1 className="header-title">Omnistore</h1>
      <div className="header-cart">
        <span role="img" aria-label="cart">🛒</span>
        <span className="header-cart-count">0</span>
      </div>
    </header>
  );
}

export default Header;