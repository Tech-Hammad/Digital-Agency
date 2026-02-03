import ServiceCard from "../Components/ServiceCard/ServiceCard";
import Footer from "../Components/Footer/footer";
import { services } from "../data/services";
import "../Pages/styles/ServiceDetail.css";

export const Services = () => {
  return (
    <>
      <div style={{ padding: "64px 32px", textAlign: "center" }}>
        <h1 style={{ fontSize: "50px", marginBottom: "16px" }}>Our Services</h1>
        <p style={{ fontSize: "19px", color: "#666", marginBottom: "48px" }}>
          Discover our comprehensive range of services designed to help your business grow
        </p>
        <div className="service-cards-container">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              image={service.image}
              title={service.title}
              linkText="View"
              to={`/Services/${service.id}`}
              serviceId={service.id}
              service={service}
            />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};
