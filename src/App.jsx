import { Home } from "./Pages/Home";
import { Services } from "./Pages/Services";
import { About } from "./Pages/About";
import { Login } from "./Pages/login";
import { Navbar } from "./Components/Navbar/navbar";
import { Breadcrumb } from "./Components/Breadcrumb/Breadcrumb";
import { ServiceDetail } from "./Pages/ServiceDetail";
import { Quote } from "./Pages/Quote";
import { Favorites } from "./Pages/Favorites";
import { Prayer } from "./Pages/Prayer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./Components/Footer/footer";
import "./App.css";
import "./index.css";
import ScrollToTop from "./Components/ScrollToTop/ScroolToTop";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Breadcrumb />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Services/:id" element={<ServiceDetail />} />
        <Route path="/About" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/quote/:serviceId" element={<Quote />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/Prayer" element={<Prayer />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
