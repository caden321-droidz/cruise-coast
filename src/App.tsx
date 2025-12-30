import Header from './components/Header';
import PromoBanner from './components/PromoBanner';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import DestinationFinder from './components/DestinationFinder';
import Services from './components/Services';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

function App() {
  return (
    <div className="min-h-screen">
      <PromoBanner />
      <Header />
      <Hero />
      <Destinations />
      <DestinationFinder />
      <Services />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
