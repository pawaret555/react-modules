import "./App.css";
import {Header} from "./component/header";
import {MainContent} from "./component/maincontent";
import {ProductSection} from "./component/productsection";
import {FAQ} from "./component/faq";
import { Footer } from "./component/footer";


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
