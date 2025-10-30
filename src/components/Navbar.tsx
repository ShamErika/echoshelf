export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src="/logo.png" alt="EchoShelf Logo" className="logo-img" />
        <span className="logo">EchoShelf</span>
      </div>

      <ul className="nav-links">
        <li>
          <a href="#features">Features</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#pricing">Pricing</a>
        </li>
        <li>
          <a href="#explore">Explore</a>
        </li>
      </ul>

      <button className="login-btn">Login</button>
    </nav>
  );
}
