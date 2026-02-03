import { Link } from "react-router-dom";
import { useFavorites } from "../../hooks/useFavorites";
import "./ServiceCard.css";
import Plus from "../../assets/Plus.png";

const ServiceCard = ({ image, title, linkText = "View", to, serviceId, service }) => {
  const { addToFavorites, isFavorite } = useFavorites();
  const favorite = isFavorite(serviceId);

  const handleAddToFavorites = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (service) {
      addToFavorites(service);
    }
  };

  return (
    <div className="service-card">
      <div className="service-card-image-container">
        <img src={image} alt={title} className="service-card-image" />
        <div className="service-card-overlay"></div>
        <button
          className={`favorite-btn ${favorite ? 'favorite-active' : ''}`}
          onClick={handleAddToFavorites}
          title={favorite ? "Remove from favorites" : "Add to favorites"}
        >
        <img src={Plus}/>
        </button>
      </div>

      <div className="service-card-content">
        <h3 className="service-card-title">{title}</h3>

        <div className="service-card-footer">
          {to ? (
            <Link to={to} className="service-card-link">
              {linkText}
            </Link>
          ) : (
            <span className="service-card-link">{linkText}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
