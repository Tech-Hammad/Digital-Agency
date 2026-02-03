import './logoslider.css'
import Logo1 from "../../assets/logo-1.png";
import Logo2 from "../../assets/logo-2.png";
import Logo3 from "../../assets/logo-3.png";
import Logo4 from "../../assets/logo-4.png";
import Logo5 from "../../assets/logo-5.png";
import Logo6 from "../../assets/logo-6.png";
import Logo7 from "../../assets/logo-7.png";
import Logo8 from "../../assets/logo-8.png";

const logoslider = () => {
    return (
        <section class="clients-section">
            <div class="section-1">
                <h1>Our <span>Clients</span></h1>
                <h2>From across the globe, organizations trusts our services to achieve their goals.</h2>
            </div>

            <div class="logos">
                <div class="logo-items">
                    <img src={Logo1} alt="Client Logo 1" />
                    <img src={Logo2} alt="Client Logo 2" />
                    <img src={Logo3} alt="Client Logo 3" />
                    <img src={Logo4} alt="Client Logo 4" />
                    <img src={Logo5} alt="Client Logo 5" />
                    <img src={Logo6} alt="Client Logo 6" />
                    <img src={Logo7} alt="Client Logo 7" />
                    <img src={Logo8} alt="Client Logo 8" />
                    <img src={Logo1} alt="Client Logo 1" />
                    <img src={Logo2} alt="Client Logo 2" />
                    <img src={Logo3} alt="Client Logo 3" />
                    <img src={Logo4} alt="Client Logo 4" />
                    <img src={Logo5} alt="Client Logo 5" />
                    <img src={Logo6} alt="Client Logo 6" />
                    <img src={Logo7} alt="Client Logo 7" />
                    <img src={Logo8} alt="Client Logo 8" />
                </div>
            </div>
        </section>
    );
};

export default logoslider;