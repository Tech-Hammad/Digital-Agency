import Hero from "../Components/Hero/hero";
import LogoSlider from "../Components/LogoSlider/logoslider";
import Tagline from "../Components/Tagline/tagline";
import ServiceCard from "../Components/ServiceCard/ServiceCard";
import AboutSection from "../Components/AboutSection/aboutSection";
import Footer from "../Components/Footer/footer";
import { services } from "../data/services";

export const Home = () => {
  return (
    <>
      <Hero />
      <LogoSlider />
      <Tagline
        label="Our Services"
        title="Explore Our Services"
        subtitle="Discover how we helped businesses achieve measurable growth through strategic design and development."
        buttonText="View All Services"
        buttonLink="/Services"
      />
      <div className="service-cards-container">
        {services.slice(0, 3).map((service) => (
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
      <AboutSection />
      <Footer />
    </>
  );
};
