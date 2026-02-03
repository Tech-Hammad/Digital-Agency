import "./aboutSection.css";
import AboutImg from "../../assets/About_img.png";
import FeatureImg from "../../assets/Web-Application.png";

import google from "../../assets/google.png";
import facebook from "../../assets/facebook.png";
import linkedin from "../../assets/linkedin.png";
import twitter from "../../assets/twitter.png";
import social from "../../assets/social.png";

const AboutSection = () => {
    return (
        <>
            <section className="about-section">
                <div className="about-container">
                    <div className="about-container-left">
                        <img src={AboutImg} alt="About" />
                    </div>

                    <div className="about-container-right">
                        <div className="about-header">
                            <span className="about-tag">About Us</span>
                            <h2>We Provide Best Software Solutions</h2>
                        </div>

                        <p>
                            We deliver custom Web Application Development services that go
                            beyond code. Whether you need mobile and web app development
                            services, enterprise-grade platforms, or modern application
                            development solutions, our experts design, build, and scale
                            applications that solve real business challenges.
                        </p>

                        <p>
                            We deliver custom Web Application Development services that go
                            beyond code. Whether you need mobile and web app development
                            services, enterprise-grade platforms, or modern application
                            development solutions, our experts design, build, and scale
                            applications that solve real business challenges.
                        </p>

                        <div className="about-buttons">
                            <button className="btn-read">Contact Now</button>

                            <div className="socials">
                                <a href="#"><img src={google} alt="Google" /></a>
                                <a href="#"><img src={facebook} alt="Facebook" /></a>
                                <a href="#"><img src={linkedin} alt="LinkedIn" /></a>
                                <a href="#"><img src={twitter} alt="Twitter" /></a>
                                <a href="#"><img src={social} alt="Social" /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="feature-section">
                <div className="feature-container">
                    <div className="feature-left">
                        <span className="feature-tag">Why Choose Us</span>

                        <h1>
                            We're Best in Web Application with 2 Years of Experience
                        </h1>

                        <p>
                            Providing AI-powered solutions and services to the world’s leading
                            businesses to redefine their objectives with automation and
                            innovation.
                        </p>

                        <ul className="feature-points">
                            <li><i className="fi fi-rr-check"></i>Good UI/UX</li>
                            <li><i className="fi fi-rr-check"></i>On Time Delivery</li>
                            <li><i className="fi fi-rr-check"></i>After Delivery Support</li>
                            <li><i className="fi fi-rr-check"></i>Professional Developers</li>
                        </ul>

                        <div className="feature-stats">
                            <div className="stat-box">
                                <i className="fa fa-home"></i>
                                <div>
                                    <h2>100 +</h2>
                                    <p>Happy Clients</p>
                                </div>
                            </div>

                            <div className="stat-box">
                                <i className="fa fa-home"></i>
                                <div>
                                    <h2>100 +</h2>
                                    <p>Project Completed</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="feature-right">
                        <img src={FeatureImg} alt="Web Application" />
                    </div>
                </div>
            </section>
        </>
    );
};

export default AboutSection;
