import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">KEMARI</div>

      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#about">About Us</a>
        <a href="#contact" className="active">Contact Us</a>
      </nav>

      <button className="cta-btn">Get Started</button>
    </header>
  );
};

export default Header;
