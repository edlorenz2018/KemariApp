import "./Header.css";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <header className="header">
      <div className="logo">KEMARI</div>

      <nav className="nav">
         <Link to="/home">Home</Link>
         <Link to="/page1">About Us</Link>
         <Link to="/page3">Contact Us</Link>
      </nav>

      <button className="cta-btn">Get Started</button>
    </header>
  );
};

export default Header;
