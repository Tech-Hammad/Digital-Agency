import { useParams, Link } from "react-router-dom";
import { services } from "../data/services";
import "../Pages/styles/ServiceDetail.css"
import Footer from "../Components/Footer/footer";

export const ServiceDetail = () => {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="service-detail">
        <h1>Service not found</h1>
        <p>The service you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div className="service-detail">
      <div className="service-intro-section">
        <div className="service-intro-content">
          <h1 className="service-main-title">{service.title}</h1>
          <p className="service-main-description">{service.shortDescription}</p>
          {service.buttonText && (
            <Link to={`/quote/${service.id}`} className="service-cta-button">
              {service.buttonText}
            </Link>
          )}
        </div>
        <div className="service-intro-image-wrapper">
          <img
            src={service.image}
            alt={service.title}
            className="service-intro-image"
          />
        </div>
      </div>

      {service.expertisePoints && service.expertisePoints.length > 0 && (
        <div className="expertise-section">
          <h2 className="expertise-title">Our Expertise</h2>
          <div className="expertise-grid">
            {service.expertisePoints.map((point, index) => (
              <div key={index} className="expertise-card">
                <h3 className="expertise-card-title">{point.title}</h3>
                <p className="expertise-card-description">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {(!service.expertisePoints || service.expertisePoints.length === 0) && (
        <div className="service-detail-content">
          <h2>About this service</h2>
          <p>{service.description}</p>
        </div>
      )}
      
      <Footer />
    </div>
  );
};


