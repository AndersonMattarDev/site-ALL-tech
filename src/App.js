import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Home from './pags/Home';
import Sobre from './pags/Sobre';
import Contato from './pags/Contato';
import Lojas from './pags/Lojas';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Message from './pags/Message';
import Artesanato from './pags/Lojas/Artesanato';
import DeliciasCida from './pags/Lojas/DeliciasCida';
import { FaWhatsapp } from 'react-icons/fa';

function App() {
  return (
    <Router>
      
      <Navbar />
      
      
      <Switch>
        <Route exact path="/">
          <Home />
        </Route>

        <Route exact path="/sobre">
          <Sobre />
        </Route>

        <Route exact path="/contato">
          <Contato />
        </Route>

        <Route exact path="/lojas">
          <Lojas />
        </Route>

        <Route exact path="/message">
          <Message />
        </Route>

        <Route exact path="/artesanato">
          <Artesanato />
        </Route>

        <Route exact path="/deliciascida">
          <DeliciasCida />
        </Route>
      </Switch>
      <Footer />
      <a className="whatsapp-float" href="https://wa.me/5532984240038?text=Ol%C3%A1%2C%20Anderson!%20Vi%20o%20site%20da%20AllTech%20e%20gostaria%20de%20um%20or%C3%A7amento." target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento pelo WhatsApp">
        <FaWhatsapp />
      </a>
    </Router>
  );
}


export default App;
