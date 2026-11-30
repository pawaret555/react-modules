import "./App.css";
import { Header } from "./components/Header.jsx";
import { MainContent } from "./components/MainContent.jsx";
import { ProductSection } from "./components/ProductSection.jsx";
import { FAQ } from "./components/FAQ.jsx";
import { Footer } from "./components/Footer.jsx";




function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
