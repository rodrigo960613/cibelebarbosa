import Hero from './components/Hero';
import Precos from './components/Precos';
import Studio from './components/Studio';
import Cuide from './components/Cuide';
import Contato from './components/Contato';
import Localizacao from './components/Localizacao';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <>
      <div id="topo">
        <Hero />
        <Precos />
        <Studio />
        <Cuide />
        <Contato />
        <Localizacao />
        <Footer />
      </div>
      <FloatingActions />
    </>
  );
}
