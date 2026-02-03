import { Link } from "react-router-dom";
import { useFavorites } from "../hooks/useFavorites";
import Footer from "../Components/Footer/footer";
import "./styles/Favorites.css";
import Trash from "../../src/assets/Trash.png";

export const Favorites = () => {
  const { favorites, removeFromFavorites } = useFavorites();

  const handleRemove = (serviceId) => {
    removeFromFavorites(serviceId);
  };

  return (
    <>
      <div className="favorites-page">
        <div className="favorites-container">
          <h1 className="favorites-title">My Favorites</h1>
          {favorites.length === 0 ? (
            <div className="favorites-empty">
              <p className="favorites-empty-text">No favorites yet</p>
              <p className="favorites-empty-subtext">
                Start adding services to your favorites to see them here
              </p>
              <Link to="/Services" className="favorites-empty-link">
                Browse Services
              </Link>
            </div>
          ) : (
            <div className="favorites-list">
              {favorites.map((service) => (
                <div key={service.id} className="favorite-item">
                  <Link
                    to={`/Services/${service.id}`}
                    className="favorite-item-link"
                  >
                    <h3 className="favorite-item-title">{service.title}</h3>
                  </Link>
                  <button
                    className="favorite-remove-btn"
                    onClick={() => handleRemove(service.id)}
                    title="Remove from favorites"
                  >
                    <img src={Trash} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

