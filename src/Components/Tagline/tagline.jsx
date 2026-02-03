import "./tagline.css"

const Tagline = ({ label, title, subtitle, buttonText, buttonLink }) => {
    return (
        <section className="case-tagline">
            <div className="case-left">
                <span className="case-label">{label}</span>
                <h2 className="case-title">{title}</h2>
                {subtitle && <p className="case-subtitle">{subtitle}</p>}
            </div>

            {buttonText && buttonLink && (
                <a href={buttonLink} className="case-btn">{buttonText}</a>
            )}
        </section>
    );
};

export default Tagline;
