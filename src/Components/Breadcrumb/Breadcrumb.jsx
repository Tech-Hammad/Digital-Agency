import { Link, useLocation } from "react-router-dom";
import "./Breadcrumb.css";

export const Breadcrumb = () => {
  const location = useLocation();
  const pathname = location.pathname;

  if (pathname === "/") {
    return null;
  }

  const getPageName = () => {
    if (pathname === "/Services") return "Services";
    if (pathname.startsWith("/Services/")) return "Service Details";
    if (pathname === "/About") return "About Us";
    if (pathname === "/login") return "Log in";
    if (pathname === "/quote" || pathname.startsWith("/quote/")) return "Get a Quote";
    if (pathname === "/favorites") return "Favorites";
    if (pathname === "/Prayer") return "Prayer";
    return "Page";
  };

  const pageName = getPageName();

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <div className="breadcrumb-container">
        <ol className="breadcrumb-list">
          <li className="breadcrumb-item">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-separator">/</span>
          </li>
          <li className="breadcrumb-item">
            <span className="breadcrumb-current">{pageName}</span>
          </li>
        </ol>
      </div>
    </nav>
  );
};

