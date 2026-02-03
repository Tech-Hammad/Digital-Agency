import "./navbar.css";
import { Link } from "react-router-dom";
import { useFavorites } from "../../hooks/useFavorites";
import logo from "../../assets/web-logo.png";
import arrow from "../../assets/arrow-1.png";

export const Navbar = () => {
    const { favorites } = useFavorites();
    const favoritesCount = favorites.length;

    return (
        <nav className="nav">
            <Link to="/" className="logo-wrapper">
                <img src={logo} alt="Logo Not Found" id="logo" />
                <span className="site-title">PakTechs</span>
            </Link>

            <div className="nav-links">
                <Link to="/" className="link">Home</Link>

                <div className="dropdown">
                    <span className="link dropdown-title">Services
                        <img src={arrow} alt="Arrow Not Found" className="dropdown-arrow" />
                    </span>

                    <div className="dropdown-menu">
                        <Link to="/Services/web-application">Web Application Development</Link>
                        <Link to="/Services/artificial-intelligence">Mobile Application Development</Link>
                        <Link to="/Services/game-development">Game Development</Link>
                        <Link to="/Services">View All Services</Link>
                    </div>
                </div>

                <div className="dropdown">
                    <span className="link dropdown-title">Projects
                        <img src={arrow} alt="Arrow Not Found" className="dropdown-arrow" />
                    </span>

                    <div className="dropdown-menu">
                        <Link to="/Services/web-application">Web Application Project</Link>
                        <Link to="/Services/artificial-intelligence">AI Project</Link>
                        <Link to="/Services/game-development">Game Development Project</Link>
                        <Link to="/Services">All Projects</Link>
                    </div>
                </div>

                <Link to="/About" className="link">About Us</Link>
                <Link to="/login" className="link">Log in</Link>
            
                <Link to="/favorites" className="link favorites-link">
                    Favorites
                    {favoritesCount > 0 && (
                        <span className="favorites-badge">{favoritesCount}</span>
                    )}
                </Link>
                <Link to="/Prayer" className="link">Prayer</Link>
            </div>

            <Link to="/quote" className="quote-btn">Get a Quote</Link>
        </nav>
    );
};
