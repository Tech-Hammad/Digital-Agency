import "./footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-overlay">
                <div className="footer-container">

                    <div className="footer-flex">
                        <div className="footer-col brand">
                            <h2 className="brand-name">
                                Pak<span>.</span>Techs</h2>
                            <p className="brand-desc">
                                We provide top-notch software solutions, hiring services, and
                                future-ready SaaS products to help businesses grow through
                                innovation.
                            </p>
                        </div>

                        <div className="footer-col">
                            <h3>Get In Touch</h3>
                            <ul>
                                <li><Link to="/" className="link">University of Central Punjab</Link></li>
                                <li><Link to="/" className="link">+92-322-8968393</Link></li>
                                <li><Link to="/" className="link">L1F23BSCS0793@ucp.edu.pk</Link></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h3>Popular Links</h3>
                            <ul>
                                <li><Link to="/" className="link">Home</Link></li>
                                <li><Link to="/Services" className="link">Services</Link></li>
                                <li><Link to="/About" className="link">About Us</Link></li>
                                <li><Link to="/Prayer" className="link">Prayer</Link></li>
                                <li><Link to="/login" className="link">Login</Link></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h3>Our Services</h3>
                            <ul>
                                <li><Link to="/Services/web-application" className="link">Web Application</Link></li>
                                <li><Link to="/Services/artificial-intelligence" className="link">Artificial Intelligence</Link></li>
                                <li><Link to="/Services/game-development" className="link">Game Development</Link></li>
                                <li><Link to="/Services" className="link">View All Services</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>
                            @ 2026 All Rights Reserved. Website Developed by
                            <strong> Hammad Ahmad</strong>
                        </p>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
