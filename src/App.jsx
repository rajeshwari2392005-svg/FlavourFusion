import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Menu from "./components/Menu";
import Popular from "./components/Popular";
import WhyChoose from "./components/WhyChoose";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Menu/>
      <Popular />
      <WhyChoose />
      <Reviews />
      <Contact />
      <Footer />
    </>
  );
}

export default App;