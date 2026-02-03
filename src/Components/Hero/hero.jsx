import "./hero.css"
import robot from "../../assets/robot-2.png";

const hero = () => {
    return (
        <section class="banner-container">
            <div class="inner-banner">
                <div class="banner-1">
                    <div class="banner-tag">AI POWERED APPLICATIONS</div>
                    <h1>
                        AI-Powered <span>Solutions</span> for Your Business<span>.</span>
                    </h1>
                    <p>
                        Providing AI-powered solutions and services to the world’s leading businesses to redefine their objectives
                        with automation and innovation.
                    </p>
                    <div class="banner-button-container">
                        <button class="btn-primary">Talk to an Expert</button>
                        <button class="btn-secondary">See Our Work</button>
                    </div>
                </div>

                <div class="banner-2">
                    <div class="hero-image-placeholder">
                        <img src={robot} alt="AI Technology" class="hero-image" />
                    </div>
                </div>
            </div>
        </section>

    );
};

export default hero;